import { useEffect, useState } from 'react';
import {
  getSolutionRouteHref,
  parseSolutionSlugFromHash,
  type SolutionSlug,
} from './data/solutionCatalog';
import { LocaleProvider } from './i18n/LocaleContext';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { HeroScrollStage } from './components/HeroScrollStage';
import { SolutionsShowcase } from './components/SolutionsShowcase';
import { SolutionDetailPage } from './components/SolutionDetailPage';

export function App() {
  const [activeSolution, setActiveSolution] = useState<SolutionSlug | null>(() =>
    typeof window === 'undefined' ? null : parseSolutionSlugFromHash(window.location.hash)
  );

  useEffect(() => {
    const syncFromHash = () => {
      const next = parseSolutionSlugFromHash(window.location.hash);
      setActiveSolution(next);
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
            <SolutionDetailPage
              slug={activeSolution}
              onBackHome={navigateToHome}
              onSelectSolution={navigateToSolution}
            />
          ) : (
            <>
              <HeroScrollStage onSelectSolution={navigateToSolution} />
              <SolutionsShowcase onSelectSolution={navigateToSolution} />
            </>
          )}
        </main>
      </div>
    </LocaleProvider>
  );
}

export default App;
