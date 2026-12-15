import { render, screen } from '@testing-library/react';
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
    expect(screen.getByRole('option', { name: /Confidential Report \/ Speak Up/i })).toBeInTheDocument();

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
  });

  it('enforces HTTPS webhooks, blocks honeypot bots, and rejects non-OK webhook responses cleanly', async () => {
    await expect(
      deliverFormPayload(
        'contact',
        { fullName: 'Test User', email: 'test@ctwtech.com', message: 'Security check' },
        { overrideEndpoint: 'http://insecure.example.com/hook', cooldownMs: 0 }
      )
    ).rejects.toThrow(/HTTPS/i);

    const botResult = await deliverFormPayload(
      'contact',
      { fullName: 'Bot', email: 'bot@example.com', message: 'Spam' },
      { honeypot: 'http://spam.example.com', cooldownMs: 0 }
    );
    expect(botResult.deliveredVia).toBe('blocked');
    expect(botResult.blockedReason).toBe('honeypot');

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        json: async () => ({ success: false, message: 'Service unavailable' }),
      })
    );

    await expect(
      deliverFormPayload(
        'contact',
        { fullName: 'Test User', email: 'test@ctwtech.com', message: 'Network outage test' },
        { overrideEndpoint: 'https://api.web3forms.com/submit', overrideAccessKey: 'test-key', cooldownMs: 0 }
      )
    ).rejects.toThrow(/503/);
  });
});
