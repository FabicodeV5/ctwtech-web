import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import {
  VIDEO_STAGE_CUES,
  clampProgress,
  computeTargetVideoTime,
  dampProgress,
  getStageAnchorProgress,
  resolveHeroStage,
  syncVideoCurrentTime,
} from '../motion/scrollVideoController';

describe('Navbar, BrandLogo, and Calibrated Smooth Scroll Hero public seams', () => {
  it('renders official CT Williams branding and English as default primary language with zero eyebrows or numbered headings', () => {
    window.localStorage.clear();
    render(<App />);

    const header = screen.getByRole('banner');
    expect(within(header).getByRole('link', { name: /C T Williams Technologies Inc\./i })).toBeInTheDocument();
    const logoImg = within(header).getByAltText('C T Williams Technologies Inc.');
    expect(logoImg).toBeInTheDocument();
    expect(logoImg).toHaveAttribute('src', expect.stringContaining('ctw-logo-original.webp'));

    const heading = screen.getByRole('heading', {
      level: 1,
      name: /We provide Technological Solutions for your Home, Office & Business\./i,
    });

    expect(heading).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
    expect(heading.textContent).not.toMatch(/^\s*\d+/);
    expect(screen.getByRole('button', { name: 'Starlink' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Access Control' })).toBeInTheDocument();
  });

  it('switches across French, Spanish, Portuguese, Chinese, and back to English', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'FR' }));
    expect(document.documentElement.lang).toBe('fr');

    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByRole('button', { name: 'Puertas Automáticas' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'PT' }));
    expect(document.documentElement.lang).toBe('pt');

    await user.click(screen.getByRole('button', { name: '中文' }));
    expect(document.documentElement.lang).toBe('zh');

    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(document.documentElement.lang).toBe('en');
  });

  it('damps scroll jumps smoothly and resolves each stage directly from calibrated video cue windows', () => {
    expect(VIDEO_STAGE_CUES.length).toBe(7);

    // Every calibrated anchor lands cleanly inside its own stage window
    for (const cue of VIDEO_STAGE_CUES) {
      const anchor = getStageAnchorProgress(cue.stage);
      expect(resolveHeroStage(anchor)).toBe(cue.stage);
    }

    // Exponential damping smooths abrupt wheel jumps without overshooting
    const mid = dampProgress(0, 0.5, 1 / 60, 10);
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(0.5);
    expect(dampProgress(0.4999, 0.5, 1 / 60, 10)).toBe(0.5);

    expect(clampProgress(-0.4)).toBe(0);
    expect(clampProgress(1.8)).toBe(1);
    expect(computeTargetVideoTime(0.5, 10)).toBeCloseTo(4.985, 2);

    const mockVideo = {
      duration: 8,
      currentTime: 0,
      readyState: 4,
      seeking: false,
    };

    const updated = syncVideoCurrentTime(mockVideo, 0.25);
    expect(updated).toBeGreaterThan(1.9);
    expect(mockVideo.currentTime).toBe(updated);
  });
});
