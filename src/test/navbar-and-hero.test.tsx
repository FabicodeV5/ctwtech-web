import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import {
  clampProgress,
  computeTargetVideoTime,
  syncVideoCurrentTime,
} from '../motion/scrollVideoController';

describe('Navbar and Scroll Hero public seams', () => {
  it('renders English as the default primary language with zero eyebrows or numbered headings', () => {
    window.localStorage.clear();
    render(<App />);

    const heading = screen.getByRole('heading', {
      level: 1,
      name: /We provide Technological Solutions for your Home, Office & Business\./i,
    });

    expect(heading).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');
    expect(heading.textContent).not.toMatch(/^\s*\d+/);
    expect(screen.getByRole('link', { name: /View our products and services/i })).toBeInTheDocument();
  });

  it('switches across French, Spanish, Portuguese, Chinese, and back to English', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'FR' }));
    expect(document.documentElement.lang).toBe('fr');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Nous fournissons des solutions technologiques/i,
      })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(document.documentElement.lang).toBe('es');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Brindamos soluciones tecnológicas/i,
      })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'PT' }));
    expect(document.documentElement.lang).toBe('pt');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Fornecemos soluções tecnológicas/i,
      })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '中文' }));
    expect(document.documentElement.lang).toBe('zh');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /为您的家庭、办公室与企业提供全方位科技解决方案/,
      })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(document.documentElement.lang).toBe('en');
  });

  it('computes and synchronizes scroll-scrubbed video time safely across boundaries', () => {
    expect(clampProgress(-0.4)).toBe(0);
    expect(clampProgress(1.8)).toBe(1);
    expect(computeTargetVideoTime(0.5, 10)).toBeCloseTo(4.98, 2);

    const mockVideo = {
      duration: 8,
      currentTime: 0,
      readyState: 4,
    };

    const updated = syncVideoCurrentTime(mockVideo, 0.25);
    expect(updated).toBeGreaterThan(1.9);
    expect(mockVideo.currentTime).toBe(updated);
  });
});
