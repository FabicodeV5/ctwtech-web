import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Lock, ShieldAlert, ShoppingBag } from 'lucide-react';
import { CORPORATE_CONTENT } from '../data/corporateContent';
import { ONLINE_STORE_DISPLAY, ONLINE_STORE_URL } from '../data/promotionsAndStoreData';
import {
  getAllSolutionsForNav,
  getSolutionRouteHref,
  type SolutionSlug,
} from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { BrandLogo } from './BrandLogo';

interface SpeakUpAndFooterProps {
  onSelectSolution: (slug: SolutionSlug) => void;
  onNavigateHome: (sectionHash?: string) => void;
}

export function SpeakUpAndFooter({
  onSelectSolution,
  onNavigateHome,
}: SpeakUpAndFooterProps) {
  const { locale, t } = useLocale();
  const content = CORPORATE_CONTENT[locale];
  const solutions = getAllSolutionsForNav(locale);

  const [categoryIdx, setCategoryIdx] = useState(0);
  const [details, setDetails] = useState('');
  const [anonymous, setAnonymous] = useState(true);
  const [reporterContact, setReporterContact] = useState('');
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  const handleReportSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!details.trim()) return;
    const stamp = String(Date.now()).slice(-6);
    setTicketCode(`CTWT-${stamp}`);
  };

  return (
    <>
      <section
        id="speak-up"
        className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50/85 py-24 lg:py-28"
      >
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="rounded-[2rem] border border-slate-200/95 bg-white p-8 shadow-xl shadow-slate-900/5 sm:p-12">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#030D22] text-[#18D2D9]">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-[#030D22] sm:text-3xl lg:text-4xl">
                  {content.speakUpHeading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {content.speakUpSubheading}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A2B6E]">
                  <Lock className="h-3.5 w-3.5 text-[#18D2D9]" />
                  <span>{content.speakUpGuarantee}</span>
                </p>
              </div>
            </div>

            {ticketCode ? (
              <div
                role="status"
                className="mt-8 rounded-3xl border border-[#18D2D9]/50 bg-[#030D22] p-8 text-white"
              >
                <CheckCircle2 className="h-9 w-9 text-[#18D2D9]" />
                <h3 className="font-display mt-4 text-xl font-bold">
                  {content.reportSuccessTitle}
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  {content.reportReferenceLabel}:{' '}
                  <strong className="ctwt-selectable text-[#18D2D9]">{ticketCode}</strong>
                </p>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="mt-8 space-y-5">
                <div>
                  <label htmlFor="ctwt-speakup-category" className="block text-xs font-bold text-slate-700">
                    {content.categoryLabel}
                  </label>
                  <select
                    id="ctwt-speakup-category"
                    value={categoryIdx}
                    onChange={(e) => setCategoryIdx(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-2xl border border-slate-300 bg-slate-50/70 px-4 py-3 text-sm font-medium text-[#030D22] outline-none focus:border-[#0A2B6E] focus:bg-white"
                  >
                    {content.categories.map((cat, idx) => (
                      <option key={cat} value={idx}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="ctwt-speakup-details" className="block text-xs font-bold text-slate-700">
                    {content.reportDetailsLabel}
                  </label>
                  <textarea
                    id="ctwt-speakup-details"
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={content.reportPlaceholder}
                    className="mt-1.5 w-full rounded-2xl border border-slate-300 bg-slate-50/70 px-4 py-3 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E] focus:bg-white"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={anonymous}
                    onChange={(e) => setAnonymous(e.target.checked)}
                    className="h-4 w-4 accent-[#0A2B6E]"
                  />
                  <span>{content.anonymousLabel}</span>
                </label>

                {!anonymous && (
                  <div>
                    <label htmlFor="ctwt-speakup-contact" className="block text-xs font-bold text-slate-700">
                      {content.reporterContactLabel}
                    </label>
                    <input
                      id="ctwt-speakup-contact"
                      type="text"
                      value={reporterContact}
                      onChange={(e) => setReporterContact(e.target.value)}
                      placeholder={content.reporterContactPlaceholder}
                      className="mt-1.5 w-full rounded-2xl border border-slate-300 bg-slate-50/70 px-4 py-3 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E] focus:bg-white"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="ctwt-pressable inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0A2B6E] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#030D22]"
                >
                  <Lock className="h-4 w-4 text-[#18D2D9]" />
                  <span>{content.submitReportCta}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-[#030D22] pt-20 pb-12 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <BrandLogo variant="light" showTagline={true} />
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300/90">
                {content.footerTagline}
              </p>
              <a
                href={ONLINE_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ctwt-pressable mt-6 inline-flex items-center gap-2 rounded-full border border-[#18D2D9]/45 bg-[#0A2B6E]/60 px-5 py-2.5 text-xs font-bold text-[#18D2D9] hover:bg-[#18D2D9] hover:text-[#030D22]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{ONLINE_STORE_DISPLAY}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="lg:col-span-4">
              <h3 className="font-display text-xs font-bold tracking-wider text-[#18D2D9] uppercase">
                {content.footerSolutionsTitle}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-300">
                {solutions.map((sol) => (
                  <li key={sol.slug}>
                    <a
                      href={getSolutionRouteHref(sol.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectSolution(sol.slug);
                      }}
                      className="transition-colors hover:text-[#18D2D9]"
                    >
                      {sol.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-xs font-bold tracking-wider text-[#18D2D9] uppercase">
                {content.footerCompanyTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
                <li>
                  <a href="#home" onClick={() => onNavigateHome('#home')} className="hover:text-[#18D2D9]">
                    {t.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#promotions" onClick={() => onNavigateHome('#promotions')} className="hover:text-[#18D2D9]">
                    {t.nav.promotions}
                  </a>
                </li>
                <li>
                  <a href="#catalogue" onClick={() => onNavigateHome('#catalogue')} className="hover:text-[#18D2D9]">
                    {t.nav.catalogue}
                  </a>
                </li>
                <li>
                  <a href="#company" onClick={() => onNavigateHome('#company')} className="hover:text-[#18D2D9]">
                    {t.nav.company}
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={() => onNavigateHome('#contact')} className="hover:text-[#18D2D9]">
                    {t.nav.contact}
                  </a>
                </li>
                <li>
                  <a href="#speak-up" onClick={() => onNavigateHome('#speak-up')} className="hover:text-[#18D2D9]">
                    {t.nav.speakUp}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-xs font-bold tracking-wider text-[#18D2D9] uppercase">
                {content.footerHeadquartersTitle}
              </h3>
              <p className="ctwt-selectable mt-4 text-xs leading-relaxed text-slate-300">
                {content.hqAddress}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                {content.phones.map((num) => (
                  <li key={num}>
                    <a href={`tel:${num.replace(/[^+\d]/g, '')}`} className="ctwt-selectable hover:text-[#18D2D9]">
                      {num}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} {content.footerRights}</p>
            <p className="italic text-slate-400">&ldquo;{t.brandMotto}&rdquo;</p>
          </div>
        </div>
      </footer>
    </>
  );
}
