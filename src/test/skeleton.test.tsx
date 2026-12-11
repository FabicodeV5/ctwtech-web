import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroScrollStage } from '../components/HeroScrollStage';
import { SolutionDetailSkeleton } from '../components/Skeleton';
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

  it('shows the dark hero video skeleton before video metadata loads', () => {
    const { container } = render(
      <LocaleProvider>
        <HeroScrollStage />
      </LocaleProvider>
    );
    expect(container.querySelector('[data-hero-video-skeleton="true"]')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });
});
