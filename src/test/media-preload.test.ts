import { afterEach, describe, expect, it, vi } from 'vitest';
import { getHeroVideoPreload } from '../motion/mediaPreload';

afterEach(() => {
  vi.restoreAllMocks();
  Object.defineProperty(navigator, 'connection', { configurable: true, value: undefined });
});

describe('Hero video adaptive preload strategy', () => {
  it('uses auto preload on desktop broadband when reduced-motion is off', () => {
    expect(getHeroVideoPreload()).toBe('auto');
  });

  it('switches to metadata preload on Save-Data or slow cellular connections', () => {
    Object.defineProperty(navigator, 'connection', {
      configurable: true,
      value: { saveData: true, effectiveType: '4g' },
    });
    expect(getHeroVideoPreload()).toBe('metadata');

    Object.defineProperty(navigator, 'connection', {
      configurable: true,
      value: { saveData: false, effectiveType: '3g' },
    });
    expect(getHeroVideoPreload()).toBe('metadata');
  });

  it('switches to metadata preload on mobile viewports', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: query.includes('max-width: 767px'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));
    expect(getHeroVideoPreload()).toBe('metadata');
  });
});
