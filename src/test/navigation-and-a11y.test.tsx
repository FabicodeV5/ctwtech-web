import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../App';
import { resolveSectionIdFromHash, scrollToSectionByHash } from '../utils/navigation';

afterEach(() => {
  window.history.replaceState(null, '', '#home');
});

describe('History Sync (popstate), Safe Section Scrolling, and Accessibility', () => {
  it('renders localized Skip to main content link, focusable main landmark, and aria-current="page"', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    const skipLink = screen.getByRole('link', { name: /Skip to main content/i });
    expect(skipLink).toHaveAttribute('href', '#main-content');

    const main = screen.getByRole('main');
    expect(main).toHaveAttribute('id', 'main-content');
    expect(main).toHaveAttribute('tabindex', '-1');

    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    expect(within(primaryNav).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');

    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(screen.getByRole('link', { name: /Ir al contenido principal/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '中文' }));
    expect(screen.getByRole('link', { name: /跳至主要内容/ })).toBeInTheDocument();
  });

  it('syncs view on browser popstate and sets aria-current on the active solution link', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    await user.click(within(primaryNav).getByRole('button', { name: /Our Solutions/i }));
    await user.click(within(primaryNav).getByRole('link', { name: 'Starlink Satellite' }));

    expect(await screen.findByRole('heading', { level: 1, name: /Starlink/i })).toBeInTheDocument();
    expect(within(primaryNav).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current', 'page');

    await user.click(within(primaryNav).getByRole('button', { name: /Our Solutions/i }));
    expect(within(primaryNav).getByRole('link', { name: 'Starlink Satellite' })).toHaveAttribute('aria-current', 'page');

    act(() => {
      window.history.replaceState(null, '', '#home');
      window.dispatchEvent(new Event('popstate'));
    });

    expect(screen.getByRole('heading', { level: 2, name: /Official Online Store & Digital Catalogue/i })).toBeInTheDocument();
  });

  it('handles malformed section hashes safely without throwing DOMException', () => {
    expect(resolveSectionIdFromHash('#/solutions/starlink')).toBeNull();
    expect(resolveSectionIdFromHash('#home')).toBeNull();
    expect(resolveSectionIdFromHash('#contact')).toBe('contact');
    expect(() => scrollToSectionByHash('#bad[selector:123')).not.toThrow();
    expect(scrollToSectionByHash('#nonexistent-section')).toBe(false);
  });
});
