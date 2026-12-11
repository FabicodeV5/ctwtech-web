import { clampProgress, dampProgress } from './scrollVideoController';

const CONVERGENCE_EPSILON = 0.00025;
const MAX_SETTLE_FRAMES = 12;

export function isReducedMotionPreferred(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface DemandRafController {
  setTarget: (progress: number) => void;
  flush: () => void;
  destroy: () => void;
  isRunning: () => boolean;
}

export interface DemandRafOptions {
  smoothSpeed?: number;
  onFrame: (progress: number) => boolean | void;
  reducedMotion?: () => boolean;
}

export function createDemandRafController(options: DemandRafOptions): DemandRafController {
  const smoothSpeed = options.smoothSpeed ?? 9.5;
  const checkReduced = options.reducedMotion ?? isReducedMotionPreferred;

  let target = 0;
  let current = 0;
  let rafId = 0;
  let lastTimestamp = 0;
  let settleFrames = 0;
  let destroyed = false;

  const stop = () => {
    if (rafId !== 0) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTimestamp = 0;
    settleFrames = 0;
  };

  const tick = (now: number) => {
    rafId = 0;
    if (destroyed) return;

    const dt = lastTimestamp > 0 ? (now - lastTimestamp) / 1000 : 1 / 60;
    lastTimestamp = now;

    current = dampProgress(current, target, dt, smoothSpeed);
    const converged = Math.abs(target - current) < CONVERGENCE_EPSILON;
    if (converged) {
      current = target;
    }
    const needsMore = Boolean(options.onFrame(current));

    if (!converged) {
      settleFrames = 0;
      rafId = window.requestAnimationFrame(tick);
      return;
    }

    if (needsMore && settleFrames < MAX_SETTLE_FRAMES) {
      settleFrames += 1;
      rafId = window.requestAnimationFrame(tick);
      return;
    }

    lastTimestamp = 0;
    settleFrames = 0;
  };

  const start = () => {
    if (destroyed || rafId !== 0) return;
    lastTimestamp = 0;
    rafId = window.requestAnimationFrame(tick);
  };

  return {
    setTarget(progress: number) {
      if (destroyed) return;
      target = clampProgress(progress);
      if (checkReduced()) {
        stop();
        current = target;
        options.onFrame(current);
        return;
      }
      if (Math.abs(target - current) < CONVERGENCE_EPSILON) {
        current = target;
        if (options.onFrame(current)) start();
        return;
      }
      settleFrames = 0;
      start();
    },
    flush() {
      if (destroyed) return;
      if (options.onFrame(current) && !checkReduced()) {
        start();
      }
    },
    destroy() {
      destroyed = true;
      stop();
    },
    isRunning() {
      return rafId !== 0;
    },
  };
}
