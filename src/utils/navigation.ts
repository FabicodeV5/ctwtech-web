import { isReducedMotionPreferred } from '../motion/heroRafLoop';

export function resolveSectionIdFromHash(hash: string): string | null {
  const trimmed = hash.trim();
  if (!trimmed.startsWith('#') || trimmed.startsWith('#/')) {
    return null;
  }
  const rawId = trimmed.slice(1).trim();
  if (!rawId || rawId === 'home') {
    return null;
  }
  try {
    return decodeURIComponent(rawId);
  } catch {
    return rawId;
  }
}

export function getScrollBehavior(): ScrollBehavior {
  return isReducedMotionPreferred() ? 'auto' : 'smooth';
}

export function scrollToTop(): void {
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
}

export function scrollToSectionByHash(sectionHash: string): boolean {
  const id = resolveSectionIdFromHash(sectionHash);
  if (!id) {
    scrollToTop();
    return false;
  }
  const el = document.getElementById(id);
  if (!el) {
    scrollToTop();
    return false;
  }
  el.scrollIntoView?.({ behavior: getScrollBehavior() });
  return true;
}
