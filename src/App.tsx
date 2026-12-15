import { PromotionsPage } from './components/PromotionsPage';
import { getPromotionsRouteHref, isPromotionsRouteActive } from './utils/promotionsRoute';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  getSolutionRouteHref,
  isSolutionSlug,
  parseSolutionSlugFromLocation,
  type SolutionSlug,
} from './data/solutionRoutes';
import { applyPageSeoMetadata } from './utils/seoMetadata';
import type { Locale } from './i18n/translations';
import { LocaleProvider, useLocale } from './i18n/LocaleContext';
import { FrameGuard } from './components/FrameGuard';
import { Navbar } from './components/Navbar';
import { HeroScrollStage } from './components/HeroScrollStage';
import { SolutionsShowcase } from './components/SolutionsShowcase';
import { PromotionsAndCatalogue } from './components/PromotionsAndCatalogue';
import { CompanyAndContact, type ContactPrefillPayload } from './components/CompanyAndContact';
import { SpeakUpAndFooter } from './components/SpeakUpAndFooter';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { SolutionDetailSkeleton } from './components/Skeleton';
import {
  PageTransitionStage,
  RouteProgressBar,
  SolutionMotionBoundary,
} from './components/PageTransitionStage';
import { normalizeHomeSectionHash, scrollToSectionByHash, scrollToTop } from './utils/navigation';
import { runViewTransition } from './utils/viewTransition';

const loadSolutionDetailPage = () => import('./components/SolutionDetailPage');

const SolutionDetailPage = lazy(() =>
  loadSolutionDetailPage().then((module) => ({
    default: module.SolutionDetailPage,
  }))
);

const SKIP_LABELS: Record<Locale, string> = {
  en: 'Skip to main content',
  es: 'Ir al contenido principal',
  fr: 'Aller au contenu principal',
  pt: 'Ir para o conteúdo principal',
  zh: '跳至主要内容',
};

function SkipToContentLink() {
  const { locale } = useLocale();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#030D22] focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:text-[#18D2D9] focus:shadow-lg focus:outline-2 focus:outline-[#18D2D9]"
    >
      {SKIP_LABELS[locale]}
    </a>
  );
}

function SeoMetadataSync({
  activeSolution,
  promotionsActive,
}: {
  activeSolution: SolutionSlug | null;
  promotionsActive: boolean;
}) {
  const { locale } = useLocale();
  useEffect(() => {
    applyPageSeoMetadata({ locale, activeSolution, promotionsActive });
  }, [locale, activeSolution, promotionsActive]);
  return null;
}

export function App() {
  const mainRef = useRef<HTMLElement | null>(null);
  const [activeSolution, setActiveSolution] = useState<SolutionSlug | null>(() =>
    typeof window === 'undefined' ? null : parseSolutionSlugFromLocation(window.location)
  );
  const [promotionsActive, setPromotionsActive] = useState<boolean>(() => isPromotionsRouteActive());
  const [contactPrefill, setContactPrefill] = useState<ContactPrefillPayload | null>(null);

  const routeKey = activeSolution
    ? `solution:${activeSolution}`
    : promotionsActive
      ? 'promotions'
      : 'home';

  useEffect(() => {
    if (import.meta.env.MODE === 'test') return;
    const timer = window.setTimeout(() => {
      void loadSolutionDetailPage();
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const nextSolution = parseSolutionSlugFromLocation(window.location);
      const nextPromotions = isPromotionsRouteActive();
      runViewTransition(() => {
        setActiveSolution(nextSolution);
        setPromotionsActive(nextPromotions);
      });
    };

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const focusMain = () => {
    requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
    });
  };

  const navigateToSolution = (slug: SolutionSlug) => {
    if (!isSolutionSlug(slug)) return;
    if (activeSolution === slug && !promotionsActive) {
      scrollToTop();
      return;
    }

    const targetHash = getSolutionRouteHref(slug);
    if (window.location.hash !== targetHash) {
      window.history.pushState({ solution: slug }, '', targetHash);
    }
    if (window.location.search) {
      window.history.replaceState(null, '', window.location.pathname + (window.location.hash || '#home'));
    }

    runViewTransition(
      () => {
        setPromotionsActive(false);
        setActiveSolution(slug);
      },
      () => {
        scrollToTop();
        focusMain();
      }
    );
  };

  const handleSelectPromotions = () => {
    if (promotionsActive && !activeSolution) {
      scrollToTop();
      return;
    }

    window.history.pushState({ promotions: true }, '', getPromotionsRouteHref());
    runViewTransition(
      () => {
        setActiveSolution(null);
        setPromotionsActive(true);
      },
      () => {
        window.scrollTo({ top: 0, behavior: 'auto' });
        document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true });
      }
    );
  };

  const handleRequestSolutionQuote = (slug: SolutionSlug) => {
    setContactPrefill({ solution: slug, nonce: Date.now() });
    navigateToHome('#contact');
  };

  const navigateToHome = (sectionHash = '#home') => {
    if (sectionHash === '#promotions') {
      handleSelectPromotions();
      return;
    }

    if (window.location.search) {
      window.history.replaceState(null, '', window.location.pathname + (window.location.hash || '#home'));
    }
    const safeHash = normalizeHomeSectionHash(sectionHash);
    if (window.location.hash !== safeHash) {
      window.history.pushState({ section: safeHash }, '', safeHash);
    }

    const isLeavingAnotherPage = activeSolution !== null || promotionsActive;
    const applyHomeState = () => {
      setPromotionsActive(false);
      setActiveSolution(null);
    };
    const afterHomeScroll = () => {
      requestAnimationFrame(() => {
        scrollToSectionByHash(safeHash);
        if (safeHash === '#home') {
          mainRef.current?.focus({ preventScroll: true });
        }
      });
    };

    if (isLeavingAnotherPage) {
      runViewTransition(applyHomeState, afterHomeScroll);
    } else {
      applyHomeState();
      afterHomeScroll();
    }
  };

  return (
    <FrameGuard>
      <LocaleProvider>
        <div className="relative min-h-screen bg-white text-[#0F172A]">
          <RouteProgressBar routeKey={routeKey} />
          <SkipToContentLink />
          <SeoMetadataSync activeSolution={activeSolution} promotionsActive={promotionsActive} />
          <Navbar
            promotionsActive={promotionsActive}
            onSelectPromotions={handleSelectPromotions}
            activeSolution={activeSolution}
            onNavigateHome={navigateToHome}
            onSelectSolution={navigateToSolution}
          />
          <main id="main-content" ref={mainRef} tabIndex={-1} className="outline-none">
            <PageTransitionStage routeKey={routeKey}>
              {activeSolution ? (
                <Suspense fallback={<SolutionDetailSkeleton />}>
                  <SolutionMotionBoundary key={activeSolution} solutionKey={activeSolution}>
                    <SolutionDetailPage
                      slug={activeSolution}
                      onBackHome={navigateToHome}
                      onSelectSolution={navigateToSolution}
                      onRequestQuote={handleRequestSolutionQuote}
                    />
                  </SolutionMotionBoundary>
                </Suspense>
              ) : promotionsActive ? (
                <PromotionsPage onSelectSolution={navigateToSolution} onNavigateHome={navigateToHome} />
              ) : (
                <>
                  <HeroScrollStage onSelectSolution={navigateToSolution} />
                  <SolutionsShowcase onSelectSolution={navigateToSolution} />
                  <PromotionsAndCatalogue />
                  <CompanyAndContact contactPrefill={contactPrefill} />
                </>
              )}
            </PageTransitionStage>
          </main>
          <WhatsAppWidget activeSolution={activeSolution} promotionsActive={promotionsActive} />
          <SpeakUpAndFooter
            onSelectPromotions={handleSelectPromotions}
            onSelectSolution={navigateToSolution}
            onNavigateHome={navigateToHome}
          />
        </div>
      </LocaleProvider>
    </FrameGuard>
  );
}

export default App;
