import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { STORE_QR_ROWS, STORE_QR_SIZE } from '../data/storeQrMatrix';
import { deliverFormPayload } from '../services/formDelivery';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe('Form Integrity, Security Hardening, Real Branches, and Footer', () => {
  it('shows honest direct-channel guidance (not fake receipts) when webhook endpoints are unconfigured', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    expect(STORE_QR_SIZE).toBeGreaterThanOrEqual(25);
    expect(STORE_QR_ROWS.length).toBe(STORE_QR_SIZE);
    expect(screen.getAllByText(/Lot 4 Mandela Avenue, Georgetown, Guyana/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/Amazonia Mall, Block M Providence/i).length).toBeGreaterThanOrEqual(2);

    await user.type(screen.getByLabelText(/Full Name or Organization/i), 'Demerara Logistics Ltd');
    await user.type(screen.getByLabelText(/Work Email/i), 'ops@demeraralogistics.gy');
    await user.type(screen.getByLabelText(/Project Scope & Site Location/i), 'Starlink failover + 16 CCTV cameras');
    await user.click(screen.getByRole('button', { name: /Send Consultation Request/i }));

    expect(await screen.findByRole('heading', { level: 4, name: /Ready to Send — Select Your Direct Channel/i })).toBeInTheDocument();
    expect(screen.queryByText(/CTWT-\d{6}/)).not.toBeInTheDocument();

    await user.type(screen.getByLabelText(/Confidential Description/i), 'Safety inspection request');
    await user.click(screen.getByRole('button', { name: /Submit Confidential Report/i }));

    expect(await screen.findByRole('heading', { level: 3, name: /Direct Submission Required/i })).toBeInTheDocument();
    expect(screen.queryByText(/CTWT-\d{6}/)).not.toBeInTheDocument();

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: /www\.ctwtech\.store/i })).toHaveAttribute('href', 'https://www.ctwtech.store/?utm_source=ctwtech.com&utm_medium=referral&utm_campaign=footer_brand');
  });

  it('enforces HTTPS webhooks, blocks honeypot bots, and surfaces Speak Up transmission errors cleanly', async () => {
    await expect(
      deliverFormPayload('contact', { fullName: 'Client' }, { overrideEndpoint: 'http://insecure.example/hook' })
    ).rejects.toThrow(/HTTPS/i);

    const blocked = await deliverFormPayload('contact', { fullName: 'Bot' }, { overrideEndpoint: 'https://example.test/hook', honeypot: 'http://spam.biz' });
    expect(blocked.deliveredVia).toBe('blocked');
    expect(blocked.referenceId).toBeNull();

    const okFetch = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', okFetch);
    const okRes = await deliverFormPayload('contact', { fullName: 'Client' }, { overrideEndpoint: 'https://example.test/hook' });
    expect(okRes.deliveredVia).toBe('webhook');
    expect(okRes.referenceId).toMatch(/^CTWT-\d{6}$/);

    vi.stubEnv('VITE_SPEAKUP_FORM_ENDPOINT', 'https://example.test/speakup');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));

    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText(/Confidential Description/i), 'Urgent compliance issue');
    await user.click(screen.getByRole('button', { name: /Submit Confidential Report/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/NOT received/i);
  });
});
