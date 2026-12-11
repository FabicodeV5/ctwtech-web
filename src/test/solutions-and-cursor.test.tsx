import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App';
import { isOverProtectedMedia } from '../components/CursorGlow';

describe('All 10 Solutions Mega-Menu, Full Multi-Locale Detail Pages, and Photo Aura Suppression', () => {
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
    const auraContainer = document.querySelector('[data-cursor-aura="true"]');
    expect(auraContainer).toBeInTheDocument();
    expect(auraContainer?.children.length).toBe(1);
  });

  it('translates the entire Starlink detail page (kits, spec labels, metrics, architecture summary, and navbar) into Chinese and Spanish', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Our Solutions/i }));
    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    await user.click(within(primaryNav).getByRole('link', { name: 'Starlink Satellite' }));

    // Switch to Chinese while on #/solutions/starlink
    await user.click(screen.getByRole('button', { name: '中文' }));

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: /Starlink 全系硬件套装与详细技术规格/,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Starlink 标准版套装 \(Gen 3\)/,
      })
    ).toBeInTheDocument();
    expect(screen.getAllByText('天线类型').length).toBeGreaterThan(0);
    expect(screen.getByText('峰值下行带宽')).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: '监督' })).toBeInTheDocument();

    // Switch to Spanish while on #/solutions/starlink
    await user.click(screen.getByRole('button', { name: 'ES' }));

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Sets de Equipos Starlink y Especificaciones Técnicas/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: /Kit Starlink Estándar \(Gen 3\)/i,
      })
    ).toBeInTheDocument();
    expect(screen.getAllByText('Tipo de Antena').length).toBeGreaterThan(0);
    expect(within(primaryNav).getByRole('link', { name: 'Ética' })).toBeInTheDocument();
  });

  it('navigates between dedicated solution detail pages and returns to the Home overview', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Our Solutions/i }));
    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    await user.click(within(primaryNav).getByRole('link', { name: 'Starlink Satellite' }));

    await user.click(await within(screen.getByRole('main')).findByRole('link', { name: 'Radio Communications' }));
    expect(
      await screen.findByRole('heading', {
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
