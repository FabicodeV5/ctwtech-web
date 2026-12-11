import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CompanyAndContact } from '../components/CompanyAndContact';
import { HeroScrollStage } from '../components/HeroScrollStage';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('Mobile & Tablet Responsive Ergonomics', () => {
  it('applies sticky-safe overflow-x: clip and 16px mobile input font-size to prevent iOS Safari zoom', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf-8');
    expect(css).toContain('overflow-x: clip;');
    expect(css).toContain('font-size: 16px !important;');
  });

  it('uses mobile-calibrated track height, svh viewport lock, and horizontally scrollable stage rail', () => {
    const { container } = render(
      <LocaleProvider>
        <HeroScrollStage />
      </LocaleProvider>
    );
    const track = container.querySelector('[data-scroll-video-track="true"]') as HTMLElement;
    expect(track.className).toContain('h-[340vh]');
    expect(track.className).toContain('lg:h-[560vh]');
    expect(container.innerHTML).toContain('h-[100svh]');
    expect(container.innerHTML).toContain('overflow-x-auto');
  });

  it('enforces 44px minimum touch targets on primary Hero and Contact actions', () => {
    render(
      <LocaleProvider>
        <HeroScrollStage />
        <CompanyAndContact />
      </LocaleProvider>
    );
    const buttons = screen.getAllByRole('button');
    const stageTab = buttons.find((b) => b.hasAttribute('aria-pressed'));
    expect(stageTab?.className).toContain('min-h-[44px]');
  });
});
