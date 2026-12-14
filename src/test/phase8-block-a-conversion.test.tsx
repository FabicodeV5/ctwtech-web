import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App';
import { WhatsAppWidget } from '../components/WhatsAppWidget';
import { Navbar } from '../components/Navbar';
import {
  SCOPE_SYSTEM_OPTIONS,
  buildEngineeringScopeBrief,
  getScopeBuilderCopy,
} from '../data/siteScopeBuilder';
import { ALL_SOLUTION_SLUGS, getSolutionRouteHref } from '../data/solutionRoutes';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('Phase 8 Block A: 10/10 Solutions in SiteScopeBuilder, Auto-Prefill #contact, and Promotions WhatsApp', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('exposes all 10 solutions inside SCOPE_SYSTEM_OPTIONS with translations across all 5 locales', () => {
    expect(SCOPE_SYSTEM_OPTIONS.length).toBe(10);
    for (const slug of ALL_SOLUTION_SLUGS) {
      expect(SCOPE_SYSTEM_OPTIONS).toContain(slug);
    }

    for (const locale of ['en', 'fr', 'es', 'pt', 'zh']) {
      const copy = getScopeBuilderCopy(locale);
      for (const slug of ALL_SOLUTION_SLUGS) {
        expect(copy.systems[slug]).toBeTruthy();
      }
      const built = buildEngineeringScopeBrief({
        locale,
        siteType: 'corporate',
        systems: ['pbx', 'wifi'],
        urgency: 'planned',
      });
      expect(built.primarySolution).toBe('pbx');
      expect(built.brief).toContain(copy.systems.pbx);
      expect(built.brief).toContain(copy.systems.wifi);
    }
  });

  it('auto-prefills #contact solution selector and technical brief when clicking Request Quote from a SolutionDetailPage', async () => {
    window.history.replaceState(null, '', getSolutionRouteHref('pbx'));
    const { container } = render(<App />);

    // Wait for lazy-loaded SolutionDetailPage to render PBX page
    const quoteBtn = await waitFor(() => {
      const btn = container.querySelector<HTMLButtonElement>('[data-solution-quote-cta="true"]');
      expect(btn).not.toBeNull();
      return btn!;
    });
    fireEvent.click(quoteBtn);

    await waitFor(() => {
      const select = container.querySelector<HTMLSelectElement>('#ctwt-contact-solution');
      expect(select).not.toBeNull();
      expect(select!.value).toBe('pbx');
    });

    const textarea = container.querySelector<HTMLTextAreaElement>('#ctwt-contact-message')!;
    expect(textarea.value).toContain('IP-PBX');

    const pbxScopeBtn = container.querySelector<HTMLButtonElement>('[data-scope-system="pbx"]');
    if (pbxScopeBtn) {
      expect(pbxScopeBtn.getAttribute('aria-pressed')).toBe('true');
    }
  });

  it('updates WhatsAppWidget floating CTA with localized promotions copy when promotionsActive is true', () => {
    const { container } = render(
      <LocaleProvider>
        <Navbar />
        <WhatsAppWidget activeSolution={null} promotionsActive={true} />
      </LocaleProvider>
    );

    const waLink = container.querySelector<HTMLAnchorElement>('a[href*="wa.me"]')!;
    expect(decodeURIComponent(waLink.href)).toContain('promotions');

    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(decodeURIComponent(waLink.href)).toContain('promociones');
  });
});
