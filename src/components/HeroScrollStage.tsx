import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getSolutionRouteHref, type SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { getHeroVideoPreload } from '../motion/mediaPreload';
import { createDemandRafController, isReducedMotionPreferred, type DemandRafController } from '../motion/heroRafLoop';
import { HERO_SCROLL_POSTER_SRC, HERO_SCROLL_VIDEO_SRC, VIDEO_STAGE_CUES, clampProgress, computeTargetVideoTime, getStageAnchorProgress, resolveHeroStage, syncVideoCurrentTime, type HeroStageKey } from '../motion/scrollVideoController';
gsap.registerPlugin(ScrollTrigger);

interface HeroScrollStageProps {
  videoSrc?: string;
  posterSrc?: string;
  onSelectSolution?: (slug: SolutionSlug) => void;
}

type SectionElementOrNull = HTMLElement | null;
type VideoElementOrNull = HTMLVideoElement | null;
type DivElementOrNull = HTMLDivElement | null;

const videoBlobUrlCache = new Map<string, string>();
const videoBlobPromiseCache = new Map<string, Promise<string>>();

function preloadHeroVideoToMemory(src: string): Promise<string> {
  const cached = videoBlobUrlCache.get(src);
  if (cached) return Promise.resolve(cached);

  const inflight = videoBlobPromiseCache.get(src);
  if (inflight) return inflight;

  const promise = fetch(src)
    .then((res) => (res.ok ? res.blob() : Promise.reject(new Error('Video fetch failed'))))
    .then((blob) => {
      const objectUrl = URL.createObjectURL(blob);
      videoBlobUrlCache.set(src, objectUrl);
      return objectUrl;
    })
    .catch(() => {
      videoBlobPromiseCache.delete(src);
      return src;
    });

  videoBlobPromiseCache.set(src, promise);
  return promise;
}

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
  const [resolvedVideoSrc, setResolvedVideoSrc] = useState<string | undefined>(() => {
    const cached = videoBlobUrlCache.get(videoSrc);
    if (cached) return cached;
    if (
      getHeroVideoPreload() === 'auto' &&
      typeof window !== 'undefined' &&
      !/jsdom/i.test(navigator.userAgent) &&
      typeof fetch === 'function' &&
      typeof URL.createObjectURL === 'function'
    ) {
      return undefined;
    }
    return videoSrc;
  });
  const [videoReady, setVideoReady] = useState(false);
  const [activeStage, setActiveStage] = useState<HeroStageKey>('overview');

  useEffect(() => {
    if (
      videoPreload !== 'auto' ||
      typeof window === 'undefined' ||
      /jsdom/i.test(navigator.userAgent) ||
      typeof fetch !== 'function' ||
      typeof URL.createObjectURL !== 'function'
    ) {
      setResolvedVideoSrc(videoSrc);
      return;
    }

    const cached = videoBlobUrlCache.get(videoSrc);
    if (cached) {
      setResolvedVideoSrc(cached);
      return;
    }

    let cancelled = false;
    preloadHeroVideoToMemory(videoSrc).then((url) => {
      if (!cancelled) setResolvedVideoSrc(url);
    });

    return () => {
      cancelled = true;
    };
  }, [videoSrc, videoPreload]);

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
      smoothSpeed: 7.5,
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
      onRefresh: (self) => {
        controller.setTarget(self.progress);
      },
    });
    controller.setTarget(trigger.progress);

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
    ? 'pointer-events-none absolute inset-0 h-full w-full object-contain opacity-100 transition-opacity duration-700 transform-gpu lg:object-cover'
    : 'pointer-events-none absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-700 lg:object-cover';

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative h-[340vh] bg-[#030D22] sm:h-[440vh] lg:h-[560vh]"
      data-scroll-video-track="true"
      data-active-stage={activeStage}
    >
      <div className="ctwt-hero-backdrop sticky top-16 flex h-[calc(100vh-4rem)] h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden lg:block">
        <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-[#030D22] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:w-full">
          <img
            src={posterSrc}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 h-full w-full object-contain lg:object-cover"
          />

          <video
            ref={videoRef}
            src={resolvedVideoSrc}
            poster={posterSrc}
            muted
            playsInline
            preload={videoPreload}
            aria-label={t.hero.videoAriaLabel}
            onLoadedMetadata={(e) => {
              e.currentTarget.pause();
              setVideoReady(true);
              controllerRef.current?.flush();
            }}
            onLoadedData={(e) => {
              e.currentTarget.pause();
              setVideoReady(true);
              controllerRef.current?.flush();
            }}
            onSeeked={() => {
              controllerRef.current?.flush();
            }}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoReady(false)}
            data-video-ready={videoReady ? 'true' : 'false'}
            className={videoClass}
          />

          {!videoReady && (
            <div
              aria-hidden="true"
              data-hero-video-skeleton="true"
              className="ctwt-skeleton-dark pointer-events-none absolute inset-0 opacity-20"
            />
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#030D22]/90 lg:via-[#030D22]/45 lg:to-[#030D22]/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-36 lg:bg-gradient-to-t lg:from-[#030D22]/85 lg:to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-3 sm:px-6 sm:py-5 lg:h-full lg:px-8 lg:pb-16">
          <div ref={copyWrapRef} className="max-w-xl will-change-transform">
            <h1 className="font-display text-2xl leading-[1.12] font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[3.5rem] lg:leading-[1.06]">
              {headlineText}
            </h1>
            <p className="mt-2.5 max-w-lg text-xs leading-relaxed text-slate-200 sm:mt-4 sm:text-base lg:mt-5 lg:text-lg">
              {subheadlineText}
            </p>

            {activeSolution && (
              <div className="mt-3.5 flex flex-wrap items-center gap-y-1.5 border-l-2 border-[#18D2D9] pl-3 font-mono text-[11px] text-slate-200 sm:mt-5 sm:pl-4 sm:text-xs">
                {activeSolution.specs.map((spec, idx) => (
                  <span
                    key={spec}
                    className={idx > 0 ? 'ml-2.5 border-l border-white/25 pl-2.5 sm:ml-3 sm:pl-3' : ''}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-col items-stretch gap-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:mt-8">
              {activeSolution ? (
                <a
                  href={getSolutionRouteHref(activeSolution.key)}
                  onClick={(e) => {
                    if (onSelectSolution) {
                      e.preventDefault();
                      onSelectSolution(activeSolution.key);
                    }
                  }}
                  className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-sm bg-white px-5 py-2.5 text-sm font-semibold text-[#030D22] hover:bg-slate-100 sm:px-6 sm:py-3.5"
                >
                  <span>{activeSolution.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 text-[#0A2B6E]" />
                </a>
              ) : (
                <a
                  href="#solutions"
                  className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-sm bg-white px-5 py-2.5 text-sm font-semibold text-[#030D22] hover:bg-slate-100 sm:px-6 sm:py-3.5"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 text-[#0A2B6E]" />
                </a>
              )}
              <a
                href="#specialized-systems"
                className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-white/35 bg-[#030D22]/55 px-5 py-2.5 text-sm font-medium text-white hover:border-white hover:bg-[#030D22]/80 sm:px-6 sm:py-3.5"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 text-slate-300" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 shrink-0 border-t border-white/15 bg-[#030D22]/90 backdrop-blur-xs lg:absolute lg:inset-x-0 lg:bottom-0">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-2 sm:px-5 lg:px-8">
            <div ref={railScrollRef} className="ctwt-no-scrollbar flex w-full flex-nowrap items-center overflow-x-auto lg:w-auto lg:flex-wrap lg:overflow-visible">
              {t.nav.solutionItems.map((item) => {
                const isCurrent = activeStage === item.key;
                const tabClass = isCurrent
                  ? 'ctwt-pressable min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap border-t-2 border-[#18D2D9] px-3.5 py-3 font-mono text-[11px] font-semibold tracking-[0.04em] text-white sm:py-3.5'
                  : 'ctwt-pressable min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap border-t-2 border-transparent px-3.5 py-3 font-mono text-[11px] font-medium tracking-[0.04em] text-slate-400 hover:text-white sm:py-3.5';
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
