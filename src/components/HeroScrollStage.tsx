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

interface FramesBundle {
  buffer: ArrayBuffer;
  mimeType: string;
  frameCount: number;
  width: number;
  height: number;
  offsets: Uint32Array;
  lengths: Uint32Array;
}

const FRAMES_BUNDLE_URL = withBaseUrl('/media/hero-frames.bin');
const BUNDLE_MAGIC = 0x43545746;
const MAX_DECODED_FRAMES = 14;
const MAX_CONCURRENT_DECODES = 2;

let framesBundleCache: FramesBundle | null = null;
let framesBundlePromise: Promise<FramesBundle> | null = null;

function parseFramesBundle(buffer: ArrayBuffer): FramesBundle {
  if (buffer.byteLength < 20) {
    throw new Error('Invalid hero frames bundle header');
  }
  const view = new DataView(buffer);
  const magic = view.getUint32(0, true);
  if (magic !== BUNDLE_MAGIC) {
    throw new Error('Unexpected hero frames bundle magic');
  }
  const formatCode = view.getUint32(4, true);
  const frameCount = view.getUint32(8, true);
  const width = view.getUint32(12, true);
  const height = view.getUint32(16, true);
  const mimeType = formatCode === 2 ? 'image/jpeg' : 'image/webp';

  const offsets = new Uint32Array(frameCount);
  const lengths = new Uint32Array(frameCount);
  let cursor = 20;
  for (let i = 0; i < frameCount; i += 1) {
    offsets[i] = view.getUint32(cursor, true);
    lengths[i] = view.getUint32(cursor + 4, true);
    cursor += 8;
  }

  return { buffer, mimeType, frameCount, width, height, offsets, lengths };
}

function loadFramesBundle(): Promise<FramesBundle> {
  if (framesBundleCache) return Promise.resolve(framesBundleCache);
  if (framesBundlePromise) return framesBundlePromise;

  framesBundlePromise = fetch(FRAMES_BUNDLE_URL)
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load hero frames bundle');
      return res.arrayBuffer();
    })
    .then((buffer) => {
      const parsed = parseFramesBundle(buffer);
      framesBundleCache = parsed;
      return parsed;
    })
    .catch((err) => {
      framesBundlePromise = null;
      throw err;
    });

  return framesBundlePromise;
}

function shouldUseDesktopFrameCanvas(videoSrc: string): boolean {
  if (typeof window === 'undefined' || /jsdom/i.test(navigator.userAgent)) return false;
  if (videoSrc !== HERO_SCROLL_VIDEO_SRC) return false;
  if (typeof fetch !== 'function' || typeof createImageBitmap !== 'function') return false;
  if (typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 767px)').matches) {
    return false;
  }
  return true;
}

function drawBitmapToCanvas(canvas: HTMLCanvasElement, bitmap: ImageBitmap): boolean {
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let targetW = Math.round(rect.width * dpr);
  let targetH = Math.round(rect.height * dpr);
  const maxDimScale = Math.min(1, 1920 / Math.max(1, targetW), 1080 / Math.max(1, targetH));
  targetW = Math.max(1, Math.round(targetW * maxDimScale));
  targetH = Math.max(1, Math.round(targetH * maxDimScale));

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return false;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const isCover = window.innerWidth >= 1024;
  const scale = isCover
    ? Math.max(targetW / bitmap.width, targetH / bitmap.height)
    : Math.min(targetW / bitmap.width, targetH / bitmap.height);
  const dw = bitmap.width * scale;
  const dh = bitmap.height * scale;
  const dx = (targetW - dw) / 2;
  const dy = (targetH - dh) / 2;

  if (!isCover) {
    ctx.fillStyle = '#030D22';
    ctx.fillRect(0, 0, targetW, targetH);
  }
  ctx.drawImage(bitmap, 0, 0, bitmap.width, bitmap.height, dx, dy, dw, dh);
  return true;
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
  const bundleRef = useRef<FramesBundle | null>(framesBundleCache);
  const decodedCacheRef = useRef(new Map() as Map<number, ImageBitmap>);
  const inFlightSetRef = useRef(new Set() as Set<number>);
  const desiredFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const mountedRef = useRef<boolean>(true);
  const progressBarRef = useRef<DivElementOrNull>(null);
  const copyWrapRef = useRef<DivElementOrNull>(null);
  const railScrollRef = useRef<DivElementOrNull>(null);
  const controllerRef = useRef<DemandRafController | null>(null);

  const [videoPreload] = useState<'auto' | 'metadata'>(() => getHeroVideoPreload());
  const [useFrameCanvas, setUseFrameCanvas] = useState<boolean>(() =>
    shouldUseDesktopFrameCanvas(videoSrc)
  );
  const [canvasReady, setCanvasReady] = useState<boolean>(false);
  const [videoReady, setVideoReady] = useState(false);
  const [activeStage, setActiveStage] = useState<HeroStageKey>('overview');

  const pumpDecodeQueueRef = useRef<() => void>(() => {});

  // Bounded LRU decode queue: max 14 bitmaps (~50 MB VRAM) and max 2 concurrent decodes
  useEffect(() => {
    mountedRef.current = true;
    const cache = decodedCacheRef.current;
    const inFlight = inFlightSetRef.current;

    const evictOldBitmaps = () => {
      while (cache.size > MAX_DECODED_FRAMES) {
        let evictedKey: number | null = null;
        for (const key of cache.keys()) {
          if (key !== desiredFrameRef.current && key !== lastDrawnFrameRef.current) {
            evictedKey = key;
            break;
          }
        }
        if (evictedKey === null) break;
        const oldBitmap = cache.get(evictedKey);
        cache.delete(evictedKey);
        oldBitmap?.close();
      }
    };

    const startDecode = (frameIndex: number) => {
      const bundle = bundleRef.current;
      if (!bundle || !mountedRef.current) return;
      if (frameIndex < 0 || frameIndex >= bundle.frameCount) return;
      if (cache.has(frameIndex) || inFlight.has(frameIndex)) return;

      inFlight.add(frameIndex);
      const offset = bundle.offsets[frameIndex];
      const length = bundle.lengths[frameIndex];
      const blob = new Blob([bundle.buffer.slice(offset, offset + length)], {
        type: bundle.mimeType,
      });

      createImageBitmap(blob)
        .then((bitmap) => {
          inFlight.delete(frameIndex);
          if (!mountedRef.current) {
            bitmap.close();
            return;
          }
          if (cache.has(frameIndex)) {
            bitmap.close();
          } else {
            cache.set(frameIndex, bitmap);
            evictOldBitmaps();
          }
          setCanvasReady(true);
          controllerRef.current?.flush();
          pumpDecodeQueueRef.current();
        })
        .catch(() => {
          inFlight.delete(frameIndex);
          if (mountedRef.current) {
            pumpDecodeQueueRef.current();
          }
        });
    };

    pumpDecodeQueueRef.current = () => {
      const bundle = bundleRef.current;
      if (!bundle || !mountedRef.current) return;
      if (inFlight.size >= MAX_CONCURRENT_DECODES) return;

      const target = desiredFrameRef.current;
      const candidates = [target, target + 1, target - 1, target + 2, target - 2];
      for (const idx of candidates) {
        if (inFlight.size >= MAX_CONCURRENT_DECODES) break;
        if (idx >= 0 && idx < bundle.frameCount && !cache.has(idx) && !inFlight.has(idx)) {
          startDecode(idx);
        }
      }
    };

    if (!useFrameCanvas) {
      return () => {
        mountedRef.current = false;
      };
    }

    loadFramesBundle()
      .then((bundle) => {
        if (!mountedRef.current) return;
        bundleRef.current = bundle;
        pumpDecodeQueueRef.current();
      })
      .catch(() => {
        if (mountedRef.current) {
          setUseFrameCanvas(false);
        }
      });

    const onResize = () => {
      lastDrawnFrameRef.current = -1;
      controllerRef.current?.flush();
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      mountedRef.current = false;
      window.removeEventListener('resize', onResize);
      for (const bitmap of cache.values()) {
        bitmap.close();
      }
      cache.clear();
      inFlight.clear();
      lastDrawnFrameRef.current = -1;
    };
  }, [useFrameCanvas]);

  useEffect(() => {
    if (useFrameCanvas) return;
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    if (video.readyState >= 2) {
      setVideoReady(true);
      controllerRef.current?.flush();
    } else if (videoReady) {
      controllerRef.current?.flush();
    }
  }, [videoReady, useFrameCanvas]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    lastDrawnFrameRef.current = -1;

    const controller = createDemandRafController({
      smoothSpeed: useFrameCanvas ? 10 : 8.5,
      onFrame: (smoothed) => {
        let effectiveProgress = smoothed;
        let pending = false;

        if (useFrameCanvas) {
          const bundle = bundleRef.current;
          const canvas = canvasRef.current;
          if (bundle && canvas) {
            const frameIdx = Math.min(
              bundle.frameCount - 1,
              Math.max(0, Math.round(clampProgress(smoothed) * (bundle.frameCount - 1)))
            );
            desiredFrameRef.current = frameIdx;

            const cache = decodedCacheRef.current;
            const exact = cache.get(frameIdx);
            if (exact) {
              // Refresh LRU recency
              cache.delete(frameIdx);
              cache.set(frameIdx, exact);
              if (lastDrawnFrameRef.current !== frameIdx) {
                if (drawBitmapToCanvas(canvas, exact)) {
                  lastDrawnFrameRef.current = frameIdx;
                }
              }
            } else {
              // Paint nearest cached frame if canvas is still empty, then decode target off-thread
              if (lastDrawnFrameRef.current === -1 && cache.size > 0) {
                let bestKey = -1;
                let bestDist = Infinity;
                for (const key of cache.keys()) {
                  const dist = Math.abs(key - frameIdx);
                  if (dist < bestDist) {
                    bestDist = dist;
                    bestKey = key;
                  }
                }
                const nearest = bestKey !== -1 ? cache.get(bestKey) : undefined;
                if (nearest && drawBitmapToCanvas(canvas, nearest)) {
                  lastDrawnFrameRef.current = bestKey;
                }
              }
              pumpDecodeQueueRef.current();
            }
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
  }, [useFrameCanvas]);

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
  const mediaReady = useFrameCanvas ? canvasReady : videoReady;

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

          {useFrameCanvas ? (
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={t.hero.videoAriaLabel}
              data-hero-frame-canvas="true"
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
