import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { FrameGuard, buildSafeTopUrl, isEmbeddedInFrame } from '../components/FrameGuard';
import { normalizeHomeSectionHash, resolveSectionIdFromHash } from '../utils/navigation';
import { isPromotionsRouteActive } from '../utils/promotionsRoute';
import {
  MAX_FIELD_LENGTH,
  MAX_MESSAGE_LENGTH,
  buildWhatsAppUrl,
  clearInMemoryCooldownsOnly,
  deliverFormPayload,
  getRemainingCooldownMs,
  resetFormDeliveryCooldowns,
  sanitizeFormPayload,
} from '../services/formDelivery';

describe('Blue Team Hardening: Anti-Clickjacking FrameGuard, Zero-Script Profile CSP, and Anti-Bypass Form Controls', () => {
  beforeEach(() => {
    resetFormDeliveryCooldowns();
  });

  it('detects framing (including cross-origin SecurityError) and blocks child UI rendering inside iframes', () => {
    const topWin = {} as Window;
    const childWin = {} as Window;
    expect(isEmbeddedInFrame({ self: topWin, top: topWin })).toBe(false);
    expect(isEmbeddedInFrame({ self: childWin, top: topWin })).toBe(true);

    const crossOriginMock = {
      get self() {
        return childWin;
      },
      get top(): Window {
        throw new DOMException('Blocked cross-origin frame', 'SecurityError');
      },
    };
    expect(isEmbeddedInFrame(crossOriginMock)).toBe(true);

    const { container } = render(
      <FrameGuard isFramedOverride={true}>
        <button type="button">Sensitive Action</button>
      </FrameGuard>
    );
    expect(container.querySelector('[data-frame-blocked="true"]')).not.toBeNull();
    expect(screen.queryByRole('button', { name: 'Sensitive Action' })).toBeNull();
    const escapeLink = container.querySelector<HTMLAnchorElement>('a[target="_top"]')!;
    expect(escapeLink).not.toBeNull();
    expect(escapeLink.rel).toContain('noopener');
  });

  it('enforces zero-script CSP on CTWT-Company-Profile.html and tightened form-action/worker-src on index.html', () => {
    const profile = readFileSync(
      resolve(process.cwd(), 'public/docs/CTWT-Company-Profile.html'),
      'utf-8'
    );
    expect(profile).toContain('http-equiv="Content-Security-Policy"');
    expect(profile).toContain("default-src 'none'");
    expect(profile).toContain('name="referrer" content="strict-origin-when-cross-origin"');

    const indexHtml = readFileSync(resolve(process.cwd(), 'index.html'), 'utf-8');
    expect(indexHtml).toContain("form-action 'self';");
    expect(indexHtml).toContain("worker-src 'none';");
  });

  it('strips BiDi/control characters, caps payload sizes, blocks credentialed/loopback webhooks, and persists cooldown across reloads', async () => {
    const dirty = sanitizeFormPayload({
      fullName: '  \u202EFabian\x00 ' + 'A'.repeat(400),
      message: '\u2066Quote\x07\nLine2' + 'B'.repeat(2500),
    });
    expect(dirty.fullName as string).not.toContain('\u202E');
    expect(dirty.fullName as string).not.toContain('\x00');
    expect((dirty.fullName as string).length).toBeLessThanOrEqual(MAX_FIELD_LENGTH);
    expect((dirty.message as string).length).toBeLessThanOrEqual(MAX_MESSAGE_LENGTH);

    const waUrl = decodeURIComponent(buildWhatsAppUrl('Hello\u202EWorld\x00'));
    expect(waUrl).toContain('HelloWorld');
    expect(waUrl).not.toContain('\u202E');

    await expect(
      deliverFormPayload(
        'contact',
        { fullName: 'Fabian', email: 'a@b.com', message: 'Hi' },
        { overrideEndpoint: 'https://user:pass@hooks.example.com/contact' }
      )
    ).rejects.toThrow(/credentials/i);

    await expect(
      deliverFormPayload(
        'contact',
        { fullName: 'Fabian', email: 'a@b.com', message: 'Hi' },
        { overrideEndpoint: 'https://localhost:8443/hook' }
      )
    ).rejects.toThrow(/local or private/i);

    // Trigger manual cooldown, simulate F5 by wiping in-memory Map, and confirm sessionStorage blocks bypass
    const first = await deliverFormPayload('contact', {
      fullName: 'Fabian',
      email: 'fabian@ctwtech.com',
      message: 'Need Starlink',
    });
    expect(first.deliveredVia).toBe('manual');

    clearInMemoryCooldownsOnly();
    expect(getRemainingCooldownMs('contact')).toBeGreaterThan(0);

    const afterReload = await deliverFormPayload('contact', {
      fullName: 'Fabian',
      email: 'fabian@ctwtech.com',
      message: 'Spam after F5',
    });
    expect(afterReload.deliveredVia).toBe('blocked');
    expect(afterReload.blockedReason).toBe('cooldown');
  });

  it('enforces strict allowlists for section hashes, promotions query param, and clean FrameGuard top URLs', () => {
    expect(resolveSectionIdFromHash('#contact')).toBe('contact');
    expect(resolveSectionIdFromHash('#speak-up')).toBe('speak-up');
    expect(resolveSectionIdFromHash('#home')).toBeNull();
    expect(resolveSectionIdFromHash('#unknown-section')).toBeNull();
    expect(resolveSectionIdFromHash('#/solutions/starlink')).toBeNull();
    expect(resolveSectionIdFromHash('#%E0%A4%A')).toBeNull();
    expect(normalizeHomeSectionHash('#unknown-section')).toBe('#home');
    expect(normalizeHomeSectionHash('#company')).toBe('#company');

    expect(isPromotionsRouteActive('?promotions=1')).toBe(true);
    expect(isPromotionsRouteActive('?promotions=true')).toBe(true);
    expect(isPromotionsRouteActive('?promotions=0')).toBe(false);
    expect(isPromotionsRouteActive('?promotions=false')).toBe(false);
    expect(isPromotionsRouteActive('?promotions=')).toBe(false);
    expect(isPromotionsRouteActive('?promotions=other')).toBe(false);

    expect(
      buildSafeTopUrl({
        protocol: 'https:',
        origin: 'https://fabicodev5.github.io',
        pathname: '/ctwtech-web/',
      })
    ).toBe('https://fabicodev5.github.io/ctwtech-web/');
    expect(
      buildSafeTopUrl({
        protocol: 'https:',
        origin: 'null',
        pathname: '/ctwtech-web/',
      })
    ).toBe('https://www.ctwtech.com/');
    expect(
      buildSafeTopUrl({
        protocol: 'about:',
        origin: 'null',
        pathname: 'blank',
      })
    ).toBe('https://www.ctwtech.com/');
  });
});
