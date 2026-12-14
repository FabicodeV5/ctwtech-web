import { useEffect, useState } from 'react';

export const SPY_SECTION_IDS = ['home', 'catalogue', 'company', 'contact', 'speak-up'] as const;
export type SpySectionId = (typeof SPY_SECTION_IDS)[number];

function isSpySectionId(value: string): value is SpySectionId {
  return (SPY_SECTION_IDS as readonly string[]).includes(value);
}

export function useSectionScrollSpy(enabled: boolean): SpySectionId {
  const [activeSection, setActiveSection] = useState<SpySectionId>('home');

  useEffect(() => {
    if (!enabled) {
      setActiveSection('home');
      return;
    }
    if (typeof window === 'undefined' || typeof window.IntersectionObserver !== 'function') {
      return;
    }

    const ratios = new Map<SpySectionId, number>();

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target?.id;
          if (!id || !isSpySectionId(id)) continue;
          if (entry.isIntersecting) {
            ratios.set(id, entry.intersectionRatio > 0 ? entry.intersectionRatio : 0.01);
          } else {
            ratios.set(id, 0);
          }
        }

        let bestId: SpySectionId | null = null;
        let bestRatio = 0;
        for (const id of SPY_SECTION_IDS) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > 0 && ratio >= bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection((prev) => (prev === bestId ? prev : bestId));
        }
      },
      {
        root: null,
        rootMargin: '-18% 0px -52% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const id of SPY_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [enabled]);

  return enabled ? activeSection : 'home';
}
