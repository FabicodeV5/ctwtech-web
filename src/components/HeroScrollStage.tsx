import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  DoorOpen,
  Network,
  Satellite,
  ShieldCheck,
  Wind,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import {
  HERO_SCROLL_POSTER_SRC,
  HERO_SCROLL_VIDEO_SRC,
  clampProgress,
  resolveHeroStage,
  syncVideoCurrentTime,
  type HeroStageKey,
  type SolutionStageKey,
} from '../motion/scrollVideoController';

gsap.registerPlugin(ScrollTrigger);

interface HeroScrollStageProps {
  videoSrc?: string;
  posterSrc?: string;
}

const SOLUTION_ORDER: SolutionStageKey[] = [
  'starlink',
  'cctv',
  'networking',
  'air-conditioning',
  'automatic-doors',
  'access-control',
];

type SectionElementOrNull = HTMLElement | null;
type VideoElementOrNull = HTMLVideoElement | null;
type DivElementOrNull = HTMLDivElement | null;

function SolutionIcon({ stage }: { stage: SolutionStageKey }) {
  const iconClass = 'h-5 w-5 text-[#18D2D9]';
  switch (stage) {
    case 'starlink':
      return <Satellite className={iconClass} />;
    case 'cctv':
      return <Camera className={iconClass} />;
    case 'networking':
      return <Network className={iconClass} />;
    case 'air-conditioning':
      return <Wind className={iconClass} />;
    case 'automatic-doors':
      return <DoorOpen className={iconClass} />;
    case 'access-control':
      return <ShieldCheck className={iconClass} />;
  }
}

export function HeroScrollStage({
  videoSrc = HERO_SCROLL_VIDEO_SRC,
  posterSrc = HERO_SCROLL_POSTER_SRC,
}: HeroScrollStageProps) {
  const { t } = useLocale();
  const trackRef = useRef<SectionElementOrNull>(null);
  const videoRef = useRef<VideoElementOrNull>(null);
  const progressBarRef = useRef<DivElementOrNull>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [activeStage, setActiveStage] = useState<HeroStageKey>('overview');

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.4,
      onUpdate: (self) => {
        const progress = clampProgress(self.progress);
        const video = videoRef.current;
        if (video) {
          syncVideoCurrentTime(video, progress);
        }
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { scaleX: progress });
        }
        const nextStage = resolveHeroStage(progress);
        setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const jumpToStage = (targetStage: HeroStageKey) => {
    const track = trackRef.current;
    if (!track) return;
    const allStages: HeroStageKey[] = ['overview', ...SOLUTION_ORDER];
    const idx = allStages.indexOf(targetStage);
    if (idx < 0) return;

    const rect = track.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(1, track.offsetHeight - window.innerHeight);
    const ratio =
      targetStage === 'access-control'
        ? 1
        : (idx + 0.35) / allStages.length;

    window.scrollTo({
      top: trackTop + scrollableDistance * ratio,
      behavior: 'smooth',
    });
  };

  const activeSolution =
    activeStage === 'overview' ? null : t.hero.solutions[activeStage];

  const headlineText = activeSolution ? activeSolution.title : t.hero.headline;
  const subheadlineText = activeSolution ? activeSolution.summary : t.hero.subheadline;
  const featureCards = activeSolution ? activeSolution.specs : t.hero.overviewCards;

  const videoClass = videoReady
    ? 'pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85 transition-opacity duration-700'
    : 'pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700';

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative h-[440vh] bg-[#030D22]"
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
          onError={() => setVideoReady(false)}
          data-video-ready={videoReady ? 'true' : 'false'}
          className={videoClass}
        />

        <div
          aria-hidden="true"
          className="ctwt-dotted-grid pointer-events-none absolute inset-0 opacity-30"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030D22]/90 via-[#071A42]/68 to-[#030D22]/45"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h1 className="font-display max-w-3xl text-4xl leading-[1.08] font-bold text-white transition-all duration-300 sm:text-5xl lg:text-6xl">
              {headlineText}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200/90 transition-all duration-300 sm:text-lg">
              {subheadlineText}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              {activeSolution ? (
                <a
                  href={activeSolution.href}
                  className="ctwt-pressable inline-flex items-center gap-2.5 rounded-full bg-[#18D2D9] px-6 py-3.5 text-sm font-semibold text-[#030D22] shadow-lg shadow-[#18D2D9]/25 hover:bg-[#22e2e9]"
                >
                  <span>{activeSolution.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              ) : (
                <a
                  href="#starlink"
                  onClick={(e) => {
                    e.preventDefault();
                    jumpToStage('starlink');
                  }}
                  className="ctwt-pressable inline-flex items-center gap-2.5 rounded-full bg-[#18D2D9] px-6 py-3.5 text-sm font-semibold text-[#030D22] shadow-lg shadow-[#18D2D9]/25 hover:bg-[#22e2e9]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}

              <a
                href="#catalogue"
                className="ctwt-pressable inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm hover:border-[#18D2D9]/60 hover:bg-white/10"
              >
                <span className="underline decoration-[#18D2D9]/70 underline-offset-4">
                  {t.hero.secondaryCta}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#18D2D9]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#030D22]/65 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#18D2D9]/35 bg-[#0A2B6E]/60">
                    {activeSolution ? (
                      <SolutionIcon stage={activeSolution.key} />
                    ) : (
                      <span className="font-display text-xs font-bold tracking-wider text-[#18D2D9]">
                        CTW
                      </span>
                    )}
                  </div>
                  <div>
                    <h2 className="font-display text-base font-semibold text-white">
                      {activeSolution ? activeSolution.title : t.brandName}
                    </h2>
                    <p className="text-xs text-slate-300/80">{t.brandMotto}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {featureCards.map((spec) => (
                  <div
                    key={spec}
                    className="flex min-h-20 items-center rounded-2xl border border-[#18D2D9]/25 bg-gradient-to-br from-[#071A42]/85 to-[#0A2B6E]/45 p-3.5 text-xs leading-snug font-medium text-slate-100 shadow-inner"
                  >
                    {spec}
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {t.nav.solutionItems.map((item) => {
                  const isCurrent = activeStage === item.key;
                  const chipClass = isCurrent
                    ? 'ctwt-pressable cursor-pointer rounded-full border border-[#18D2D9] bg-[#18D2D9] px-3 py-1.5 text-xs font-semibold text-[#030D22] shadow-md shadow-[#18D2D9]/25'
                    : 'ctwt-pressable cursor-pointer rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#18D2D9]/50 hover:text-white';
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

              <p className="mt-4 text-xs font-medium tracking-wide text-slate-300/90">
                {t.hero.scrollHint}
              </p>
            </div>
          </div>
        </div>

        <div className="absolute right-0 bottom-0 left-0 h-[2px] bg-white/10">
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
