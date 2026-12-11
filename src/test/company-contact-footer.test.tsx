import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { STORE_QR_ROWS, STORE_QR_SIZE } from '../data/storeQrMatrix';
import { deliverFormPayload } from '../services/formDelivery';

describe('Real Locations (HQ + Amazonia Mall), Phone Numbers, Scannable QR, WhatsApp, and Form Delivery', () => {
  it('renders both Mandela HQ and Amazonia Mall branches, all real phone numbers, WhatsApp trigger, and genuine QR matrix', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    expect(STORE_QR_SIZE).toBeGreaterThanOrEqual(25);
    expect(STORE_QR_ROWS.length).toBe(STORE_QR_SIZE);

    expect(screen.getAllByText(/Lot 4 Mandela Avenue, Georgetown, Guyana/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/Amazonia Mall, Block M Providence/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/\+592 227-4247/).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/\+592 227-4111/).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/\+592 223-9666/).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/\+592 622-1061/).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/\+1 718-924-2247/).length).toBeGreaterThanOrEqual(2);

    const waWidget = screen.getByRole('link', { name: /WhatsApp Engineering/i });
    expect(waWidget).toHaveAttribute('href', expect.stringContaining('https://wa.me/5926221061'));

    await user.type(screen.getByLabelText(/Full Name or Organization/i), 'Demerara Logistics Ltd');
    await user.type(screen.getByLabelText(/Work Email/i), 'ops@demeraralogistics.gy');
    await user.type(screen.getByLabelText(/Project Scope & Site Location/i), 'Starlink failover + 16 CCTV cameras');
    await user.click(screen.getByRole('button', { name: /Send Consultation Request/i }));

    expect(await screen.findByRole('heading', { level: 4, name: /Consultation Request Logged/i })).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Confidential Description/i), 'Safety inspection request for warehouse loading bay');
    await user.click(screen.getByRole('button', { name: /Submit Confidential Report/i }));

    expect(await screen.findByRole('heading', { level: 3, name: /Confidential Report Received/i })).toBeInTheDocument();
    expect(screen.getAllByText(/CTWT-\d{6}/)).toHaveLength(2);

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: /www\.ctwtech\.store/i })).toHaveAttribute('href', 'https://www.ctwtech.store');
  });

  it('posts JSON payloads to configured webhook endpoints and localizes branches across Spanish and Chinese', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);

    const res = await deliverFormPayload('contact', { fullName: 'Test Client' }, 'https://example.test/hook');
    expect(res.deliveredVia).toBe('webhook');
    expect(fetchMock).toHaveBeenCalledWith('https://example.test/hook', expect.objectContaining({ method: 'POST' }));
    vi.unstubAllGlobals();

    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(screen.getAllByText(/Sucursal Amazonia Mall/i).length).toBeGreaterThanOrEqual(2);

    await user.click(screen.getByRole('button', { name: '中文' }));
    expect(screen.getAllByText(/Amazonia Mall 门店/).length).toBeGreaterThanOrEqual(2);
  });
});
