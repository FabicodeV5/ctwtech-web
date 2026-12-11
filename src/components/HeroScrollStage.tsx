import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import {
  HERO_SCROLL_POSTER_SRC,
  HERO_SCROLL_VIDEO_SRC,
  clampProgress,
  syncVideoCurrentTime,
} from '../motion/scrollVideoController';

gsap.registerPlugin(ScrollTrigger);

interface HeroScrollStageProps {
  videoSrc?: string;
  posterSrc?: string;
}

type SectionElementOrNull = HTMLElement | null;
type VideoElementOrNull = HTMLVideoElement | null;
type DivElementOrNull = HTMLDivElement | null;

export function HeroScrollStage({
  videoSrc = HERO_SCROLL_VIDEO_SRC,
  posterSrc = HERO_SCROLL_POSTER_SRC,
}: HeroScrollStageProps) {
  const { t } = useLocale();
  const trackRef = useRef<SectionElementOrNull>(null);
  const videoRef = useRef<VideoElementOrNull>(null);
  const progressBarRef = useRef<DivElementOrNull>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const video = videoRef.current;
    if (!track) return;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.45,
      onUpdate: (self) => {
        const progress = clampProgress(self.progress);
        if (video) {
          syncVideoCurrentTime(video, progress);
        }
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { scaleX: progress });
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const videoClass = videoReady
    ? 'pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity duration-700'
    : 'pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700';

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative h-[220vh] bg-[#030D22]"
      data-scroll-video-track="true"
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
          className="ctwt-dotted-grid pointer-events-none absolute inset-0 opacity-35"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 800"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        >
          <path
            d="M110 560 C 420 260, 880 190, 1340 310"
            stroke="#18D2D9"
            strokeOpacity="0.4"
            strokeWidth="1.25"
          />
          <path
            d="M220 690 C 590 430, 960 360, 1390 490"
            stroke="#FFFFFF"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
          <circle cx="965" cy="242" r="4" fill="#18D2D9" />
          <circle cx="618" cy="364" r="3" fill="#FFFFFF" />
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#030D22]/92 via-[#071A42]/68 to-[#0A2B6E]/30"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h1 className="font-display max-w-3xl text-4xl leading-[1.08] font-bold text-white sm:text-5xl lg:text-6xl">
              {t.hero.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
              {t.hero.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#solutions"
                className="ctwt-pressable inline-flex items-center gap-2.5 rounded-full bg-[#18D2D9] px-6 py-3.5 text-sm font-semibold text-[#030D22] shadow-lg shadow-[#18D2D9]/20 hover:bg-[#22e2e9]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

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

          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#071A42]/55 p-6 shadow-2xl shadow-black/45 backdrop-blur-md">
              <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[#18D2D9]/30 bg-gradient-to-br from-[#030D22] via-[#0A2B6E] to-[#1D4ED8]/60 p-6">
                <div className="flex h-full flex-col justify-between">
                  <div className="h-2.5 w-16 rounded-full bg-[#18D2D9]/70" />
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-16 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm" />
                    <div className="h-16 rounded-xl border border-[#18D2D9]/40 bg-[#18D2D9]/10 backdrop-blur-sm" />
                    <div className="h-16 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm" />
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs font-medium tracking-wide text-slate-300">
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
