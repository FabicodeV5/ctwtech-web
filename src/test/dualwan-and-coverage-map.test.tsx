import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CompanyAndContact } from '../components/CompanyAndContact';
import { Navbar } from '../components/Navbar';
import { SolutionDetailPage } from '../components/SolutionDetailPage';
import { LocaleProvider } from '../i18n/LocaleContext';
import { buildMapTileUrl, getVisibleTiles, latLngToWorldPx } from '../utils/webMercator';

describe('Phase 7: Interactive Dual-WAN Failover SVG Simulator & Keyless Real-Street/Satellite Georgetown Map', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('computes accurate Web Mercator coordinates and keyless OSM / Esri Satellite tile URLs', () => {
    const hqPx = latLngToWorldPx(6.8012, -58.1394, 15);
    const mallPx = latLngToWorldPx(6.7600, -58.1764, 15);
    expect(hqPx.x).toBeGreaterThan(mallPx.x);
    expect(hqPx.y).toBeLessThan(mallPx.y);

    const tiles = getVisibleTiles(6.8012, -58.1394, 15, 'dark', 1);
    expect(tiles.length).toBe(9);
    expect(tiles[0].url).toMatch(/^https:\/\/tile\.openstreetmap\.org\/15\/\d+\/\d+\.png$/);

    // Esri World Imagery uses /{z}/{y}/{x} ordering
    expect(buildMapTileUrl(15, 11092, 15763, 'satellite')).toBe(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/15/15763/11092'
    );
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

  it('renders keyless OSM Dark/Street and Esri Satellite tiles with HQ, Amazonia Mall, Both view, and zero Interior/Offshore text', () => {
    const { container } = render(
      <LocaleProvider>
        <Navbar />
        <CompanyAndContact />
      </LocaleProvider>
    );

    const mapEl = container.querySelector('[data-guyana-coverage-map="true"]')!;
    expect(mapEl).not.toBeNull();
    expect(mapEl.getAttribute('data-active-hub')).toBe('hq');
    expect(mapEl.getAttribute('data-map-theme')).toBe('dark');
    expect(mapEl.getAttribute('data-map-zoom')).toBe('15');

    // Keyless OpenStreetMap tiles rendered (never API-key-gated CARTO)
    const osmImgs = mapEl.querySelectorAll<HTMLImageElement>('img[src*="tile.openstreetmap.org"]');
    expect(osmImgs.length).toBe(25);
    expect(mapEl.querySelector('img[src*="cartocdn"]')).toBeNull();

    // Outdated Interior & Offshore hub must not exist
    expect(mapEl.querySelector('[data-coverage-hub="interior"]')).toBeNull();
    expect(mapEl.textContent).not.toMatch(/Interior|Offshore/i);

    // Touch targets on switcher buttons
    const hqBtn = mapEl.querySelector<HTMLButtonElement>('[data-coverage-hub="hq"]')!;
    const mallBtn = mapEl.querySelector<HTMLButtonElement>('[data-coverage-hub="mall"]')!;
    const bothBtn = mapEl.querySelector<HTMLButtonElement>('[data-coverage-hub="both"]')!;
    expect(hqBtn.className).toContain('min-h-[44px]');
    expect(mallBtn.className).toContain('min-h-[44px]');
    expect(bothBtn.className).toContain('min-h-[44px]');

    // Directions link switches from Mandela Ave to Amazonia Mall
    const dirLink = mapEl.querySelector<HTMLAnchorElement>('[data-coverage-directions="true"]')!;
    expect(dirLink.href).toContain('6.8012,-58.1394');

    fireEvent.click(mallBtn);
    expect(mapEl.getAttribute('data-active-hub')).toBe('mall');
    expect(dirLink.href).toContain('Amazonia+Mall');

    // Overview ("Both") zooms out to level 12 showing both hubs together
    fireEvent.click(bothBtn);
    expect(mapEl.getAttribute('data-map-zoom')).toBe('12');

    // Zoom + and Satellite / Street layer buttons work cleanly
    fireEvent.click(mapEl.querySelector('[data-map-zoom-in="true"]')!);
    expect(mapEl.getAttribute('data-map-zoom')).toBe('13');

    fireEvent.click(mapEl.querySelector('[data-map-theme-btn="satellite"]')!);
    expect(mapEl.getAttribute('data-map-theme')).toBe('satellite');
    expect(
      mapEl.querySelectorAll<HTMLImageElement>('img[src*="server.arcgisonline.com"]').length
    ).toBe(25);

    fireEvent.click(mapEl.querySelector('[data-map-theme-btn="street"]')!);
    expect(mapEl.getAttribute('data-map-theme')).toBe('street');

    // Localizes cleanly to Spanish
    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(mapEl.textContent).toContain('Mapa Georgetown y East Bank');
  });
});
