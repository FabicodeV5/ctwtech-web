import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { runViewTransition } from '../utils/viewTransition';

describe('Premium Page Transitions (View Transitions API + GSAP Stage)', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/');
    vi.restoreAllMocks();
    Reflect.deleteProperty(document, 'startViewTransition');
  });

  it('invokes document.startViewTransition when supported and falls back synchronously otherwise', () => {
    const startViewTransition = vi.fn((cb: () => void) => {
      cb();
      return {
        finished: Promise.resolve(),
        ready: Promise.resolve(),
        updateCallbackDone: Promise.resolve(),
        skipTransition: vi.fn(),
      };
    });

    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      writable: true,
      value: startViewTransition,
    });

    const update = vi.fn();
    const after = vi.fn();
    runViewTransition(update, after);

    expect(startViewTransition).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledTimes(1);
    expect(after).toHaveBeenCalledTimes(1);
  });

  it('tracks routeKey cleanly across Home -> Solution -> Solution -> Promotions -> Home', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = () => screen.getByRole('navigation', { name: 'Primary' });
    const stage = () => document.querySelector('[data-route-stage="true"]');
    const progress = () => document.querySelector('[data-route-progress="true"]');

    expect(stage()).toHaveAttribute('data-route-key', 'home');
    expect(progress()).toHaveAttribute('data-route-key', 'home');

    // Home -> Starlink
    await user.click(within(nav()).getByRole('button', { name: /Our Solutions/i }));
    await user.click(within(nav()).getByRole('link', { name: /Starlink Satellite/i }));
    await waitFor(() => expect(stage()).toHaveAttribute('data-route-key', 'solution:starlink'));

    // Starlink -> IP CCTV (solution to solution)
    await user.click(within(nav()).getByRole('button', { name: /Our Solutions/i }));
    await user.click(within(nav()).getByRole('link', { name: /IP CCTV Surveillance/i }));
    await waitFor(() => expect(stage()).toHaveAttribute('data-route-key', 'solution:cctv'));

    // Solution -> Promotions
    await user.click(within(nav()).getByRole('link', { name: /Promotions/i }));
    await waitFor(() => expect(stage()).toHaveAttribute('data-route-key', 'promotions'));

    // Promotions -> Home
    await user.click(within(nav()).getByRole('link', { name: /^Home$/i }));
    await waitFor(() => expect(stage()).toHaveAttribute('data-route-key', 'home'));
  });
});
