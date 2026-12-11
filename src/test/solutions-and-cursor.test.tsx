import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('SolutionsShowcase and CursorGlow public seams', () => {
  it('renders primary and secondary photographed solutions without any search or filter inputs', () => {
    window.localStorage.clear();
    render(<App />);

    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 2, name: /Core Technological Architecture/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Specialized Communications & Workforce Systems/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 3, name: /Cloud & On-Premise PBX Telephony/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Managed Enterprise WiFi/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Biometric Time Attendance/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /VHF \/ UHF Tactical Radio Systems/i })
    ).toBeInTheDocument();

    expect(document.querySelector('[data-cursor-aura="true"]')).toBeInTheDocument();
  });

  it('translates specialized secondary solutions when switching locales', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(
      screen.getByRole('heading', { level: 3, name: /Telefonía IP PBX en Nube y Local/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Radiocomunicación Táctica VHF \/ UHF/i })
    ).toBeInTheDocument();
  });
});
