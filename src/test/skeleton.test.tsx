import fs from 'node:fs';
import path from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HeroScrollStage } from '../components/HeroScrollStage';
import { SkeletonImage, SolutionDetailSkeleton } from '../components/Skeleton';
import { SolutionDetailPage } from '../components/SolutionDetailPage';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('Loading Skeletons', () => {
  it('renders accessible SolutionDetailSkeleton while lazy detail chunks load', () => {
    const { container } = render(
      <LocaleProvider>
        <SolutionDetailSkeleton />
      </LocaleProvider>
    );
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
  });

  it('shows dark skeletons on HeroScrollStage before poster and video metadata load', () => {
    const { container } = render(
      <LocaleProvider>
        <HeroScrollStage />
      </LocaleProvider>
    );
    expect(container.querySelector('[data-hero-video-skeleton="true"]')).not.toBeNull();
    expect(container.querySelector('[data-image-skeleton="true"]')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('keeps SkeletonImage hidden until load + decode() resolve and resets immediately on src change', async () => {
    let resolveDecode!: () => void;
    const decodeMock = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveDecode = resolve;
        })
    );

    const { container, rerender } = render(
      <LocaleProvider>
        <SkeletonImage src="/media/hardware/starlink-1.webp" alt="Starlink hardware" />
      </LocaleProvider>
    );

    const img = screen.getByAltText('Starlink hardware') as HTMLImageElement;
    Object.defineProperty(img, 'decode', { configurable: true, value: decodeMock });

    expect(container.querySelector('[data-image-skeleton="true"]')).not.toBeNull();
    expect(img.className).toContain('opacity-0');

    // Load fires, but decode() has not finished yet — skeleton must remain visible
    fireEvent.load(img);
    expect(decodeMock).toHaveBeenCalledTimes(1);
    expect(container.querySelector('[data-image-skeleton="true"]')).not.toBeNull();
    expect(img.className).toContain('opacity-0');

    // Once decode() resolves, skeleton clears and image reveals cleanly
    resolveDecode();
    await waitFor(() => {
      expect(container.querySelector('[data-image-skeleton="true"]')).toBeNull();
      expect(img.className).toContain('opacity-100');
    });

    // Switching src must immediately restore the skeleton with zero flash
    rerender(
      <LocaleProvider>
        <SkeletonImage src="/media/hardware/cctv-1.webp" alt="Starlink hardware" />
      </LocaleProvider>
    );
    expect(container.querySelector('[data-image-skeleton="true"]')).not.toBeNull();
    expect(img.className).toContain('opacity-0');
  });

  it('shows a skeleton on SolutionDetailPage hero media until the hero photo loads', () => {
    const { container } = render(
      <LocaleProvider>
        <SolutionDetailPage
          slug="starlink"
          onBackHome={() => {}}
          onSelectSolution={() => {}}
          onRequestQuote={() => {}}
        />
      </LocaleProvider>
    );

    const heroMedia = container.querySelector('[data-solution-hero-media="starlink"]');
    expect(heroMedia).not.toBeNull();
    expect(heroMedia?.querySelector('[data-image-skeleton="true"]')).not.toBeNull();

    const heroImg = heroMedia?.querySelector('img');
    expect(heroImg).not.toBeNull();
    expect(heroImg?.className).toContain('opacity-0');

    fireEvent.load(heroImg!);
    expect(heroMedia?.querySelector('[data-image-skeleton="true"]')).toBeNull();
    expect(heroImg?.className).toContain('opacity-100');
  });

  it('enforces SkeletonImage across all UI components (zero raw <img> tags outside Skeleton & map tiles)', () => {
    const componentsDir = path.resolve(process.cwd(), 'src/components');
    const files = fs.readdirSync(componentsDir).filter((f) => f.endsWith('.tsx'));
    const offenders: string[] = [];

    for (const file of files) {
      if (file === 'Skeleton.tsx' || file === 'GuyanaCoverageMap.tsx') continue;
      const content = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
      if (/<img/.test(content)) {
        offenders.push(file);
      }
    }

    expect(offenders).toEqual([]);
  });
});
