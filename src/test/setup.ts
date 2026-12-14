import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

vi.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: {
    name: 'scrollTrigger',
    register: () => {},
    create: () => ({ kill: () => {} }),
    refresh: () => {},
    killAll: () => {},
    getAll: () => [],
  },
}));

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
  configurable: true,
  value: () => {},
});

Object.defineProperty(HTMLMediaElement.prototype, 'play', {
  configurable: true,
  value: () => Promise.resolve(),
});

Object.defineProperty(HTMLMediaElement.prototype, 'load', {
  configurable: true,
  value: () => {},
});

Object.defineProperty(window, 'scrollTo', {
  writable: true,
  value: () => {},
});

Object.defineProperty(Element.prototype, 'scrollIntoView', {
  configurable: true,
  value: () => {},
});

import { afterEach as _afterEachCooldown } from 'vitest';
import { resetFormDeliveryCooldowns } from '../services/formDelivery';
_afterEachCooldown(() => {
  resetFormDeliveryCooldowns();
});
