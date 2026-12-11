interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

export function getHeroVideoPreload(): 'auto' | 'metadata' {
  if (typeof window === 'undefined') return 'metadata';

  const nav = navigator as Navigator & { connection?: NetworkInformationLike };
  const conn = nav.connection;
  if (conn?.saveData) return 'metadata';
  if (conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g' || conn?.effectiveType === '3g') {
    return 'metadata';
  }

  if (typeof window.matchMedia === 'function') {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'metadata';
    }
    if (window.matchMedia('(max-width: 767px)').matches) {
      return 'metadata';
    }
  }

  return 'auto';
}
