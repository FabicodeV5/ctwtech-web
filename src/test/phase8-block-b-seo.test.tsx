import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App';
import {
  ALL_SOLUTION_SLUGS,
  parseSolutionSlugFromLocation,
  parseSolutionSlugFromSearch,
} from '../data/solutionRoutes';
import { getPageSeoMetadata } from '../utils/seoMetadata';

describe('Phase 8 Block B: Indexable ?solution= Routing, Dynamic Multi-Locale SEO Metadata, and 13-URL Sitemap', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('parses both ?solution=<slug> query params and #/solutions/<slug> hashes cleanly', () => {
    expect(parseSolutionSlugFromSearch('?solution=cctv')).toBe('cctv');
    expect(parseSolutionSlugFromSearch('?solution=INVALID')).toBeNull();
    expect(parseSolutionSlugFromLocation({ hash: '', search: '?solution=radio' })).toBe('radio');
    expect(
      parseSolutionSlugFromLocation({ hash: '#/solutions/starlink', search: '?solution=radio' })
    ).toBe('starlink');
  });

  it('lists Home, Promotions, all 10 ?solution= URLs, and Company Profile (13 total) in public/sitemap.xml', () => {
    const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf-8');
    const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    expect(locs.length).toBe(13);
    expect(locs).toContain('https://www.ctwtech.com/');
    expect(locs).toContain('https://www.ctwtech.com/?promotions=1');
    expect(locs).toContain('https://www.ctwtech.com/docs/CTWT-Company-Profile.html');
    for (const slug of ALL_SOLUTION_SLUGS) {
      expect(locs).toContain(`https://www.ctwtech.com/?solution=${slug}`);
    }
  });

  it('opens a SolutionDetailPage directly from ?solution=cctv and syncs document.title, description, and canonical across locales', async () => {
    window.history.replaceState(null, '', '/?solution=cctv');
    render(<App />);

    await waitFor(() => {
      expect(document.title).toContain('IP CCTV Surveillance');
    });

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe('https://www.ctwtech.com/?solution=cctv');

    const desc = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    expect(desc?.getAttribute('content')).toContain('IP CCTV Surveillance');

    // Switch language to Spanish and verify dynamic metadata updates immediately
    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    await waitFor(() => {
      expect(document.title).toContain('Videovigilancia CCTV');
    });

    // Pure metadata helper covers promotions cleanly across all 5 locales
    for (const locale of ['en', 'fr', 'es', 'pt', 'zh'] as const) {
      const promoMeta = getPageSeoMetadata({
        locale,
        activeSolution: null,
        promotionsActive: true,
      });
      expect(promoMeta.canonicalUrl).toBe('https://www.ctwtech.com/?promotions=1');
      expect(promoMeta.title.length).toBeGreaterThan(20);
    }
  });
});
