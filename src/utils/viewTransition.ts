import { flushSync } from 'react-dom';

type ViewTransitionDoc = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    finished: Promise<void>;
    ready: Promise<void>;
  };
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function runViewTransition(updateDom: () => void, afterUpdate?: () => void): void {
  const runSync = () => {
    updateDom();
    afterUpdate?.();
  };

  if (typeof document === 'undefined' || prefersReducedMotion()) {
    runSync();
    return;
  }

  const doc = document as ViewTransitionDoc;
  if (typeof doc.startViewTransition !== 'function') {
    runSync();
    return;
  }

  try {
    doc.startViewTransition(() => {
      try {
        flushSync(updateDom);
      } catch {
        updateDom();
      }
      afterUpdate?.();
    });
  } catch {
    runSync();
  }
}
