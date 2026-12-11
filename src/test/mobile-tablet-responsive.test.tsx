import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CompanyAndContact } from '../components/CompanyAndContact';
import { HeroScrollStage } from '../components/HeroScrollStage';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('Mobile, Foldable & Tablet Responsive Ergonomics', () => {
  it('applies sticky-safe overflow-x: clip and 16px mobile input font-size to prevent iOS Safari zoom', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf-8');
    expect(css).toContain('overflow-x: clip;');
    expect(css).toContain('font-size: 16px !important;');
  });

  it('renders a full-width 16:9 uncropped video frame (object-contain) on mobile/tablet/foldable and full-bleed cover on desktop', () => {
    const { container } = render(
      <LocaleProvider>
        <HeroScrollStage />
      </LocaleProvider>
    );
    const track = container.querySelector('[data-scroll-video-track="true"]') as HTMLElement;
    expect(track.className).toContain('h-[340vh]');
    expect(track.className).toContain('lg:h-[560vh]');
    expect(container.innerHTML).toContain('aspect-video');
    expect(container.innerHTML).toContain('object-contain');
    expect(container.innerHTML).toContain('lg:object-cover');
    expect(container.innerHTML).toContain('overflow-x-auto');
  });

  it('enforces 44px minimum touch targets on all Hero stage tabs', () => {
    render(
      <LocaleProvider>
        <HeroScrollStage />
        <CompanyAndContact />
      </LocaleProvider>
    );
    const stageTabs = screen.getAllByRole('button').filter((b) => b.hasAttribute('aria-pressed'));
    expect(stageTabs.length).toBeGreaterThan(0);
    for (const tab of stageTabs) {
      expect(tab.className).toContain('min-h-[44px]');
    }
  });
});
