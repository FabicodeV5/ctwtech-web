import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../utils/viewTransition';

interface RouteProgressBarProps {
  routeKey: string;
}

export function RouteProgressBar({ routeKey }: RouteProgressBarProps) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const bar = barRef.current;
    if (!bar || prefersReducedMotion() || import.meta.env.MODE === 'test') return;

    gsap.killTweensOf(bar);
    const tl = gsap.timeline();
    tl.set(bar, { scaleX: 0, opacity: 1, transformOrigin: 'left center' })
      .to(bar, { scaleX: 0.82, duration: 0.24, ease: 'power3.out' })
      .to(bar, { scaleX: 1, duration: 0.2, ease: 'power2.out' })
      .to(bar, { opacity: 0, duration: 0.22, ease: 'power2.inOut' });

    return () => {
      tl.kill();
    };
  }, [routeKey]);

  return (
    <div
      aria-hidden="true"
      data-route-progress="true"
      data-route-key={routeKey}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] overflow-hidden print:hidden"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#0A2B6E] via-[#18D2D9] to-[#0A2B6E] opacity-0 will-change-transform"
      />
    </div>
  );
}

interface PageTransitionStageProps {
  routeKey: string;
  children: ReactNode;
}

export function PageTransitionStage({ routeKey, children }: PageTransitionStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  useLayoutEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion() || import.meta.env.MODE === 'test') return;

    gsap.killTweensOf(stage);
    const hasNativeVT =
      typeof document !== 'undefined' &&
      typeof (document as Document & { startViewTransition?: unknown }).startViewTransition === 'function';

    const tween = gsap.fromTo(
      stage,
      hasNativeVT ? { y: 10 } : { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: hasNativeVT ? 0.42 : 0.46,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );

    return () => {
      tween.kill();
    };
  }, [routeKey]);

  return (
    <div ref={stageRef} data-route-stage="true" data-route-key={routeKey}>
      {children}
    </div>
  );
}

interface SolutionMotionBoundaryProps {
  solutionKey: string;
  children: ReactNode;
}

export function SolutionMotionBoundary({ solutionKey, children }: SolutionMotionBoundaryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion() || import.meta.env.MODE === 'test') return;

    const heroImg = el.querySelector<HTMLImageElement>('[data-solution-hero-media] img');
    const heroTexts = el.querySelectorAll<HTMLElement>('section:first-of-type h1, section:first-of-type h1 ~ p');

    const tweens: gsap.core.Tween[] = [];

    if (heroImg) {
      gsap.killTweensOf(heroImg);
      tweens.push(
        gsap.fromTo(
          heroImg,
          { scale: 1.045 },
          { scale: 1, duration: 0.82, ease: 'power3.out', clearProps: 'transform' }
        )
      );
    }

    if (heroTexts.length > 0) {
      gsap.killTweensOf(heroTexts);
      tweens.push(
        gsap.fromTo(
          heroTexts,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.06,
            delay: 0.04,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        )
      );
    }

    return () => {
      for (const t of tweens) t.kill();
    };
  }, [solutionKey]);

  return (
    <div ref={containerRef} data-solution-motion={solutionKey}>
      {children}
    </div>
  );
}
