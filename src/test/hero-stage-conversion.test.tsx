import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HeroScrollStage } from '../components/HeroScrollStage';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('HeroScrollStage stage CTA discipline and mobile rail affordance', () => {
  it('renders primary/secondary CTA buttons only on overview and swaps to a clean inline link on solution stages', () => {
    window.localStorage.clear();
    const onSelectSolution = vi.fn();

    const { container } = render(
      <LocaleProvider>
        <HeroScrollStage onSelectSolution={onSelectSolution} />
      </LocaleProvider>
    );

    // Overview stage: boxed CTA buttons visible, inline stage link absent
    expect(container.querySelector('[data-hero-overview-ctas="true"]')).not.toBeNull();
    expect(container.querySelector('[data-hero-stage-link]')).toBeNull();

    // Mobile horizontal rail includes subtle edge-fade mask class
    expect(container.querySelector('.ctwt-rail-fade-mobile')).not.toBeNull();

    // Switch to Starlink stage via bottom rail tab
    const starlinkTab = screen.getByRole('button', { name: /starlink/i });
    fireEvent.click(starlinkTab);

    // Solution stage: boxed CTA buttons gone, lightweight inline link active and wired to onSelectSolution
    expect(container.querySelector('[data-hero-overview-ctas="true"]')).toBeNull();
    const stageLink = container.querySelector<HTMLAnchorElement>('[data-hero-stage-link="starlink"]');
    expect(stageLink).not.toBeNull();

    fireEvent.click(stageLink!);
    expect(onSelectSolution).toHaveBeenCalledTimes(1);
    expect(onSelectSolution).toHaveBeenCalledWith('starlink');
  });
});
