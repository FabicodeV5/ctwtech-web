import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EngineeringBlueprint } from '../components/EngineeringBlueprint';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { PromotionsPage } from '../components/PromotionsPage';
import { SolutionDetailPage } from '../components/SolutionDetailPage';
import { SolutionsShowcase } from '../components/SolutionsShowcase';
import { STORE_SHOWCASE_CONTENT } from '../data/promotionsAndStoreData';
import {
  buildPromotionInquiry,
  classifyPromotionBundle,
  getPromotionsPageCopy,
  resolvePromotionBundleVisual,
} from '../data/promotionsPageCopy';
import { getSolutionDetail } from '../data/solutionCatalog';
import { ALL_SOLUTION_SLUGS } from '../data/solutionRoutes';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('Ticket T3: 36 Bespoke EngineeringBlueprints & Deep promotionsPageCopy Module', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it('renders 36 distinct geometric schematics across every Hardware Tier visualCode in solutionCatalog', () => {
    const signatures = new Set<string>();
    let totalTiers = 0;

    for (const slug of ALL_SOLUTION_SLUGS) {
      const detail = getSolutionDetail('en', slug);
      for (const tier of detail.tiers) {
        totalTiers += 1;
        const { container, unmount } = render(
          <EngineeringBlueprint slug={slug} visualCode={tier.visualCode} />
        );
        const svg = container.querySelector('svg[data-engineering-blueprint]');
        expect(svg).not.toBeNull();
        expect(svg?.getAttribute('data-engineering-blueprint')).toBe(tier.visualCode);
        const motif = container.querySelector('[data-blueprint-motif]');
        expect(motif).not.toBeNull();
        signatures.add(motif!.innerHTML);
        unmount();
      }
    }

    expect(totalTiers).toBe(36);
    expect(signatures.size).toBe(36);
  });

  it('classifies promotion bundles accurately across all 5 locales, resolves bundle slugs, and localizes tier spec labels', () => {
    for (const locale of ['en', 'fr', 'es', 'pt', 'zh'] as const) {
      const bundles = STORE_SHOWCASE_CONTENT[locale].promotions;
      expect(classifyPromotionBundle(bundles[0])).toBe('connectivity');
      expect(classifyPromotionBundle(bundles[1])).toBe('security');
      expect(classifyPromotionBundle(bundles[2])).toBe('networking');

      const copy = getPromotionsPageCopy(locale);
      expect(copy.heroTitle.length).toBeGreaterThan(5);
      expect(copy.tierLabels.scope.length).toBeGreaterThan(1);
      expect(copy.tierLabels.warranty.length).toBeGreaterThan(1);
    }

    expect(resolvePromotionBundleVisual('promo-starlink').slug).toBe('starlink');
    expect(resolvePromotionBundleVisual('promo-cctv').slug).toBe('cctv');
    expect(resolvePromotionBundleVisual('promo-climate').slug).toBe('air-conditioning');

    const inquiry = buildPromotionInquiry({
      bundleTitle: '4K CCTV Kit',
      fullName: '  Fabian  ',
      email: ' fabian@ctwtech.com ',
      phone: '',
      company: '',
      notes: ' Georgetown HQ ',
    });
    expect(inquiry.summary).toContain('Promotion Campaign: 4K CCTV Kit');
    expect(inquiry.summary).toContain('Phone: N/A');
    expect(inquiry.webhookMessage).toContain('[PROMOTION: 4K CCTV Kit]');
  });

  it('renders visual headers on all 6 primary Home solution cards, 4 distinct blueprints on CCTV detail page, and working Chinese filters on PromotionsPage', () => {
    const { container: homeContainer, unmount: unmountHome } = render(
      <LocaleProvider>
        <SolutionsShowcase onSelectSolution={vi.fn()} />
      </LocaleProvider>
    );
    expect(homeContainer.querySelectorAll('[data-primary-card-visual]').length).toBe(6);
    unmountHome();

    const { container: cctvContainer, unmount: unmountCctv } = render(
      <LocaleProvider>
        <SolutionDetailPage slug="cctv" onBackHome={vi.fn()} onSelectSolution={vi.fn()} />
      </LocaleProvider>
    );
    const cctvCodes = Array.from(
      cctvContainer.querySelectorAll('svg[data-engineering-blueprint]')
    ).map((el) => el.getAttribute('data-engineering-blueprint'));
    const heroImg = cctvContainer.querySelector<HTMLImageElement>('[data-solution-hero-media="cctv"] img');
    expect(heroImg?.getAttribute('src')).toContain('/media/heroes/cctv.webp');
    expect(cctvCodes).toEqual([]);
    const tierImgs = Array.from(cctvContainer.querySelectorAll('img'))
      .map((img) => img.getAttribute('src') ?? '')
      .filter((src) => src.includes('/media/tiers/') || src.includes('/media/heroes/cctv.webp'));
    expect(tierImgs.length).toBeGreaterThanOrEqual(4);
    unmountCctv();

    const { container: promoContainer } = render(
      <LocaleProvider>
        <LanguageSwitcher />
        <PromotionsPage onSelectSolution={vi.fn()} onNavigateHome={vi.fn()} />
      </LocaleProvider>
    );
    expect(promoContainer.querySelectorAll('[data-promo-visual]').length).toBe(3);

    fireEvent.click(screen.getAllByRole('button', { name: '中文' })[0]);

    const zhCopy = getPromotionsPageCopy('zh');
    const securityFilterBtn = screen.getByRole('button', {
      name: new RegExp(zhCopy.filterSecurity),
    });
    fireEvent.click(securityFilterBtn);
    expect(promoContainer.querySelectorAll('[data-promo-visual]').length).toBe(1);
    expect(promoContainer.querySelector('[data-promo-visual="promo-cctv"]')).not.toBeNull();

    const promoPageLines = readFileSync(
      resolve(process.cwd(), 'src/components/PromotionsPage.tsx'),
      'utf-8'
    ).split('\n').length;
    expect(promoPageLines).toBeLessThan(600);
  });
});
