import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Navbar } from '../components/Navbar';
import { SolutionDetailPage } from '../components/SolutionDetailPage';
import { LocaleProvider } from '../i18n/LocaleContext';
import {
  calculateCctvSizing,
  calculateRadioCoverage,
  calculateWifiCoverage,
} from '../utils/engineeringCalculators';

describe('Phase 8 Block C: Interactive Engineering Calculators (CCTV Storage/NVR & Wi-Fi/Radio Coverage)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('computes accurate monotonic CCTV storage, Wi-Fi AP density, and VHF/UHF radio recommendations', () => {
    const baseCctv = calculateCctvSizing({
      cameras: 8,
      resolution: '1080p',
      retentionDays: 14,
      recordingMode: 'motion',
    });
    const heavyCctv = calculateCctvSizing({
      cameras: 32,
      resolution: '4k',
      retentionDays: 60,
      recordingMode: 'continuous',
    });
    expect(heavyCctv.storageTb).toBeGreaterThan(baseCctv.storageTb);
    expect(heavyCctv.recommendedNvrChannels).toBe(32);
    expect(heavyCctv.poeBudgetWatts).toBeGreaterThan(baseCctv.poeBudgetWatts);

    const openWifi = calculateWifiCoverage(1000, 'open');
    const concreteWifi = calculateWifiCoverage(1000, 'concrete');
    expect(concreteWifi.recommendedAps).toBeGreaterThan(openWifi.recommendedAps);

    expect(calculateRadioCoverage(1000, 'concrete').recommendedBand).toContain('UHF');
    expect(calculateRadioCoverage(6000, 'outdoor').recommendedBand).toContain('VHF');
    expect(calculateRadioCoverage(6000, 'outdoor').repeaterArchitecture).toBe('ip-linked');
  });

  it('mounts CctvSizingCalculator on cctv solution page, updates live TB/NVR & WhatsApp spec, and localizes', () => {
    const { container } = render(
      <LocaleProvider>
        <Navbar activeSolution="cctv" />
        <SolutionDetailPage slug="cctv" onBackHome={vi.fn()} onSelectSolution={vi.fn()} />
      </LocaleProvider>
    );

    const calc = container.querySelector('[data-cctv-calculator="true"]')!;
    expect(calc).not.toBeNull();
    expect(container.querySelector('[data-wireless-calculator="true"]')).toBeNull();

    const cam32Btn = calc.querySelector<HTMLButtonElement>('[data-cctv-cameras="32"]')!;
    expect(cam32Btn.className).toContain('min-h-[44px]');
    fireEvent.click(cam32Btn);
    fireEvent.click(calc.querySelector('[data-cctv-resolution="4k"]')!);
    fireEvent.click(calc.querySelector('[data-cctv-retention="60"]')!);

    expect(calc.querySelector('[data-cctv-output-nvr="true"]')!.textContent).toContain('32');
    const waHref = decodeURIComponent(
      calc.querySelector<HTMLAnchorElement>('[data-cctv-wa-cta="true"]')!.href
    );
    expect(waHref).toContain('32x 4K');

    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(calc.textContent).toContain('Calculadora de Almacenamiento CCTV');
  });

  it('mounts WirelessCoverageCalculator in wifi/radio modes and omits calculators on unrelated pages', () => {
    const { container, rerender } = render(
      <LocaleProvider>
        <Navbar activeSolution="wifi" />
        <SolutionDetailPage slug="wifi" onBackHome={vi.fn()} onSelectSolution={vi.fn()} />
      </LocaleProvider>
    );

    const wifiCalc = container.querySelector('[data-wireless-calculator="true"]')!;
    expect(wifiCalc).not.toBeNull();
    expect(wifiCalc.getAttribute('data-calculator-mode')).toBe('wifi');

    fireEvent.click(wifiCalc.querySelector('[data-wireless-area="2500"]')!);
    fireEvent.click(wifiCalc.querySelector('[data-wireless-env="concrete"]')!);
    expect(wifiCalc.querySelector('[data-wifi-output-aps="true"]')!.textContent).toContain('27 APs');

    rerender(
      <LocaleProvider>
        <Navbar activeSolution="radio" />
        <SolutionDetailPage slug="radio" onBackHome={vi.fn()} onSelectSolution={vi.fn()} />
      </LocaleProvider>
    );
    const radioCalc = container.querySelector('[data-wireless-calculator="true"]')!;
    expect(radioCalc.getAttribute('data-calculator-mode')).toBe('radio');
    fireEvent.click(radioCalc.querySelector('[data-wireless-env="outdoor"]')!);
    expect(radioCalc.querySelector('[data-radio-output-band="true"]')!.textContent).toContain('VHF');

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
    expect(container.querySelector('[data-cctv-calculator="true"]')).toBeNull();
    expect(container.querySelector('[data-wireless-calculator="true"]')).toBeNull();
  });
});
