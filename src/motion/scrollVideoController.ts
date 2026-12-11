import { withBaseUrl } from '../utils/assetUrl';
import cueManifest from './videoCuePoints.json';

export const HERO_SCROLL_VIDEO_SRC = withBaseUrl('/media/hero-scroll.mp4');
export const HERO_SCROLL_POSTER_SRC = withBaseUrl('/media/hero-scroll-poster.webp');

export const HERO_STAGE_KEYS = [
  'overview',
  'starlink',
  'cctv',
  'networking',
  'air-conditioning',
  'automatic-doors',
  'access-control',
] as const;

export type HeroStageKey = (typeof HERO_STAGE_KEYS)[number];
export type SolutionStageKey = Exclude<HeroStageKey, 'overview'>;

export interface StageCueWindow {
  stage: HeroStageKey;
  startProgress: number;
  endProgress: number;
  startTime: number;
  endTime: number;
}

export const VIDEO_STAGE_CUES: readonly StageCueWindow[] =
  (cueManifest.cues as StageCueWindow[]) ?? [];

export function clampProgress(progress: number): number {
  if (!Number.isFinite(progress)) return 0;
  if (progress <= 0) return 0;
  if (progress >= 1) return 1;
  return progress;
}

export function dampProgress(
  current: number,
  target: number,
  deltaSeconds: number,
  smoothSpeed = 11
): number {
  const clampedTarget = clampProgress(target);
  const clampedCurrent = clampProgress(current);
  const diff = clampedTarget - clampedCurrent;
  if (Math.abs(diff) < 0.00025) {
    return clampedTarget;
  }
  const dt = Math.min(0.1, Math.max(0.001, deltaSeconds));
  const factor = 1 - Math.exp(-smoothSpeed * dt);
  return clampProgress(clampedCurrent + diff * factor);
}

export function resolveHeroStage(
  progress: number,
  cues: readonly StageCueWindow[] = VIDEO_STAGE_CUES
): HeroStageKey {
  const clamped = clampProgress(progress);
  if (clamped >= 0.995) {
    return 'access-control';
  }
  if (cues.length === HERO_STAGE_KEYS.length) {
    for (let i = cues.length - 1; i >= 0; i -= 1) {
      if (clamped >= cues[i].startProgress - 0.0001) {
        return cues[i].stage;
      }
    }
  }
  const index = Math.min(
    HERO_STAGE_KEYS.length - 1,
    Math.floor(clamped * HERO_STAGE_KEYS.length)
  );
  return HERO_STAGE_KEYS[index];
}

export function getStageAnchorProgress(
  targetStage: HeroStageKey,
  cues: readonly StageCueWindow[] = VIDEO_STAGE_CUES
): number {
  if (targetStage === 'overview') return 0;
  if (targetStage === 'access-control') {
    const lastCue = cues.find((c) => c.stage === 'access-control');
    return lastCue ? clampProgress((lastCue.startProgress + 1) * 0.52) : 0.96;
  }
  const match = cues.find((c) => c.stage === targetStage);
  if (match) {
    return clampProgress(match.startProgress + (match.endProgress - match.startProgress) * 0.42);
  }
  const idx = HERO_STAGE_KEYS.indexOf(targetStage);
  return idx <= 0 ? 0 : clampProgress((idx + 0.4) / HERO_STAGE_KEYS.length);
}

export function computeTargetVideoTime(progress: number, durationSeconds: number): number {
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) return 0;
  const safeEnd = Math.max(0, durationSeconds - 0.03);
  return Number((clampProgress(progress) * safeEnd).toFixed(4));
}

export function syncVideoCurrentTime(
  video: Pick<HTMLVideoElement, 'duration' | 'currentTime' | 'readyState'> & {
    seeking?: boolean;
  },
  progress: number
): number {
  if (video.readyState < 1 || !Number.isFinite(video.duration) || video.duration <= 0) {
    return 0;
  }
  const target = computeTargetVideoTime(progress, video.duration);
  // Avoid piling up decode requests if the decoder is mid-seek and delta is tiny
  if (video.seeking && Math.abs(video.currentTime - target) < 0.08) {
    return video.currentTime;
  }
  if (Math.abs(video.currentTime - target) > 0.006) {
    video.currentTime = target;
  }
  return target;
}
