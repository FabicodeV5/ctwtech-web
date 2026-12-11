import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getSolutionRouteHref, type SolutionSlug } from '../data/solutionCatalog';
import { useLocale } from '../i18n/LocaleContext';
import {
  HERO_SCROLL_POSTER_SRC,
  HERO_SCROLL_VIDEO_SRC,
  VIDEO_STAGE_CUES,
  clampProgress,
  dampProgress,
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

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);

  const [videoReady, setVideoReady] = useState(false);
  const [activeStage, setActiveStage] = useState<HeroStageKey>('overview');

  // Prime video decoder so first wheel tick has zero decode stall
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
  }, [videoReady]);

  // High-frequency inertial rAF loop tying scroll -> damped video frame -> exact stage cue
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        targetProgressRef.current = clampProgress(self.progress);
      },
    });

    let rafId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      const smoothed = dampProgress(
        smoothProgressRef.current,
        targetProgressRef.current,
        dt,
        9.5
      );
      smoothProgressRef.current = smoothed;

      const video = videoRef.current;
      let effectiveProgress = smoothed;

      if (video && video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
        const syncedTime = syncVideoCurrentTime(video, smoothed);
        // Derive UI stage from the actual displayed video frame time so text & video never drift apart
        effectiveProgress = clampProgress(syncedTime / Math.max(0.05, video.duration - 0.03));
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${effectiveProgress.toFixed(4)})`;
      }

      const nextStage = resolveHeroStage(effectiveProgress);
      setActiveStage((prev) => (prev === nextStage ? prev : nextStage));

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      trigger.kill();
    };
  }, []);

  // Gentle micro-transition when the active solution card switches
  useEffect(() => {
    const el = copyWrapRef.current;
    if (!el) return;
    gsap.fromTo(
      el,
      { opacity: 0.45, y: 10 },
      { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out', overwrite: 'auto' }
    );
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
      behavior: 'smooth',
    });
  };

  const activeSolution =
    activeStage === 'overview' ? null : t.hero.solutions[activeStage];

  const headlineText = activeSolution ? activeSolution.title : t.hero.headline;
  const subheadlineText = activeSolution ? activeSolution.summary : t.hero.subheadline;

  const videoClass = videoReady
    ? 'pointer-events-none absolute inset-0 h-full w-full object-cover opacity-100 brightness-110 contrast-105 transition-opacity duration-700 will-change-contents'
    : 'pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700';

  const fallbackGridClass = videoReady
    ? 'ctwt-dotted-grid pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700'
    : 'ctwt-dotted-grid pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-700';

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative h-[560vh] bg-[#030D22]"
      data-scroll-video-track="true"
      data-active-stage={activeStage}
    >
      <div className="ctwt-hero-backdrop sticky top-0 flex h-screen w-full items-center overflow-hidden">
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          muted
          playsInline
          preload="auto"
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
        <div aria-hidden="true" className={fallbackGridClass} />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030D22]/80 via-[#030D22]/30 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030D22]/65 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div ref={copyWrapRef} className="max-w-xl will-change-transform">
            <h1 className="font-display text-4xl leading-[1.08] font-bold text-white drop-shadow-[0_4px_24px_rgba(3,13,34,0.85)] sm:text-5xl lg:text-[3.5rem]">
              {headlineText}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 drop-shadow-[0_2px_12px_rgba(3,13,34,0.9)] sm:text-lg">
              {subheadlineText}
            </p>

            {activeSolution && (
              <div className="mt-5 flex flex-wrap gap-2">
                {activeSolution.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-full border border-[#18D2D9]/40 bg-[#030D22]/55 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {activeSolution ? (
                <a
                  href={getSolutionRouteHref(activeSolution.key)}
                  onClick={(e) => {
                    if (onSelectSolution) {
                      e.preventDefault();
                      onSelectSolution(activeSolution.key);
                    }
                  }}
                  className="ctwt-pressable inline-flex items-center gap-2.5 rounded-full bg-[#18D2D9] px-6 py-3.5 text-sm font-semibold text-[#030D22] shadow-lg shadow-[#18D2D9]/25 hover:bg-[#22e2e9]"
                >
                  <span>{activeSolution.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              ) : (
                <a
                  href="#solutions"
                  className="ctwt-pressable inline-flex items-center gap-2.5 rounded-full bg-[#18D2D9] px-6 py-3.5 text-sm font-semibold text-[#030D22] shadow-lg shadow-[#18D2D9]/25 hover:bg-[#22e2e9]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}

              <a
                href="#specialized-systems"
                className="ctwt-pressable inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#030D22]/40 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md hover:border-[#18D2D9]/70 hover:bg-[#030D22]/60"
              >
                <span className="underline decoration-[#18D2D9]/70 underline-offset-4">
                  {t.hero.secondaryCta}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#18D2D9]" />
              </a>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-5 z-10 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {t.nav.solutionItems.map((item) => {
              const isCurrent = activeStage === item.key;
              const chipClass = isCurrent
                ? 'ctwt-pressable cursor-pointer rounded-full border border-[#18D2D9] bg-[#18D2D9] px-3.5 py-1.5 text-xs font-semibold text-[#030D22] shadow-md shadow-[#18D2D9]/30'
                : 'ctwt-pressable cursor-pointer rounded-full border border-white/20 bg-[#030D22]/45 px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md hover:border-[#18D2D9]/60 hover:text-white';
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => jumpToStage(item.key)}
                  aria-pressed={isCurrent}
                  className={chipClass}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <p className="hidden text-xs font-medium tracking-wide text-white/75 drop-shadow sm:block">
            {t.hero.scrollHint}
          </p>
        </div>

        {/* Segmented cue ticks on bottom progress bar showing exact video cut points */}
        <div className="absolute right-0 bottom-0 left-0 h-[3px] bg-white/15">
          {VIDEO_STAGE_CUES.slice(1).map((cue) => (
            <span
              key={cue.stage}
              aria-hidden="true"
              style={{ left: `${(cue.startProgress * 100).toFixed(2)}%` }}
              className="pointer-events-none absolute top-0 h-full w-[1.5px] bg-white/35"
            />
          ))}
          <div
            ref={progressBarRef}
            aria-hidden="true"
            className="h-full w-full origin-left scale-x-0 bg-[#18D2D9]"
          />
        </div>
      </div>
    </section>
  );
}
