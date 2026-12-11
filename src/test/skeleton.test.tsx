import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../i18n/LocaleContext';
import {
  SkeletonImage,
  SolutionDetailSkeleton,
  SolutionsGridSkeleton,
} from '../components/Skeleton';

describe('Skeleton loading states', () => {
  it('displays a dark shimmer skeleton while an image loads and clears it smoothly on load', () => {
    render(
      <LocaleProvider>
        <SkeletonImage src="/media/starlink/standard-gen3.jpg" alt="Starlink Standard Kit" />
      </LocaleProvider>
    );

    expect(screen.getByRole('status', { name: /Loading content/i })).toBeInTheDocument();

    const img = screen.getByAltText('Starlink Standard Kit');
    expect(img).toHaveClass('opacity-0');

    fireEvent.load(img);

    expect(screen.queryByRole('status', { name: /Loading content/i })).not.toBeInTheDocument();
    expect(img).toHaveClass('opacity-100');
  });

  it('renders localized layout skeletons without eyebrows or numerical prefixes', () => {
    render(
      <LocaleProvider initialLocale="es">
        <SolutionsGridSkeleton />
        <SolutionDetailSkeleton />
      </LocaleProvider>
    );

    const statuses = screen.getAllByRole('status', { name: /Cargando contenido/i });
    expect(statuses.length).toBe(2);
    expect(document.querySelector('[data-solutions-skeleton="true"]')).toBeInTheDocument();
    expect(document.querySelector('[data-detail-skeleton="true"]')).toBeInTheDocument();
  });
});
