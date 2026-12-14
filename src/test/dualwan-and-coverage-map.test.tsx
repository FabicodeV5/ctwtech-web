import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CompanyAndContact } from '../components/CompanyAndContact';
import { Navbar } from '../components/Navbar';
import { SolutionDetailPage } from '../components/SolutionDetailPage';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('Phase 7: Interactive Dual-WAN Failover SVG Simulator & Detailed Georgetown/EBD Vector Map', () => {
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

    fireEvent.click(toggleBtn);
    expect(simulator!.getAttribute('data-failover-state')).toBe('starlink-failover');
    expect(toggleBtn.getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(simulator!.textContent).toContain('Conmutación Automática Fibra');

    fireEvent.click(screen.getByRole('button', { name: '中文' }));
    expect(simulator!.textContent).toContain('双 WAN');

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

  it('renders the detailed Georgetown & East Bank Demerara SVG map with only HQ and Amazonia Mall (no Interior/Offshore)', () => {
    const { container } = render(
      <LocaleProvider>
        <Navbar />
        <CompanyAndContact />
      </LocaleProvider>
    );

    const mapEl = container.querySelector('[data-guyana-coverage-map="true"]')!;
    expect(mapEl).not.toBeNull();
    expect(mapEl.querySelector('svg')).not.toBeNull();
    expect(mapEl.getAttribute('data-active-hub')).toBe('hq');

    // Outdated Interior & Offshore hub must not exist
    expect(mapEl.querySelector('[data-coverage-hub="interior"]')).toBeNull();
    expect(mapEl.textContent).not.toMatch(/Interior|Offshore/i);

    // Cartographic landmarks present
    expect(mapEl.textContent).toContain('ATLANTIC OCEAN');
    expect(mapEl.textContent).toContain('DEMERARA RIVER');
    expect(mapEl.textContent).toContain('HARBOUR BRIDGE');
    expect(mapEl.textContent).toContain('HEROES HWY');

    const hqBtn = mapEl.querySelector<HTMLButtonElement>('[data-coverage-hub="hq"]')!;
    const mallBtn = mapEl.querySelector<HTMLButtonElement>('[data-coverage-hub="mall"]')!;
    expect(hqBtn.className).toContain('min-h-[44px]');
    expect(mallBtn.className).toContain('min-h-[44px]');

    // Directions link points to Google Maps for HQ, then updates to Amazonia Mall
    const dirLink = mapEl.querySelector<HTMLAnchorElement>('[data-coverage-directions="true"]')!;
    expect(dirLink.href).toContain('google.com/maps');
    expect(dirLink.href).toContain('Mandela');

    fireEvent.click(mallBtn);
    expect(mapEl.getAttribute('data-active-hub')).toBe('mall');
    expect(mapEl.textContent).toContain('Amazonia Mall');
    expect(dirLink.href).toContain('Amazonia+Mall');

    // Localizes cleanly to Spanish
    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(mapEl.textContent).toContain('Nuestras Dos Sedes');
  });
});
