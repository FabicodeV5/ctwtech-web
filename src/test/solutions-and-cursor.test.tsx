import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App';
import { isOverProtectedMedia } from '../components/CursorGlow';

describe('All 10 Solutions Mega-Menu, Photo Aura Suppression, and Solution Detail Pages', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState(null, '', '#home');
    window.scrollTo = () => {};
  });

  it('exposes all 10 solutions inside the Our Solutions navigation dropdown', async () => {
    const user = userEvent.setup();
    render(<App />);

    const solutionsTrigger = screen.getByRole('button', { name: /Our Solutions/i });
    await user.click(solutionsTrigger);

    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    const expectedLabels = [
      'Starlink Satellite',
      'IP CCTV Surveillance',
      'Enterprise Networking',
      'Air Conditioning',
      'Automatic Doors',
      'Access Control',
      'PBX Telephony',
      'WiFi Management',
      'Time Attendance',
      'Radio Communications',
    ];

    for (const label of expectedLabels) {
      expect(within(primaryNav).getByRole('link', { name: label })).toBeInTheDocument();
    }
  });

  it('suppresses the cursor aura over photos and media containers while keeping it active on normal page surfaces', () => {
    render(<App />);

    const pbxImage = screen.getByAltText(/Enterprise IP PBX desk telephone/i);
    const pageHeading = screen.getByRole('heading', {
      level: 2,
      name: /Core Technological Architecture/i,
    });

    expect(isOverProtectedMedia(pbxImage)).toBe(true);
    expect(isOverProtectedMedia(pbxImage.parentElement)).toBe(true);
    expect(isOverProtectedMedia(pageHeading)).toBe(false);
  });

  it('opens the comprehensive Starlink solution page with all 4 hardware sets, specs, and comparison matrix', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Our Solutions/i }));
    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    await user.click(within(primaryNav).getByRole('link', { name: 'Starlink Satellite' }));

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Starlink Low-Earth Orbit Connectivity Suites/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 3, name: /Starlink Standard Kit \(Gen 3\)/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Starlink Mini Kit/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Starlink Performance Kit \(Gen 3\)/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Starlink Flat High Performance In-Motion/i,
      })
    ).toBeInTheDocument();

    expect(screen.getByText(/IP69K \(Cables Installed\)/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Side-by-Side Technical Comparison Matrix/i,
      })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Radio Communications' }));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /VHF \/ UHF Digital Tactical Radio Systems/i,
      })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Back to Overview/i }));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /We provide Technological Solutions for your Home, Office & Business\./i,
      })
    ).toBeInTheDocument();
  });
});
