export const HERO_SCROLL_VIDEO_SRC = '/media/hero-scroll.mp4';
export const HERO_SCROLL_POSTER_SRC = '/media/hero-scroll-poster.webp';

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

export function clampProgress(progress: number): number {
  if (!Number.isFinite(progress)) return 0;
  if (progress <= 0) return 0;
  if (progress >= 1) return 1;
  return progress;
}

export function resolveHeroStage(progress: number): HeroStageKey {
  const clamped = clampProgress(progress);
  if (clamped >= 0.999) {
    return 'access-control';
  }
  const index = Math.min(
    HERO_STAGE_KEYS.length - 1,
    Math.floor(clamped * HERO_STAGE_KEYS.length)
  );
  return HERO_STAGE_KEYS[index];
}

export function computeTargetVideoTime(progress: number, durationSeconds: number): number {
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) return 0;
  const safeEnd = Math.max(0, durationSeconds - 0.04);
  return Number((clampProgress(progress) * safeEnd).toFixed(4));
}

export function syncVideoCurrentTime(
  video: Pick<HTMLVideoElement, 'duration' | 'currentTime' | 'readyState'>,
  progress: number
): number {
  if (video.readyState < 1 || !Number.isFinite(video.duration) || video.duration <= 0) {
    return 0;
  }
  const target = computeTargetVideoTime(progress, video.duration);
  if (Math.abs(video.currentTime - target) > 0.016) {
    video.currentTime = target;
  }
  return target;
}
