import { getPromotionsRouteHref } from '../utils/promotionsRoute';
import { useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, Lock, Mail, Phone, ShieldAlert, ShoppingBag } from 'lucide-react';
import { BRANCH_DIRECTORY } from '../data/branchDirectory';
import { CORPORATE_CONTENT } from '../data/corporateContent';
import { ONLINE_STORE_DISPLAY, buildOnlineStoreUrl } from '../data/promotionsAndStoreData';
import { getAllSolutionsForNav, getSolutionRouteHref, type SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { OFFICIAL_CONTACTS, buildMailtoUrl, deliverFormPayload } from '../services/formDelivery';
import { BrandLogo } from './BrandLogo';

interface SpeakUpAndFooterProps {
  onSelectSolution: (slug: SolutionSlug) => void;
  onNavigateHome: (sectionHash?: string) => void;
  onSelectPromotions?: () => void;
}

interface ReportDeliveryState {
  mode: 'webhook' | 'manual';
  referenceId: string | null;
}

export function SpeakUpAndFooter({ onSelectSolution, onNavigateHome, onSelectPromotions }: SpeakUpAndFooterProps) {
  const { locale, t } = useLocale();
  const content = CORPORATE_CONTENT[locale];
  const directory = BRANCH_DIRECTORY[locale];
  const solutions = getAllSolutionsForNav(locale);

  const [categoryIdx, setCategoryIdx] = useState(0);
  const [details, setDetails] = useState('');
  const [anonymous, setAnonymous] = useState(true);
  const [reporterContact, setReporterContact] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [delivery, setDelivery] = useState<ReportDeliveryState | null>(null);

  const reportBody = `Category: ${content.categories[categoryIdx] ?? 'General'}\nAnonymous: ${anonymous ? 'Yes' : 'No'}\nContact: ${anonymous ? 'Withheld' : reporterContact || 'Not provided'}\nDetails:\n${details}`;

  const handleReportSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!details.trim()) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await deliverFormPayload(
        'speakup',
        {
          category: content.categories[categoryIdx] ?? 'General',
          details,
          anonymous,
          reporterContact: anonymous ? '' : reporterContact,
          locale,
        },
        { honeypot: websiteTrap }
      );
      if (res.deliveredVia === 'blocked') return;
      setDelivery({ mode: res.deliveredVia, referenceId: res.referenceId });
    } catch {
      setErrorMsg(directory.speakUpErrorLabel);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section id="speak-up" className="scroll-mt-24 border-t border-slate-200 bg-slate-50/80 py-24 lg:py-28">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="rounded-md border border-slate-200 border-l-4 border-l-[#0A2B6E] bg-white p-7 sm:p-11">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start">
              <div className="flex items-start gap-3.5">
                <ShieldAlert className="mt-1 h-6 w-6 shrink-0 text-[#0A2B6E]" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#030D22] sm:text-3xl">{content.speakUpHeading}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">{content.speakUpSubheading}</p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A2B6E]">
                    <Lock className="h-3.5 w-3.5" />
                    <span>{content.speakUpGuarantee}</span>
                  </p>
                </div>
              </div>
              <a href={`tel:+${OFFICIAL_CONTACTS.whatsappDigits}`} className="ctwt-selectable inline-flex shrink-0 items-center gap-2.5 self-start rounded-sm border border-slate-300 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#030D22] hover:border-[#0A2B6E]">
                <Phone className="h-4 w-4 text-[#0A2B6E]" />
                <span>
                  <span className="block font-mono text-[10px] font-medium text-slate-500 uppercase">{directory.hotlineBannerLabel}</span>
                  <span className="font-mono text-sm font-bold text-[#030D22]">{OFFICIAL_CONTACTS.whatsappDisplay}</span>
                </span>
              </a>
            </div>

            {delivery ? (
              <div role="status" className="mt-7 rounded-md border border-slate-800 bg-[#030D22] p-7 text-white">
                {delivery.mode === 'webhook' ? (
                  <>
                    <CheckCircle2 className="h-7 w-7 text-[#18D2D9]" />
                    <h3 className="font-display mt-3.5 text-lg font-bold">{content.reportSuccessTitle}</h3>
                    {delivery.referenceId && (
                      <p className="mt-2 text-sm text-slate-300">
                        {content.reportReferenceLabel}:{' '}
                        <strong className="ctwt-selectable font-mono text-[#18D2D9]">{delivery.referenceId}</strong>
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-7 w-7 text-amber-400" />
                    <h3 className="font-display mt-3.5 text-lg font-bold">{directory.speakUpManualTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{directory.speakUpManualBody}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a href={`tel:+${OFFICIAL_CONTACTS.whatsappDigits}`} className="ctwt-pressable inline-flex items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-xs font-semibold text-[#030D22] hover:bg-slate-100">
                        <Phone className="h-4 w-4 text-[#0A2B6E]" />
                        <span className="font-mono">{OFFICIAL_CONTACTS.whatsappDisplay}</span>
                      </a>
                      <a href={buildMailtoUrl('Confidential Speak Up Report', reportBody)} className="ctwt-pressable inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:border-white">
                        <Mail className="h-4 w-4 text-slate-300" />
                        <span>{directory.emailFallbackCta}</span>
                      </a>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="mt-7 space-y-5">
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="ctwt-speakup-website">Website</label>
                  <input id="ctwt-speakup-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={websiteTrap} onChange={(e) => setWebsiteTrap(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="ctwt-speakup-category" className="block text-xs font-semibold text-slate-700">{content.categoryLabel}</label>
                  <select id="ctwt-speakup-category" value={categoryIdx} onChange={(e) => setCategoryIdx(Number(e.target.value))} className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#030D22] outline-none focus:border-[#0A2B6E]">
                    {content.categories.map((cat, idx) => (<option key={cat} value={idx}>{cat}</option>))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ctwt-speakup-details" className="block text-xs font-semibold text-slate-700">{content.reportDetailsLabel}</label>
                  <textarea id="ctwt-speakup-details" rows={4} required value={details} onChange={(e) => setDetails(e.target.value)} placeholder={content.reportPlaceholder} className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]" />
                </div>
                <label className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-700">
                  <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="h-4 w-4 accent-[#0A2B6E]" />
                  <span>{content.anonymousLabel}</span>
                </label>
                {!anonymous && (
                  <div>
                    <label htmlFor="ctwt-speakup-contact" className="block text-xs font-semibold text-slate-700">{content.reporterContactLabel}</label>
                    <input id="ctwt-speakup-contact" type="text" value={reporterContact} onChange={(e) => setReporterContact(e.target.value)} placeholder={content.reporterContactPlaceholder} className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]" />
                  </div>
                )}
                {errorMsg && (<p role="alert" className="rounded-sm border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">{errorMsg}</p>)}
                <button type="submit" disabled={submitting} className="ctwt-pressable inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#0A2B6E] px-6 py-3 sm:w-auto text-sm font-semibold text-white transition-colors hover:bg-[#030D22] disabled:opacity-60">
                  <Lock className="h-4 w-4" />
                  <span>{submitting ? directory.sendingLabel : content.submitReportCta}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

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
                <li><a href="#speak-up" onClick={() => onNavigateHome('#speak-up')} className="hover:text-white">{t.nav.speakUp}</a></li>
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
    </>
  );
}
