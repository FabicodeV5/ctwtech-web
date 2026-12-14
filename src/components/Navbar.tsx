import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import {
  getAllSolutionsForNav,
  type SolutionSlug,
} from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { useSectionScrollSpy, type SpySectionId } from '../motion/useSectionScrollSpy';
import { getPromotionsRouteHref } from '../utils/promotionsRoute';
import { BrandLogo } from './BrandLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SolutionGlyph } from './SolutionGlyph';

interface NavbarProps {
  promotionsActive?: boolean;
  onSelectPromotions?: () => void;
  activeSolution?: SolutionSlug | null;
  onNavigateHome?: (sectionHash?: string) => void;
  onSelectSolution?: (slug: SolutionSlug) => void;
}

type DivOrNull = HTMLDivElement | null;

export function Navbar({
  activeSolution = null,
  onNavigateHome,
  onSelectSolution,
  promotionsActive = false,
  onSelectPromotions,
}: NavbarProps) {
  const { locale, t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsHovered, setSolutionsHovered] = useState(false);
  const [solutionsPinned, setSolutionsPinned] = useState(false);
  const dropdownRef = useRef<DivOrNull>(null);

  const isHomeOverview = activeSolution === null && !promotionsActive;
  const activeSection = useSectionScrollSpy(isHomeOverview);
  const isSectionActive = (id: SpySectionId) => isHomeOverview && activeSection === id;

  const solutionsOpen = solutionsHovered || solutionsPinned;
  const allSolutions = getAllSolutionsForNav(locale);

  const closeSolutionsMenu = () => {
    setSolutionsHovered(false);
    setSolutionsPinned(false);
  };

  useEffect(() => {
    if (!solutionsOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        closeSolutionsMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeSolutionsMenu();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [solutionsOpen]);

  const chevronClass = solutionsOpen
    ? 'h-3.5 w-3.5 rotate-180 text-[#0A2B6E] transition-transform duration-200'
    : 'h-3.5 w-3.5 transition-transform duration-200';

  const handleHomeLink = (hash: string) => {
    setMobileOpen(false);
    closeSolutionsMenu();
    if (onNavigateHome) {
      onNavigateHome(hash);
    }
  };

  const handleSolutionClick = (slug: SolutionSlug) => {
    setMobileOpen(false);
    closeSolutionsMenu();
    if (onSelectSolution) {
      onSelectSolution(slug);
    }
  };

  const handleSolutionsToggle = () => {
    if (solutionsPinned) {
      closeSolutionsMenu();
    } else {
      setSolutionsPinned(true);
    }
  };

  const getDesktopLinkClass = (active: boolean) =>
    `group relative whitespace-nowrap py-1 text-[13px] tracking-[-0.01em] transition-colors ${
      active ? 'font-semibold text-[#0A2B6E]' : 'font-medium text-slate-600 hover:text-[#0A2B6E]'
    }`;

  const getActiveBarClass = (active: boolean) =>
    `pointer-events-none absolute inset-x-0 -bottom-1 h-[1.5px] origin-left bg-[#0A2B6E] transition-transform duration-250 ${
      active ? 'scale-x-100 group-hover/nav:scale-x-0 group-hover:!scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-hover/nav:scale-x-0 group-hover:!scale-x-100'
    }`;

  const getMobileLinkClass = (active: boolean) =>
    `text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
      active ? 'text-[#0A2B6E]' : 'text-[#4B5563]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 lg:px-8">
        <a
          href="#home"
          aria-label={t.brandName}
          className="shrink-0 transition-opacity hover:opacity-90"
          aria-current={isSectionActive('home') ? 'page' : undefined}
          onClick={(e) => {
            setMobileOpen(false);
            if (activeSolution || promotionsActive) {
              e.preventDefault();
              onNavigateHome?.('#home');
            }
          }}
        >
          <BrandLogo variant="dark" showTagline={false} />
        </a>

        <nav aria-label="Primary" className="group/nav hidden items-center gap-6 xl:flex">
          <a
            href="#home"
            className={getDesktopLinkClass(isSectionActive('home'))}
            aria-current={isSectionActive('home') ? 'page' : undefined}
            onClick={(e) => {
              setMobileOpen(false);
              if (activeSolution || promotionsActive) {
                e.preventDefault();
                onNavigateHome?.('#home');
              }
            }}
          >
            <span>{t.nav.home}</span>
            <span aria-hidden="true" className={getActiveBarClass(isSectionActive('home'))} />
          </a>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setSolutionsHovered(true)}
            onMouseLeave={() => setSolutionsHovered(false)}
          >
            <button
              type="button"
              onClick={handleSolutionsToggle}
              aria-expanded={solutionsOpen}
              className={`group relative inline-flex cursor-pointer items-center gap-1 whitespace-nowrap py-1 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                activeSolution || solutionsOpen
                  ? 'text-[#0A2B6E]'
                  : 'text-slate-600 hover:text-[#030D22]'
              }`}
            >
              <span>{t.nav.solutions}</span>
              <ChevronDown aria-hidden="true" className={chevronClass} />
              <span
                aria-hidden="true"
                className={getActiveBarClass(Boolean(activeSolution || solutionsOpen))}
              />
            </button>

            {solutionsOpen && (
              <div className="absolute top-full left-1/2 w-[36rem] -translate-x-1/3 pt-3.5">
                <div className="overflow-hidden rounded-md border border-slate-200/95 bg-white p-4 shadow-lg shadow-slate-900/10 shadow-[#030D22]/15">
                  <div className="grid grid-cols-2 gap-1.5">
                    {allSolutions.map((item) => {
                      const isCurrent = activeSolution === item.slug;
                      return (
                        <a
                          key={item.slug}
                          href={item.href}
                          onClick={(e) => {
                            if (onSelectSolution) {
                              e.preventDefault();
                              handleSolutionClick(item.slug);
                            }
                          }}
                          className={`group flex items-center justify-between rounded-md px-3.5 py-2.5 text-xs font-semibold transition-all ${
                            isCurrent
                              ? 'bg-[#030D22] text-white shadow-md'
                              : 'text-slate-700 hover:bg-slate-100/90 hover:text-[#0A2B6E]'
                          }`}
                          aria-current={isCurrent ? 'page' : undefined}
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border transition-colors ${
                                isCurrent
                                  ? 'border-[#18D2D9]/40 bg-[#0A2B6E] text-[#18D2D9]'
                                  : 'border-slate-200 bg-white text-[#0A2B6E] group-hover:border-[#0A2B6E] group-hover:bg-[#030D22] group-hover:text-[#18D2D9]'
                              }`}
                            >
                              <SolutionGlyph slug={item.slug} className="h-4 w-4" />
                            </span>
                            <span>{item.label}</span>
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                              isCurrent ? 'text-[#18D2D9]' : 'text-slate-400 group-hover:text-[#0A2B6E]'
                            }`}
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href={getPromotionsRouteHref()}
            aria-current={promotionsActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              if (onSelectPromotions) {
                onSelectPromotions();
              } else if (onNavigateHome) {
                onNavigateHome('#promotions');
              }
            }}
            className={getDesktopLinkClass(promotionsActive)}
          >
            <span>{t.nav.promotions}</span>
            <span aria-hidden="true" className={getActiveBarClass(promotionsActive)} />
          </a>

          <a
            href="#catalogue"
            aria-current={isSectionActive('catalogue') ? 'page' : undefined}
            onClick={(e) => {
              if ((activeSolution || promotionsActive) && onNavigateHome) {
                e.preventDefault();
                handleHomeLink('#catalogue');
              }
            }}
            className={getDesktopLinkClass(isSectionActive('catalogue'))}
          >
            <span>{t.nav.catalogue}</span>
            <span aria-hidden="true" className={getActiveBarClass(isSectionActive('catalogue'))} />
          </a>

          <a
            href="#company"
            aria-current={isSectionActive('company') ? 'page' : undefined}
            onClick={(e) => {
              if ((activeSolution || promotionsActive) && onNavigateHome) {
                e.preventDefault();
                handleHomeLink('#company');
              }
            }}
            className={getDesktopLinkClass(isSectionActive('company'))}
          >
            <span>{t.nav.company}</span>
            <span aria-hidden="true" className={getActiveBarClass(isSectionActive('company'))} />
          </a>

          <a
            href="#contact"
            aria-current={isSectionActive('contact') ? 'page' : undefined}
            onClick={(e) => {
              if ((activeSolution || promotionsActive) && onNavigateHome) {
                e.preventDefault();
                handleHomeLink('#contact');
              }
            }}
            className={getDesktopLinkClass(isSectionActive('contact'))}
          >
            <span>{t.nav.contact}</span>
            <span aria-hidden="true" className={getActiveBarClass(isSectionActive('contact'))} />
          </a>

          <a
            href="#speak-up"
            aria-current={isSectionActive('speak-up') ? 'page' : undefined}
            onClick={(e) => {
              if ((activeSolution || promotionsActive) && onNavigateHome) {
                e.preventDefault();
                handleHomeLink('#speak-up');
              }
            }}
            className={`group relative whitespace-nowrap rounded-sm border px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
              isSectionActive('speak-up')
                ? 'border-[#0A2B6E] bg-[#030D22] text-white'
                : 'border-[#0A2B6E]/20 bg-[#0A2B6E]/5 text-[#0A2B6E] hover:border-[#0A2B6E] hover:bg-[#030D22] hover:text-white'
            }`}
          >
            <span>{t.nav.speakUp}</span>
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden items-center lg:flex">
            <LanguageSwitcher />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel}
            aria-expanded={mobileOpen}
            data-mobile-menu-toggle="true"
            className="ctwt-pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-slate-200 text-[#030D22] xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 xl:hidden">
          <div data-mobile-locale-switcher="true" className="mb-4 border-b border-slate-200 pb-4 lg:hidden">
            <LanguageSwitcher />
          </div>

          <div className="flex flex-col gap-3">
            <a
              href="#home"
              className={getMobileLinkClass(isSectionActive('home'))}
              aria-current={isSectionActive('home') ? 'page' : undefined}
              onClick={(e) => {
                setMobileOpen(false);
                if (activeSolution || promotionsActive) {
                  e.preventDefault();
                  onNavigateHome?.('#home');
                }
              }}
            >
              {t.nav.home}
            </a>
            <div className="flex flex-col gap-1.5 border-y border-slate-100 py-2.5">
              <span className="text-xs font-semibold tracking-[0.12em] text-[#030D22] uppercase">
                {t.nav.solutions}
              </span>
              <div className="grid grid-cols-1 gap-1.5 pt-1 sm:grid-cols-2">
                {allSolutions.map((item) => (
                  <a
                    key={item.slug}
                    href={item.href}
                    onClick={(e) => {
                      if (onSelectSolution) {
                        e.preventDefault();
                        handleSolutionClick(item.slug);
                      }
                    }}
                    className="flex items-center gap-2 rounded-sm bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                    aria-current={activeSolution === item.slug ? 'page' : undefined}
                  >
                    <SolutionGlyph slug={item.slug} className="h-4 w-4 text-[#0A2B6E]" />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
            <a
              href={getPromotionsRouteHref()}
              aria-current={promotionsActive ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                if (onSelectPromotions) {
                  onSelectPromotions();
                } else if (onNavigateHome) {
                  onNavigateHome('#promotions');
                }
              }}
              className={getMobileLinkClass(promotionsActive)}
            >
              {t.nav.promotions}
            </a>
            <a
              href="#catalogue"
              aria-current={isSectionActive('catalogue') ? 'page' : undefined}
              onClick={() => handleHomeLink('#catalogue')}
              className={getMobileLinkClass(isSectionActive('catalogue'))}
            >
              {t.nav.catalogue}
            </a>
            <a
              href="#company"
              aria-current={isSectionActive('company') ? 'page' : undefined}
              onClick={() => handleHomeLink('#company')}
              className={getMobileLinkClass(isSectionActive('company'))}
            >
              {t.nav.company}
            </a>
            <a
              href="#contact"
              aria-current={isSectionActive('contact') ? 'page' : undefined}
              onClick={() => handleHomeLink('#contact')}
              className={getMobileLinkClass(isSectionActive('contact'))}
            >
              {t.nav.contact}
            </a>
            <a
              href="#speak-up"
              aria-current={isSectionActive('speak-up') ? 'page' : undefined}
              onClick={() => handleHomeLink('#speak-up')}
              className="text-xs font-semibold tracking-[0.12em] text-[#0A2B6E] uppercase"
            >
              {t.nav.speakUp}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
