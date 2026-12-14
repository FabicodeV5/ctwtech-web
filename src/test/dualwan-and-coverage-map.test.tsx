import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CompanyAndContact } from '../components/CompanyAndContact';
import { Navbar } from '../components/Navbar';
import { SolutionDetailPage } from '../components/SolutionDetailPage';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('Phase 7: Interactive Dual-WAN Failover SVG Simulator & Guyana Coverage Vector Map', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders the Dual-WAN SVG simulator on starlink and networking pages, switches routes on simulated fiber outage, and localizes', () => {
    const { container, rerender } = render(
      <LocaleProvider>
        <Navbar activeSolution="starlink" />
        <SolutionDetailPage
          slug="starlink"
          onBackHome={vi.fn()}
          onSelectSolution={vi.fn()}
        />
      </LocaleProvider>
    );

    const simulator = container.querySelector('[data-dualwan-simulator="true"]');
    expect(simulator).not.toBeNull();
    expect(simulator!.getAttribute('data-failover-state')).toBe('fiber-primary');
    expect(simulator!.querySelector('svg')).not.toBeNull();

    const toggleBtn = container.querySelector<HTMLButtonElement>('[data-dualwan-toggle="true"]')!;
    expect(toggleBtn).not.toBeNull();
    expect(toggleBtn.className).toContain('min-h-[44px]');
    expect(toggleBtn.getAttribute('aria-pressed')).toBe('false');

    // Simulate terrestrial fiber cut -> automatic failover to Starlink Enterprise LEO
    fireEvent.click(toggleBtn);
    expect(simulator!.getAttribute('data-failover-state')).toBe('starlink-failover');
    expect(toggleBtn.getAttribute('aria-pressed')).toBe('true');

    // Localize to Spanish and Chinese
    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(simulator!.textContent).toContain('Conmutación Automática Fibra');

    fireEvent.click(screen.getByRole('button', { name: '中文' }));
    expect(simulator!.textContent).toContain('双 WAN');

    // Non-connectivity solutions (e.g., air-conditioning) should not render Dual-WAN simulator
    rerender(
      <LocaleProvider>
        <Navbar activeSolution="air-conditioning" />
        <SolutionDetailPage
          slug="air-conditioning"
          onBackHome={vi.fn()}
          onSelectSolution={vi.fn()}
        />
      </LocaleProvider>
    );
    expect(container.querySelector('[data-dualwan-simulator="true"]')).toBeNull();
  });

  it('renders the CSP-safe SVG Guyana Coverage Map in #contact and switches between HQ, Amazonia Mall, and Interior hubs', () => {
    const { container } = render(
      <LocaleProvider>
        <Navbar />
        <CompanyAndContact />
      </LocaleProvider>
    );

    const mapEl = container.querySelector('[data-guyana-coverage-map="true"]');
    expect(mapEl).not.toBeNull();
    expect(mapEl!.querySelector('svg')).not.toBeNull();
    expect(mapEl!.getAttribute('data-active-hub')).toBe('hq');

    const mallBtn = mapEl!.querySelector<HTMLButtonElement>('[data-coverage-hub="mall"]')!;
    const interiorBtn = mapEl!.querySelector<HTMLButtonElement>('[data-coverage-hub="interior"]')!;
    expect(mallBtn.className).toContain('min-h-[44px]');
    expect(interiorBtn.className).toContain('min-h-[44px]');

    fireEvent.click(mallBtn);
    expect(mapEl!.getAttribute('data-active-hub')).toBe('mall');
    expect(mapEl!.textContent).toContain('Amazonia Mall');

    fireEvent.click(interiorBtn);
    expect(mapEl!.getAttribute('data-active-hub')).toBe('interior');

    // Localizes cleanly to Spanish
    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(mapEl!.textContent).toContain('Cobertura Operativa y Sedes');
  });
});
