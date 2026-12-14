import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getSolutionRouteHref, type SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { getHeroVideoPreload } from '../motion/mediaPreload';
import { createDemandRafController, isReducedMotionPreferred, type DemandRafController } from '../motion/heroRafLoop';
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
import spriteManifest from '../motion/heroSpriteManifest.json';
import { withBaseUrl } from '../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

interface HeroScrollStageProps {
  videoSrc?: string;
  posterSrc?: string;
  onSelectSolution?: (slug: SolutionSlug) => void;
}

type SectionElementOrNull = HTMLElement | null;
type VideoElementOrNull = HTMLVideoElement | null;
type CanvasElementOrNull = HTMLCanvasElement | null;
type DivElementOrNull = HTMLDivElement | null;
type SpriteSource = ImageBitmap | HTMLImageElement;

interface LastDrawState {
  frameIndex: number;
  sheetIdx: number;
  width: number;
  height: number;
}

const SPRITE_SHEET_URLS = Array.from({ length: spriteManifest.sheetCount }, (_, idx) =>
  withBaseUrl(`/media/hero-frames/sheet-${String(idx).padStart(2, '0')}.${spriteManifest.ext}`)
);

const spriteSourceCache: (SpriteSource | null)[] = Array(spriteManifest.sheetCount).fill(null);
const spriteElementCache: (HTMLImageElement | null)[] = Array(spriteManifest.sheetCount).fill(null);
const spriteLoadedFlags: boolean[] = Array(spriteManifest.sheetCount).fill(false);

function shouldUseDesktopSpriteCanvas(videoSrc: string): boolean {
  if (typeof window === 'undefined' || /jsdom/i.test(navigator.userAgent)) return false;
  if (videoSrc !== HERO_SCROLL_VIDEO_SRC) return false;
  if (typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 767px)').matches) {
    return false;
  }
  return spriteManifest.sheetCount > 0;
}

function isSpriteSourceReady(source: SpriteSource | null): source is SpriteSource {
  if (!source) return false;
  if (typeof HTMLImageElement !== 'undefined' && source instanceof HTMLImageElement) {
    return source.complete && source.naturalWidth > 0;
  }
  return source.width > 0;
}

function drawSpriteFrame(
  canvas: HTMLCanvasElement,
  progress: number,
  lastDraw: LastDrawState | null
): LastDrawState | null {
  const { cols, rows, tileWidth, tileHeight, totalFrames } = spriteManifest;
  const perSheet = cols * rows;
  const clamped = clampProgress(progress);
  const frameIndex = Math.min(totalFrames - 1, Math.max(0, Math.round(clamped * (totalFrames - 1))));
  const idealSheetIdx = Math.floor(frameIndex / perSheet);
  let sheetIdx = idealSheetIdx;
  let localIdx = frameIndex % perSheet;

  if (!spriteLoadedFlags[sheetIdx]) {
    let nearest = -1;
    let bestDist = Infinity;
    for (let i = 0; i < spriteLoadedFlags.length; i += 1) {
      if (spriteLoadedFlags[i] && Math.abs(i - sheetIdx) < bestDist) {
        bestDist = Math.abs(i - sheetIdx);
        nearest = i;
      }
    }
    if (nearest === -1) return lastDraw;
    sheetIdx = nearest;
    localIdx = nearest < idealSheetIdx ? perSheet - 1 : 0;
  }

  const source = spriteSourceCache[sheetIdx];
  if (!isSpriteSourceReady(source)) return lastDraw;

  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return lastDraw;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(rect.width * dpr);
  const targetH = Math.round(rect.height * dpr);

  if (
    lastDraw &&
    lastDraw.frameIndex === frameIndex &&
    lastDraw.sheetIdx === sheetIdx &&
    lastDraw.width === targetW &&
    lastDraw.height === targetH
  ) {
    return lastDraw;
  }

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return lastDraw;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const col = localIdx % cols;
  const row = Math.floor(localIdx / cols);
  const sx = col * tileWidth;
  const sy = row * tileHeight;

  const isCover = window.innerWidth >= 1024;
  const scale = isCover
    ? Math.max(targetW / tileWidth, targetH / tileHeight)
    : Math.min(targetW / tileWidth, targetH / tileHeight);
  const dw = tileWidth * scale;
  const dh = tileHeight * scale;
  const dx = (targetW - dw) / 2;
  const dy = (targetH - dh) / 2;

  if (!isCover) {
    ctx.fillStyle = '#030D22';
    ctx.fillRect(0, 0, targetW, targetH);
  }
  ctx.drawImage(source, sx, sy, tileWidth, tileHeight, dx, dy, dw, dh);
  return { frameIndex, sheetIdx, width: targetW, height: targetH };
}

export function HeroScrollStage({
  videoSrc = HERO_SCROLL_VIDEO_SRC,
  posterSrc = HERO_SCROLL_POSTER_SRC,
  onSelectSolution,
}: HeroScrollStageProps) {
  const { t } = useLocale();
  const trackRef = useRef<SectionElementOrNull>(null);
  const videoRef = useRef<VideoElementOrNull>(null);
  const canvasRef = useRef<CanvasElementOrNull>(null);
  const lastDrawRef = useRef<LastDrawState | null>(null);
  const progressBarRef = useRef<DivElementOrNull>(null);
  const copyWrapRef = useRef<DivElementOrNull>(null);
  const railScrollRef = useRef<DivElementOrNull>(null);
  const controllerRef = useRef<DemandRafController | null>(null);

  const [videoPreload] = useState<'auto' | 'metadata'>(() => getHeroVideoPreload());
  const [useSpriteCanvas, setUseSpriteCanvas] = useState<boolean>(() =>
    shouldUseDesktopSpriteCanvas(videoSrc)
  );
  const [canvasReady, setCanvasReady] = useState<boolean>(
    () => shouldUseDesktopSpriteCanvas(videoSrc) && spriteLoadedFlags.some(Boolean)
  );
  const [videoReady, setVideoReady] = useState(false);
  const [activeStage, setActiveStage] = useState<HeroStageKey>('overview');

  // Preload desktop 720p WebP sheets & upgrade to GPU-resident ImageBitmaps for jitter-free 24fps scrubbing
  useEffect(() => {
    if (!useSpriteCanvas) return;

    let cancelled = false;
    let firstSheetFailed = false;

    const loadSheet = (idx: number) => {
      if (spriteLoadedFlags[idx]) {
        if (!cancelled) {
          setCanvasReady(true);
          controllerRef.current?.flush();
        }
        return;
      }

      let img = spriteElementCache[idx];
      if (!img) {
        img = new Image();
        img.decoding = 'async';
        img.src = SPRITE_SHEET_URLS[idx];
        spriteElementCache[idx] = img;
      }

      const handleLoad = () => {
        if (!img) return;
        spriteSourceCache[idx] = img;
        spriteLoadedFlags[idx] = true;
        if (!cancelled) {
          setCanvasReady(true);
          controllerRef.current?.flush();
        }
        if (typeof createImageBitmap === 'function') {
          createImageBitmap(img)
            .then((bitmap) => {
              spriteSourceCache[idx] = bitmap;
            })
            .catch(() => {
              // Keep HTMLImageElement fallback
            });
        }
      };

      const handleError = () => {
        if (idx === 0 && !firstSheetFailed && !cancelled) {
          firstSheetFailed = true;
          setUseSpriteCanvas(false);
        }
      };

      if (img.complete && img.naturalWidth > 0) {
        handleLoad();
      } else {
        img.addEventListener('load', handleLoad, { once: true });
        img.addEventListener('error', handleError, { once: true });
      }
    };

    loadSheet(0);
    for (let i = 1; i < SPRITE_SHEET_URLS.length; i += 1) {
      loadSheet(i);
    }

    const onResize = () => {
      lastDrawRef.current = null;
      controllerRef.current?.flush();
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
    };
  }, [useSpriteCanvas]);

  useEffect(() => {
    if (useSpriteCanvas) return;
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    if (video.readyState >= 2) {
      setVideoReady(true);
      controllerRef.current?.flush();
    } else if (videoReady) {
      controllerRef.current?.flush();
    }
  }, [videoReady, useSpriteCanvas]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    lastDrawRef.current = null;

    const controller = createDemandRafController({
      smoothSpeed: useSpriteCanvas ? 9.2 : 8.5,
      onFrame: (smoothed) => {
        let effectiveProgress = smoothed;
        let pending = false;

        if (useSpriteCanvas) {
          const canvas = canvasRef.current;
          if (canvas) {
            lastDrawRef.current = drawSpriteFrame(canvas, smoothed, lastDrawRef.current);
          }
        } else {
          const video = videoRef.current;
          if (video && video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
            if (video.seeking) {
              const currentRatio = clampProgress(video.currentTime / Math.max(0.05, video.duration - 0.1));
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${currentRatio.toFixed(4)})`;
              }
              const nextStage = resolveHeroStage(currentRatio);
              setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
              return true;
            }
            const safeProgress = Math.min(smoothed, 0.99);
            const syncedTime = syncVideoCurrentTime(video, safeProgress);
            const targetTime = computeTargetVideoTime(safeProgress, video.duration);
            pending = Math.abs(syncedTime - targetTime) > 0.02;
            effectiveProgress = clampProgress(syncedTime / Math.max(0.05, video.duration - 0.03));
          }
        }

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${effectiveProgress.toFixed(4)})`;
        }

        const nextStage = resolveHeroStage(effectiveProgress);
        setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
        return pending;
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
  }, [useSpriteCanvas]);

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
  const mediaReady = useSpriteCanvas ? canvasReady : videoReady;

  const videoClass = videoReady
    ? 'pointer-events-none absolute inset-0 h-full w-full object-contain opacity-100 transition-opacity duration-500 transform-gpu lg:object-cover'
    : 'pointer-events-none absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-500 lg:object-cover';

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

          {useSpriteCanvas ? (
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={t.hero.videoAriaLabel}
              data-hero-sprite-canvas="true"
              data-video-ready={canvasReady ? 'true' : 'false'}
              className={
                canvasReady
                  ? 'pointer-events-none absolute inset-0 h-full w-full opacity-100 transition-opacity duration-300 transform-gpu'
                  : 'pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300'
              }
            />
          ) : (
            <video
              ref={videoRef}
              src={videoSrc}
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
          )}

          {!mediaReady && (
            <div
              aria-hidden="true"
              data-hero-video-skeleton="true"
              className="ctwt-skeleton-dark pointer-events-none absolute inset-0 opacity-20"
            />
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#030D22]/70 lg:via-[#030D22]/18 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-24 lg:bg-gradient-to-t lg:from-[#030D22]/60 lg:to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-3 sm:px-6 sm:py-5 lg:h-full lg:px-8 lg:pb-16">
          <div ref={copyWrapRef} className="max-w-xl will-change-transform">
            <h1 className="font-display text-2xl leading-[1.12] font-bold tracking-[-0.03em] text-white drop-shadow-[0_2px_10px_rgba(3,13,34,0.45)] sm:text-4xl lg:text-[3.5rem] lg:leading-[1.06]">
              {headlineText}
            </h1>
            <p className="mt-2.5 max-w-lg text-xs leading-relaxed text-slate-100 drop-shadow-[0_1px_6px_rgba(3,13,34,0.5)] sm:mt-4 sm:text-base lg:mt-5 lg:text-lg">
              {subheadlineText}
            </p>

            {activeSolution && (
              <div className="mt-3.5 flex flex-wrap items-center gap-y-1.5 border-l-2 border-[#18D2D9] pl-3 font-mono text-[11px] text-slate-100 sm:mt-5 sm:pl-4 sm:text-xs">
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
