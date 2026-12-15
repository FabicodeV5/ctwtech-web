import { ExternalLink, ShoppingBag } from 'lucide-react';
import { getPromotionsRouteHref } from '../utils/promotionsRoute';
import { BRANCH_DIRECTORY } from '../data/branchDirectory';
import { CORPORATE_CONTENT } from '../data/corporateContent';
import { ONLINE_STORE_DISPLAY, buildOnlineStoreUrl } from '../data/promotionsAndStoreData';
import { getAllSolutionsForNav, getSolutionRouteHref, type SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { OFFICIAL_CONTACTS } from '../services/formDelivery';
import { BrandLogo } from './BrandLogo';

interface SpeakUpAndFooterProps {
  onSelectSolution: (slug: SolutionSlug) => void;
  onNavigateHome: (sectionHash?: string) => void;
  onSelectPromotions?: () => void;
}

export function SpeakUpAndFooter({ onSelectSolution, onNavigateHome, onSelectPromotions }: SpeakUpAndFooterProps) {
  const { locale, t } = useLocale();
  const content = CORPORATE_CONTENT[locale];
  const directory = BRANCH_DIRECTORY[locale];
  const solutions = getAllSolutionsForNav(locale);

  return (
    <footer className="border-t border-slate-800 bg-[#030D22] pt-16 pb-24 text-white sm:pt-20 sm:pb-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <BrandLogo variant="light" showTagline={true} />
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300/90">{content.footerTagline}</p>
              <a href={buildOnlineStoreUrl('footer_brand')} target="_blank" rel="noopener noreferrer" className="ctwt-pressable mt-6 inline-flex items-center gap-2 rounded-sm border border-white/20 bg-white/5 px-4 py-2.5 font-mono text-xs font-semibold text-white hover:border-[#18D2D9] hover:text-[#18D2D9]">
                <ShoppingBag className="h-4 w-4 text-[#18D2D9]" />
                <span>{ONLINE_STORE_DISPLAY}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="lg:col-span-3">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">{content.footerSolutionsTitle}</h3>
              <ul className="mt-4 grid grid-cols-1 gap-y-2 text-xs text-slate-300">
                {solutions.map((sol) => (
                  <li key={sol.slug}>
                    <a href={getSolutionRouteHref(sol.slug)} onClick={(e) => { e.preventDefault(); onSelectSolution(sol.slug); }} className="transition-colors hover:text-white">
                      {sol.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-2">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">{content.footerCompanyTitle}</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
                <li><a href="#home" onClick={() => onNavigateHome('#home')} className="hover:text-white">{t.nav.home}</a></li>
                <li><a href={getPromotionsRouteHref()} onClick={(e) => { if (onSelectPromotions) { e.preventDefault(); onSelectPromotions(); } else { onNavigateHome('#promotions'); } }} className="hover:text-white">{t.nav.promotions}</a></li>
                <li><a href="#catalogue" onClick={() => onNavigateHome('#catalogue')} className="hover:text-white">{t.nav.catalogue}</a></li>
                <li><a href="#company" onClick={() => onNavigateHome('#company')} className="hover:text-white">{t.nav.company}</a></li>
                <li><a href="#contact" onClick={() => onNavigateHome('#contact')} className="hover:text-white">{t.nav.contact}</a></li>
              </ul>
            </div>
            <div className="lg:col-span-3">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">{directory.branchesTitle}</h3>
              <div className="mt-4 space-y-3 text-xs text-slate-300">
                {directory.branches.map((branch) => (
                  <div key={branch.id}>
                    <p className="font-semibold text-white">{branch.name}</p>
                    <p className="ctwt-selectable text-slate-300/90">{branch.address}</p>
                    <a href={`tel:${branch.phone.replace(/[^+\d]/g, '')}`} className="ctwt-selectable font-mono text-[#18D2D9] hover:underline">{branch.phone}</a>
                  </div>
                ))}
                <div className="border-t border-white/10 pt-2.5 font-mono text-[11px] text-slate-300">
                  <p className="ctwt-selectable">Text: {OFFICIAL_CONTACTS.storeTextPhone} · WA: {OFFICIAL_CONTACTS.whatsappDisplay}</p>
                  <p className="ctwt-selectable">US: {OFFICIAL_CONTACTS.usPhone} · {OFFICIAL_CONTACTS.email}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} {content.footerRights}</p>
            <p className="italic text-slate-400">&ldquo;{t.brandMotto}&rdquo;</p>
          </div>
        </div>
      </footer>
  );
}
