import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PromotionsAndCatalogue } from '../components/PromotionsAndCatalogue';
import { PromotionsPage } from '../components/PromotionsPage';
import { SpeakUpAndFooter } from '../components/SpeakUpAndFooter';
import { buildOnlineStoreUrl } from '../data/promotionsAndStoreData';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('Phase 8 Block D: Structured UTM Attribution for www.ctwtech.store', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('builds clean UTM URLs with trimmed optional content', () => {
    const basic = new URL(buildOnlineStoreUrl('footer_brand'));
    expect(basic.origin).toBe('https://www.ctwtech.store');
    expect(basic.searchParams.get('utm_source')).toBe('ctwtech.com');
    expect(basic.searchParams.get('utm_medium')).toBe('referral');
    expect(basic.searchParams.get('utm_campaign')).toBe('footer_brand');
    expect(basic.searchParams.get('utm_content')).toBeNull();

    const withContent = new URL(buildOnlineStoreUrl('promotions_card', '  es  '));
    expect(withContent.searchParams.get('utm_campaign')).toBe('promotions_card');
    expect(withContent.searchParams.get('utm_content')).toBe('es');
  });

  it('applies distinct UTM campaigns across Home Catalogue, Promotions Page, and Footer', () => {
    const { container: homeContainer } = render(
      <LocaleProvider>
        <PromotionsAndCatalogue />
      </LocaleProvider>
    );
    const homeLinks = Array.from(
      homeContainer.querySelectorAll<HTMLAnchorElement>('a[href*="ctwtech.store"]')
    );
    expect(homeLinks.length).toBe(2);
    expect(homeLinks.map((a) => new URL(a.href).searchParams.get('utm_campaign'))).toEqual([
      'home_catalogue_cta',
      'home_catalogue_qr',
    ]);
    for (const a of homeLinks) {
      expect(a.rel).toContain('noopener');
      expect(a.rel).toContain('noreferrer');
    }

    const { container: promoContainer } = render(
      <LocaleProvider>
        <PromotionsPage onSelectSolution={vi.fn()} onNavigateHome={vi.fn()} />
      </LocaleProvider>
    );
    const promoLinks = Array.from(
      promoContainer.querySelectorAll<HTMLAnchorElement>('a[href*="ctwtech.store"]')
    );
    expect(promoLinks.length).toBeGreaterThanOrEqual(2);
    const promoCampaigns = promoLinks.map((a) => new URL(a.href).searchParams.get('utm_campaign'));
    expect(promoCampaigns).toContain('promotions_hero');
    expect(promoCampaigns).toContain('promotions_card');

    const { container: footerContainer } = render(
      <LocaleProvider>
        <SpeakUpAndFooter
          onSelectPromotions={vi.fn()}
          onSelectSolution={vi.fn()}
          onNavigateHome={vi.fn()}
        />
      </LocaleProvider>
    );
    const footerLink = footerContainer.querySelector<HTMLAnchorElement>('a[href*="ctwtech.store"]')!;
    expect(new URL(footerLink.href).searchParams.get('utm_campaign')).toBe('footer_brand');
  });
});
