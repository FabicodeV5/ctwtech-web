import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getSolutionRouteHref, type SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { getHeroVideoPreload } from '../motion/mediaPreload';
import {
  createDemandRafController,
  isReducedMotionPreferred,
  type DemandRafController,
} from '../motion/heroRafLoop';
import {
  HERO_SCROLL_POSTER_SRC,
  HERO_SCROLL_VIDEO_SRC,
  VIDEO_STAGE_CUES,
  clampProgress,
  computeTargetVideoTime,
  getStageAnchorProgress,
  resolveHeroStage,
  syncVideoCurrentTime,
  type HeroStageKey,
} from '../motion/scrollVideoController';

gsap.registerPlugin(ScrollTrigger);

interface HeroScrollStageProps {
  videoSrc?: string;
  posterSrc?: string;
  onSelectSolution?: (slug: SolutionSlug) => void;
}

type SectionElementOrNull = HTMLElement | null;
type VideoElementOrNull = HTMLVideoElement | null;
type DivElementOrNull = HTMLDivElement | null;

export function HeroScrollStage({
  videoSrc = HERO_SCROLL_VIDEO_SRC,
  posterSrc = HERO_SCROLL_POSTER_SRC,
  onSelectSolution,
}: HeroScrollStageProps) {
  const { t } = useLocale();
  const trackRef = useRef<SectionElementOrNull>(null);
  const videoRef = useRef<VideoElementOrNull>(null);
  const progressBarRef = useRef<DivElementOrNull>(null);
  const copyWrapRef = useRef<DivElementOrNull>(null);
  const railScrollRef = useRef<DivElementOrNull>(null);
  const controllerRef = useRef<DemandRafController | null>(null);

  const [videoPreload] = useState<'auto' | 'metadata'>(() => getHeroVideoPreload());
  const [resolvedVideoSrc, setResolvedVideoSrc] = useState<string>(videoSrc);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    setResolvedVideoSrc(videoSrc);
    if (videoPreload !== 'auto') return;
    if (typeof window === 'undefined' || /jsdom/i.test(navigator.userAgent)) return;
    if (typeof fetch !== 'function' || typeof URL.createObjectURL !== 'function') return;

    const abortController = new AbortController();
    let objectUrl: string | null = null;

    fetch(videoSrc, { signal: abortController.signal })
      .then((res) => (res.ok ? res.blob() : Promise.reject(new Error('Video fetch failed'))))
      .then((blob) => {
        if (abortController.signal.aborted) return;
        objectUrl = URL.createObjectURL(blob);
        setResolvedVideoSrc(objectUrl);
      })
      .catch(() => {
        // Keep streaming directly from videoSrc on network/abort errors
      });

    return () => {
      abortController.abort();
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [videoSrc, videoPreload]);
  const [activeStage, setActiveStage] = useState<HeroStageKey>('overview');

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    if (videoReady) {
      controllerRef.current?.flush();
    }
  }, [videoReady]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const controller = createDemandRafController({
      smoothSpeed: 9.5,
      onFrame: (smoothed) => {
        const video = videoRef.current;
        let effectiveProgress = smoothed;
        let videoPending = false;

        if (video && video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
          if (video.seeking) {
            const currentRatio = clampProgress(video.currentTime / Math.max(0.05, video.duration - 0.03));
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${currentRatio.toFixed(4)})`;
            }
            const nextStage = resolveHeroStage(currentRatio);
            setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
            return true;
          }
          const syncedTime = syncVideoCurrentTime(video, smoothed);
          const targetTime = computeTargetVideoTime(smoothed, video.duration);
          videoPending = Math.abs(syncedTime - targetTime) > 0.02;
          effectiveProgress = clampProgress(syncedTime / Math.max(0.05, video.duration - 0.03));
        }

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${effectiveProgress.toFixed(4)})`;
        }

        const nextStage = resolveHeroStage(effectiveProgress);
        setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
        return videoPending;
      },
    });

    controllerRef.current = controller;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        controller.setTarget(self.progress);
      },
    });

    return () => {
      controller.destroy();
      controllerRef.current = null;
      trigger.kill();
    };
  }, []);

  useEffect(() => {
    const el = copyWrapRef.current;
    if (!el || isReducedMotionPreferred()) return;
    gsap.fromTo(
      el,
      { opacity: 0.5, y: 8 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', overwrite: 'auto' }
    );
  }, [activeStage]);

  useEffect(() => {
    const rail = railScrollRef.current;
    if (!rail || activeStage === 'overview') return;
    const activeBtn = rail.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!activeBtn) return;
    const targetLeft = activeBtn.offsetLeft - rail.clientWidth / 2 + activeBtn.clientWidth / 2;
    if (typeof rail.scrollTo === 'function') {
      rail.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: isReducedMotionPreferred() ? 'auto' : 'smooth',
      });
    }
  }, [activeStage]);

  const jumpToStage = (targetStage: HeroStageKey) => {
    const track = trackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(1, track.offsetHeight - window.innerHeight);
    const ratio = getStageAnchorProgress(targetStage);

    window.scrollTo({
      top: trackTop + scrollableDistance * ratio,
      behavior: isReducedMotionPreferred() ? 'auto' : 'smooth',
    });
  };

  const activeSolution =
    activeStage === 'overview' ? null : t.hero.solutions[activeStage];

  const headlineText = activeSolution ? activeSolution.title : t.hero.headline;
  const subheadlineText = activeSolution ? activeSolution.summary : t.hero.subheadline;

  const videoClass = videoReady
    ? 'pointer-events-none absolute inset-0 h-full w-full object-cover opacity-100 brightness-105 contrast-105 transition-opacity duration-700 will-change-contents'
    : 'pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700';

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative h-[340vh] bg-[#030D22] sm:h-[440vh] lg:h-[560vh]"
      data-scroll-video-track="true"
      data-active-stage={activeStage}
    >
      <div className="ctwt-hero-backdrop sticky top-0 flex h-screen h-[100svh] w-full items-center overflow-hidden">
        <video
          ref={videoRef}
          src={resolvedVideoSrc}
          poster={posterSrc}
          muted
          playsInline
          preload={videoPreload}
          aria-label={t.hero.videoAriaLabel}
          onLoadedMetadata={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          data-video-ready={videoReady ? 'true' : 'false'}
          className={videoClass}
        />

        {!videoReady && (
          <div
            aria-hidden="true"
            data-hero-video-skeleton="true"
            className="ctwt-skeleton-dark pointer-events-none absolute inset-0 opacity-65"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030D22]/90 via-[#030D22]/45 to-[#030D22]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#030D22]/85 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 sm:pb-20 lg:px-8 lg:pb-16">
          <div ref={copyWrapRef} className="max-w-xl will-change-transform">
            <h1 className="font-display text-[2rem] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
              {headlineText}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg">
              {subheadlineText}
            </p>

            {activeSolution && (
              <div className="mt-6 flex flex-wrap items-center gap-y-2 border-l-2 border-[#18D2D9] pl-4 font-mono text-xs text-slate-200">
                {activeSolution.specs.map((spec, idx) => (
                  <span
                    key={spec}
                    className={idx > 0 ? 'ml-3 border-l border-white/25 pl-3' : ''}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-col items-stretch gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              {activeSolution ? (
                <a
                  href={getSolutionRouteHref(activeSolution.key)}
                  onClick={(e) => {
                    if (onSelectSolution) {
                      e.preventDefault();
                      onSelectSolution(activeSolution.key);
                    }
                  }}
                  className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-sm bg-white px-5 py-3 text-sm font-semibold text-[#030D22] hover:bg-slate-100 sm:px-6 sm:py-3.5"
                >
                  <span>{activeSolution.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 text-[#0A2B6E]" />
                </a>
              ) : (
                <a
                  href="#solutions"
                  className="ctwt-pressable inline-flex items-center gap-2.5 rounded-sm bg-white px-6 py-3.5 text-sm font-semibold text-[#030D22] hover:bg-slate-100"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 text-[#0A2B6E]" />
                </a>
              )}
              <a
                href="#specialized-systems"
                className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-white/35 bg-[#030D22]/55 px-5 py-3 text-sm font-medium text-white hover:border-white hover:bg-[#030D22]/80 sm:px-6 sm:py-3.5"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 text-slate-300" />
              </a>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/15 bg-[#030D22]/85 backdrop-blur-xs">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-2 sm:px-5 lg:px-8">
            <div ref={railScrollRef} className="ctwt-no-scrollbar flex w-full flex-nowrap items-center overflow-x-auto lg:w-auto lg:flex-wrap lg:overflow-visible">
              {t.nav.solutionItems.map((item) => {
                const isCurrent = activeStage === item.key;
                const tabClass = isCurrent
                  ? 'ctwt-pressable cursor-pointer border-t-2 border-[#18D2D9] min-h-[44px] shrink-0 whitespace-nowrap px-3.5 py-3 font-mono text-[11px] sm:py-3.5 font-semibold tracking-[0.04em] text-white'
                  : 'ctwt-pressable cursor-pointer border-t-2 border-transparent min-h-[44px] shrink-0 whitespace-nowrap px-3.5 py-3 font-mono text-[11px] sm:py-3.5 font-medium tracking-[0.04em] text-slate-400 hover:text-white';
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => jumpToStage(item.key)}
                    aria-pressed={isCurrent}
                    className={tabClass}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <p className="hidden font-mono text-[11px] tracking-wide text-slate-400 md:block">
              {t.hero.scrollHint}
            </p>
          </div>

          <div className="relative h-[2px] w-full bg-white/10">
            {VIDEO_STAGE_CUES.slice(1).map((cue) => (
              <span
                key={cue.stage}
                aria-hidden="true"
                style={{ left: `${(cue.startProgress * 100).toFixed(2)}%` }}
                className="pointer-events-none absolute top-0 h-full w-px bg-white/30"
              />
            ))}
            <div ref={progressBarRef} aria-hidden="true" className="h-full w-full origin-left scale-x-0 bg-[#18D2D9]" />
          </div>
        </div>
      </div>
    </section>
  );
}
