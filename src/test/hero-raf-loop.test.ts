import { afterEach, describe, expect, it, vi } from 'vitest';
import { createDemandRafController } from '../motion/heroRafLoop';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Hero on-demand rAF loop & prefers-reduced-motion', () => {
  it('stays completely idle until scroll updates arrive and stops automatically after converging', () => {
    const queue: FrameRequestCallback[] = [];
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      queue.push(cb);
      return queue.length;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    const frames: number[] = [];
    const ctrl = createDemandRafController({
      smoothSpeed: 12,
      reducedMotion: () => false,
      onFrame: (p) => {
        frames.push(p);
        return false;
      },
    });

    expect(ctrl.isRunning()).toBe(false);
    expect(rafSpy).not.toHaveBeenCalled();

    ctrl.setTarget(0.5);
    expect(ctrl.isRunning()).toBe(true);

    let time = 16;
    let steps = 0;
    while (queue.length > 0 && steps < 200) {
      const cb = queue.shift()!;
      cb(time);
      time += 16;
      steps += 1;
    }

    expect(ctrl.isRunning()).toBe(false);
    expect(frames.at(-1)).toBe(0.5);
    expect(steps).toBeLessThan(200);
    ctrl.destroy();
  });

  it('applies progress immediately with zero rAF scheduling when prefers-reduced-motion is enabled', () => {
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame');
    const frames: number[] = [];

    const ctrl = createDemandRafController({
      reducedMotion: () => true,
      onFrame: (p) => {
        frames.push(p);
      },
    });

    ctrl.setTarget(0.75);
    expect(rafSpy).not.toHaveBeenCalled();
    expect(ctrl.isRunning()).toBe(false);
    expect(frames).toEqual([0.75]);
    ctrl.destroy();
  });
});
