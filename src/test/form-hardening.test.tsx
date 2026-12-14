import { fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CompanyAndContact } from '../components/CompanyAndContact';
import { LocaleProvider } from '../i18n/LocaleContext';
import {
  FORM_COOLDOWN_MS,
  deliverFormPayload,
  getRemainingCooldownMs,
  resetFormDeliveryCooldowns,
  sanitizeFormPayload,
} from '../services/formDelivery';

describe('Form hardening: immutable trim sanitization, empty-payload guard, and 15s cooldown', () => {
  beforeEach(() => {
    window.localStorage.clear();
    resetFormDeliveryCooldowns();
  });

  afterEach(() => {
    resetFormDeliveryCooldowns();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('sanitizes string fields immutably without mutating the original payload', () => {
    const raw = {
      fullName: '  Maria Persaud  ',
      email: '  maria@ctwtech-client.gy ',
      message: '  Need enterprise Starlink failover  ',
      urgent: true,
    };

    const cleaned = sanitizeFormPayload(raw);
    expect(cleaned).not.toBe(raw);
    expect(raw.fullName).toBe('  Maria Persaud  ');
    expect(cleaned).toEqual({
      fullName: 'Maria Persaud',
      email: 'maria@ctwtech-client.gy',
      message: 'Need enterprise Starlink failover',
      urgent: true,
    });
  });

  it('blocks whitespace-only payloads on contact and speakup channels without calling fetch', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const emptyContact = await deliverFormPayload(
      'contact',
      { fullName: '   ', email: '  ', message: '   ', locale: 'en' },
      { overrideEndpoint: 'https://hooks.example.com/contact' }
    );
    expect(emptyContact.deliveredVia).toBe('blocked');
    expect(emptyContact.blockedReason).toBe('empty');

    const emptySpeakUp = await deliverFormPayload(
      'speakup',
      { message: '   \n\t  ', locale: 'en' },
      { overrideEndpoint: 'https://hooks.example.com/speakup' }
    );
    expect(emptySpeakUp.deliveredVia).toBe('blocked');
    expect(emptySpeakUp.blockedReason).toBe('empty');
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('sends trimmed webhook payloads and enforces a 15-second cooldown before allowing re-submission', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-14T14:00:00Z'));

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 })
    );

    const first = await deliverFormPayload(
      'contact',
      {
        fullName: '  Devon Singh  ',
        email: '  devon@enterprise.gy  ',
        message: '  Site survey for Georgetown HQ  ',
      },
      { overrideEndpoint: 'https://hooks.example.com/contact' }
    );

    expect(first.deliveredVia).toBe('webhook');
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const sentBody = JSON.parse(String(fetchSpy.mock.calls[0]?.[1]?.body));
    expect(sentBody.fullName).toBe('Devon Singh');
    expect(sentBody.email).toBe('devon@enterprise.gy');
    expect(sentBody.message).toBe('Site survey for Georgetown HQ');
    expect(getRemainingCooldownMs('contact')).toBe(FORM_COOLDOWN_MS);

    vi.advanceTimersByTime(4_000);
    const duplicate = await deliverFormPayload(
      'contact',
      {
        fullName: 'Devon Singh',
        email: 'devon@enterprise.gy',
        message: 'Site survey for Georgetown HQ',
      },
      { overrideEndpoint: 'https://hooks.example.com/contact' }
    );

    expect(duplicate.deliveredVia).toBe('blocked');
    expect(duplicate.blockedReason).toBe('cooldown');
    expect(duplicate.retryAfterMs).toBe(11_000);
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(11_001);
    expect(getRemainingCooldownMs('contact')).toBe(0);

    const afterCooldown = await deliverFormPayload(
      'contact',
      {
        fullName: 'Devon Singh',
        email: 'devon@enterprise.gy',
        message: 'Follow-up rack dimensions',
      },
      { overrideEndpoint: 'https://hooks.example.com/contact' }
    );

    expect(afterCooldown.deliveredVia).toBe('webhook');
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('trims padded user inputs in CompanyAndContact fallback links', async () => {
    const { container } = render(
      <LocaleProvider>
        <CompanyAndContact />
      </LocaleProvider>
    );

    const contactSection = container.querySelector('section#contact')!;
    const form = contactSection.querySelector('form')!;
    const textInputs = form.querySelectorAll<HTMLInputElement>('input:not([name="website"])');
    const textarea = form.querySelector<HTMLTextAreaElement>('textarea')!;

    fireEvent.change(textInputs[0], { target: { value: '   Ana Persaud   ' } });
    fireEvent.change(textInputs[1], { target: { value: '   ana@guyana-ops.gy   ' } });
    fireEvent.change(textarea, { target: { value: '    structured cabling quote   ' } });

    fireEvent.submit(form);

    await waitFor(() => {
      const waLink = contactSection.querySelector<HTMLAnchorElement>('a[href*="wa.me/5926221061"][href*="Ana%20Persaud"]');
      expect(waLink).not.toBeNull();
      const href = decodeURIComponent(waLink!.href);
      expect(href).toContain('Name: Ana Persaud\n');
      expect(href).toContain('Email: ana@guyana-ops.gy\n');
      expect(href).toContain('Details: structured cabling quote');
    });
  });
});
