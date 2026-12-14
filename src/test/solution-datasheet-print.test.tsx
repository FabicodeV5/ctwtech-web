import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Navbar } from '../components/Navbar';
import { SolutionDetailPage } from '../components/SolutionDetailPage';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('SolutionDetailPage 1-Click Printable Technical Datasheet (@media print)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders localized print datasheet button with 44px touch target and invokes window.print()', () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});

    const { container } = render(
      <LocaleProvider>
        <Navbar activeSolution="starlink" />
        <SolutionDetailPage
          slug="starlink"
          onBackHome={vi.fn()}
          onSelectSolution={vi.fn()}
        />
      </LocaleProvider>
    );

    const printBtn = container.querySelector<HTMLButtonElement>('[data-solution-print-btn="true"]');
    expect(printBtn).not.toBeNull();
    expect(printBtn!.className).toContain('min-h-[44px]');
    expect(printBtn!.textContent).toContain('Download Technical Spec Sheet');

    fireEvent.click(printBtn!);
    expect(printSpy).toHaveBeenCalledTimes(1);

    // Executive print-only header and footer contain official CT Williams contact info
    const printHeader = container.querySelector('[data-solution-print-header="true"]');
    const printFooter = container.querySelector('[data-solution-print-footer="true"]');
    expect(printHeader).not.toBeNull();
    expect(printFooter).not.toBeNull();
    expect(printFooter!.textContent).toContain('info@ctwtech.com');
    expect(printFooter!.textContent).toContain('Lot 4 Mandela Avenue');
    expect(printFooter!.textContent).toContain('Amazonia Mall');

    // Localizes button cleanly to Spanish and Chinese
    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(printBtn!.textContent).toContain('Descargar Ficha Técnica');

    fireEvent.click(screen.getByRole('button', { name: '中文' }));
    expect(printBtn!.textContent).toContain('下载技术规格书');
  });

  it('defines @media print layout rules in src/index.css to hide web chrome and prevent split cards', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf-8');
    expect(css).toContain('@media print');
    expect(css).toContain('print-color-adjust: exact');
    expect(css).toContain('break-inside: avoid');
  });
});
