import { isReducedMotionPreferred } from '../motion/heroRafLoop';

export const ALLOWED_SECTION_IDS = new Set<string>([
  'solutions',
  'specialized-systems',
  'catalogue',
  'company',
  'contact',
  'speak-up',
  'promotion-quote',
  'comparison-matrix',
  'main-content',
]);

export function resolveSectionIdFromHash(hash: string): string | null {
  const trimmed = hash.trim();
  if (!trimmed.startsWith('#') || trimmed.startsWith('#/')) {
    return null;
  }
  const rawId = trimmed.slice(1).trim();
  if (!rawId || rawId === 'home') {
    return null;
  }
  let decoded: string;
  try {
    decoded = decodeURIComponent(rawId);
  } catch {
    return null;
  }
  return ALLOWED_SECTION_IDS.has(decoded) ? decoded : null;
}

export function normalizeHomeSectionHash(hash: string): string {
  const validId = resolveSectionIdFromHash(hash);
  return validId ? `#${validId}` : '#home';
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
