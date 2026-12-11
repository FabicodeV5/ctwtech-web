import { Suspense, lazy, useEffect, useState } from 'react';
import {
  getSolutionRouteHref,
  parseSolutionSlugFromHash,
  type SolutionSlug,
} from './data/solutionRoutes';
import { LocaleProvider } from './i18n/LocaleContext';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { HeroScrollStage } from './components/HeroScrollStage';
import { SolutionsShowcase } from './components/SolutionsShowcase';
import { PromotionsAndCatalogue } from './components/PromotionsAndCatalogue';
import { CompanyAndContact } from './components/CompanyAndContact';
import { SpeakUpAndFooter } from './components/SpeakUpAndFooter';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { SolutionDetailSkeleton } from './components/Skeleton';

const SolutionDetailPage = lazy(() =>
  import('./components/SolutionDetailPage').then((module) => ({
    default: module.SolutionDetailPage,
  }))
);

export function App() {
  const [activeSolution, setActiveSolution] = useState<SolutionSlug | null>(() =>
    typeof window === 'undefined' ? null : parseSolutionSlugFromHash(window.location.hash)
  );

  useEffect(() => {
    const syncFromHash = () => {
      setActiveSolution(parseSolutionSlugFromHash(window.location.hash));
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const navigateToSolution = (slug: SolutionSlug) => {
    const targetHash = getSolutionRouteHref(slug);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setActiveSolution(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (sectionHash = '#home') => {
    window.history.pushState(null, '', sectionHash);
    setActiveSolution(null);
    requestAnimationFrame(() => {
      if (sectionHash && sectionHash !== '#home') {
        const el = document.querySelector(sectionHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <LocaleProvider>
      <div className="relative min-h-screen bg-white text-[#0F172A]">
        <CursorGlow />
        <Navbar
          activeSolution={activeSolution}
          onNavigateHome={navigateToHome}
          onSelectSolution={navigateToSolution}
        />
        <main>
          {activeSolution ? (
            <Suspense fallback={<SolutionDetailSkeleton />}>
              <SolutionDetailPage
                slug={activeSolution}
                onBackHome={navigateToHome}
                onSelectSolution={navigateToSolution}
              />
            </Suspense>
          ) : (
            <>
              <HeroScrollStage onSelectSolution={navigateToSolution} />
              <SolutionsShowcase onSelectSolution={navigateToSolution} />
              <PromotionsAndCatalogue onSelectSolution={navigateToSolution} />
              <CompanyAndContact />
            </>
          )}
        </main>
        <WhatsAppWidget activeSolution={activeSolution} />
        <SpeakUpAndFooter
          onSelectSolution={navigateToSolution}
          onNavigateHome={navigateToHome}
        />
      </div>
    </LocaleProvider>
  );
}

export default App;
