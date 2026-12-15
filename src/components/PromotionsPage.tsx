import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, ArrowUpRight, Building2, Check, CheckCircle2, ExternalLink, Mail, MessageCircle, Phone, Send, ShieldCheck, ShoppingBag } from 'lucide-react';
import { BRANCH_DIRECTORY } from '../data/branchDirectory';
import { CORPORATE_CONTENT } from '../data/corporateContent';
import {
  ONLINE_STORE_DISPLAY,
  STORE_SHOWCASE_CONTENT,
  buildOnlineStoreUrl,
} from '../data/promotionsAndStoreData';
import {
  buildPromotionInquiry,
  classifyPromotionBundle,
  getPromotionCooldownNotice,
  getPromotionsPageCopy,
  resolvePromotionBundleVisual,
  type PromotionCategoryFilter,
} from '../data/promotionsPageCopy';
import { getAllSolutionsForNav, getSolutionRouteHref, type SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import {
  OFFICIAL_CONTACTS,
  buildMailtoUrl,
  buildWhatsAppUrl,
  deliverFormPayload,
} from '../services/formDelivery';
import { EngineeringVisualBanner } from './EngineeringBlueprint';

interface PromotionsPageProps {
  onSelectSolution: (slug: SolutionSlug) => void;
  onNavigateHome: (sectionHash?: string) => void;
}

interface QuoteState {
  mode: 'webhook' | 'manual';
  referenceId: string | null;
}

export function PromotionsPage({ onSelectSolution, onNavigateHome }: PromotionsPageProps) {
  const { locale } = useLocale();
  const ui = getPromotionsPageCopy(locale);
  const corporate = CORPORATE_CONTENT[locale];
  const storeData = STORE_SHOWCASE_CONTENT[locale];
  const directory = BRANCH_DIRECTORY[locale];
  const solutions = getAllSolutionsForNav(locale);
  const bundles = storeData.promotions;

  const [category, setCategory] = useState<PromotionCategoryFilter>('all');
  const [selectedBundleId, setSelectedBundleId] = useState<string>(() => bundles[0]?.id ?? '');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [quoteState, setQuoteState] = useState<QuoteState | null>(null);

  const filteredBundles = bundles.filter((item) => {
    if (category === 'all') return true;
    return classifyPromotionBundle(item) === category;
  });

  const activeBundle = bundles.find((b) => b.id === selectedBundleId) ?? bundles[0];
  const activeBundleTitle = activeBundle ? activeBundle.title : 'General Promotion Inquiry';
  const activeBundleVisual = resolvePromotionBundleVisual(activeBundle?.id ?? '');
  const cleanName = fullName.trim();
  const cleanEmail = email.trim();
  const inquiry = buildPromotionInquiry({
    bundleTitle: activeBundleTitle,
    fullName,
    email,
    phone,
    company,
    notes,
  });

  const handleSelectBundleForQuote = (bundleId: string) => {
    setSelectedBundleId(bundleId);
    setQuoteState(null);
    const target = document.getElementById('promotion-quote');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!cleanName || !cleanEmail) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const result = await deliverFormPayload(
        'contact',
        {
          fullName: cleanName,
          email: cleanEmail,
          phone: phone.trim(),
          solution: activeBundleVisual.slug,
          message: inquiry.webhookMessage,
          locale,
        },
        { honeypot: websiteTrap, cooldownScope: 'promotions' }
      );
      if (result.deliveredVia === 'blocked') {
        if (result.blockedReason === 'cooldown') {
          setErrorMsg(getPromotionCooldownNotice(locale));
        }
        return;
      }
      setQuoteState({ mode: result.deliveredVia, referenceId: result.referenceId });
    } catch {
      setErrorMsg(directory.deliveryErrorLabel);
    } finally {
      setSubmitting(false);
    }
  };

  const filterTabs: Array<{ key: PromotionCategoryFilter; label: string; count: number }> = [
    { key: 'all', label: ui.filterAll, count: bundles.length },
    {
      key: 'connectivity',
      label: ui.filterConnectivity,
      count: bundles.filter((item) => classifyPromotionBundle(item) === 'connectivity').length,
    },
    {
      key: 'security',
      label: ui.filterSecurity,
      count: bundles.filter((item) => classifyPromotionBundle(item) === 'security').length,
    },
    {
      key: 'networking',
      label: ui.filterNetworking,
      count: bundles.filter((item) => classifyPromotionBundle(item) === 'networking').length,
    },
  ];

  return (
    <div data-promotions-page="true" className="bg-white text-[#030D22]">
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-slate-600">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('#home');
              }}
              className="hover:text-[#0A2B6E]"
            >
              {ui.breadcrumbHome}
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#030D22]">{ui.breadcrumbCurrent}</span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigateHome('#home')}
            className="ctwt-pressable inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#030D22] hover:border-[#0A2B6E] hover:text-[#0A2B6E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{ui.backLabel}</span>
          </button>
        </div>
      </div>

      <section className="ctwt-hero-backdrop border-b border-slate-800 bg-[#030D22] py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-block border-l-2 border-[#18D2D9] pl-3 font-mono text-xs font-semibold tracking-wider text-[#18D2D9] uppercase">
            {ui.statusTag}
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem]">
            {ui.heroTitle}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {ui.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#promotion-quote"
              className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-white px-6 py-3 text-sm font-semibold text-[#030D22] hover:bg-slate-100"
            >
              <span>{ui.primaryCta}</span>
              <ArrowRight className="h-4 w-4 text-[#0A2B6E]" />
            </a>
            <a
              href={buildOnlineStoreUrl('promotions_hero', locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:border-white"
            >
              <ShoppingBag className="h-4 w-4 text-[#18D2D9]" />
              <span>{ui.secondaryCta}</span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-300" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {ui.pillars.map((pillar) => (
              <div key={pillar} className="py-4 font-mono text-xs font-medium text-slate-200 md:px-6 md:first:pl-0 md:last:pr-0">
                {pillar}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="ctwt-no-scrollbar flex w-full flex-nowrap items-center gap-2 overflow-x-auto sm:w-auto sm:flex-wrap">
              {filterTabs.map((tab) => {
                const active = category === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setCategory(tab.key)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'ctwt-pressable min-h-[40px] shrink-0 cursor-pointer rounded-sm bg-[#030D22] px-4 py-2 font-mono text-xs font-semibold text-white'
                        : 'ctwt-pressable min-h-[40px] shrink-0 cursor-pointer rounded-sm border border-slate-200 bg-slate-50 px-4 py-2 font-mono text-xs font-medium text-slate-700 hover:border-[#0A2B6E]'
                    }
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-xs text-slate-500">
              {filteredBundles.length} / {bundles.length}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {filteredBundles.map((bundle, idx) => {
              const highlights: readonly string[] = bundle.deliverables ?? [];
              const visual = resolvePromotionBundleVisual(bundle.id);
              return (
                <article
                  key={bundle.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-md border border-slate-200 bg-white transition-colors duration-150 hover:border-[#0A2B6E]"
                >
                  <div>
                    <EngineeringVisualBanner
                      slug={visual.slug}
                      visualCode={visual.visualCode}
                      imageSrc={visual.imageSrc}
                      imageAlt={bundle.title}
                      topLeftBadge={`${ui.campaignPrefix} ${String(idx + 1).padStart(2, '0')}`}
                      dataPromoVisual={bundle.id}
                    />

                    <div className="p-6 sm:p-7">
                      <h2 className="font-display mt-1.5 text-xl font-bold text-[#030D22]">{bundle.title}</h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{bundle.summary}</p>

                      {highlights.length > 0 && (
                        <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                          {highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A2B6E]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-slate-200 bg-slate-50/70 p-5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => handleSelectBundleForQuote(bundle.id)}
                      className="ctwt-pressable inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#030D22] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0A2B6E]"
                    >
                      <span>{ui.reserveOfferCta}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={buildWhatsAppUrl('Hello CT Williams Engineering, I would like details on promotion: ' + bundle.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ctwt-pressable inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#030D22] hover:border-[#0A2B6E]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#0A2B6E]" />
                      <span>{ui.whatsappOfferCta}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[#030D22] sm:text-3xl">{ui.tiersHeading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{ui.tiersSubheading}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 border border-slate-200 bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {ui.tiers.map((tier) => (
              <div key={tier.code} className="p-7">
                <span className="font-mono text-xs font-semibold text-[#0A2B6E]">{tier.code}</span>
                <h3 className="font-display mt-2 text-lg font-bold text-[#030D22]">{tier.name}</h3>
                <dl className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] text-slate-400 uppercase">{ui.tierLabels.scope}</dt>
                    <dd className="mt-0.5 font-semibold text-slate-800">{tier.scope}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-slate-400 uppercase">{ui.tierLabels.warranty}</dt>
                    <dd className="mt-0.5 text-slate-700">{tier.warranty}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-slate-400 uppercase">{ui.tierLabels.engineering}</dt>
                    <dd className="mt-0.5 text-slate-700">{tier.engineering}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-slate-400 uppercase">{ui.tierLabels.fulfillment}</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#0A2B6E]">{tier.turnaround}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="promotion-quote" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#030D22] sm:text-3xl">{ui.formHeading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{ui.formSubheading}</p>
              </div>

              <div className="rounded-md border border-slate-200 bg-slate-50 p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#030D22]">
                  <ShieldCheck className="h-4 w-4 text-[#0A2B6E]" />
                  <span>{ui.storeBannerTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{ui.storeBannerBody}</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={buildOnlineStoreUrl('promotions_card', locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ctwt-pressable inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#0A2B6E] px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-[#030D22]"
                  >
                    <span>{ONLINE_STORE_DISPLAY}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={'tel:+' + OFFICIAL_CONTACTS.whatsappDigits}
                    className="ctwt-pressable inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-semibold text-[#030D22] hover:border-[#0A2B6E]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0A2B6E]" />
                    <span>{OFFICIAL_CONTACTS.whatsappDisplay}</span>
                  </a>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  {ui.relatedSolutionsTitle}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {solutions.map((sol) => (
                    <a
                      key={sol.slug}
                      href={getSolutionRouteHref(sol.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectSolution(sol.slug);
                      }}
                      className="rounded-sm border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0A2B6E] hover:text-[#0A2B6E]"
                    >
                      {sol.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-md border border-slate-200 bg-slate-50/70 p-6 sm:p-9 lg:col-span-7">
              {quoteState ? (
                <div role="status" className="rounded-md border border-slate-800 bg-[#030D22] p-7 text-white">
                  {quoteState.mode === 'webhook' ? (
                    <CheckCircle2 className="h-7 w-7 text-[#18D2D9]" />
                  ) : (
                    <AlertCircle className="h-7 w-7 text-amber-400" />
                  )}
                  <h3 className="font-display mt-3.5 text-lg font-bold">
                    {quoteState.mode === 'webhook' ? corporate.quoteSuccessTitle : directory.manualDispatchTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {quoteState.mode === 'webhook' ? corporate.quoteSuccessBody : directory.manualDispatchBody}
                  </p>
                  {quoteState.referenceId && (
                    <p className="mt-2 font-mono text-xs text-[#18D2D9]">{quoteState.referenceId}</p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(inquiry.summary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ctwt-pressable inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-xs font-semibold text-[#030D22] hover:bg-slate-100"
                    >
                      <MessageCircle className="h-4 w-4 text-[#0A2B6E]" />
                      <span>{directory.whatsappFallbackCta}</span>
                    </a>
                    <a
                      href={buildMailtoUrl(inquiry.mailSubject, inquiry.summary)}
                      className="ctwt-pressable inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:border-white"
                    >
                      <Mail className="h-4 w-4 text-slate-300" />
                      <span>{directory.emailFallbackCta}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div aria-hidden="true" className="hidden">
                    <label htmlFor="ctwt-promo-website">Website</label>
                    <input
                      id="ctwt-promo-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteTrap}
                      onChange={(e) => setWebsiteTrap(e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="ctwt-promo-bundle" className="block text-xs font-semibold text-slate-700">
                      {ui.bundleSelectLabel}
                    </label>
                    <select
                      id="ctwt-promo-bundle"
                      value={selectedBundleId}
                      onChange={(e) => setSelectedBundleId(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#030D22] outline-none focus:border-[#0A2B6E]"
                    >
                      {bundles.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ctwt-promo-name" className="block text-xs font-semibold text-slate-700">
                        {ui.nameLabel}
                      </label>
                      <input
                        id="ctwt-promo-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ctwt-promo-email" className="block text-xs font-semibold text-slate-700">
                        {ui.emailLabel}
                      </label>
                      <input
                        id="ctwt-promo-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ctwt-promo-phone" className="block text-xs font-semibold text-slate-700">
                        {ui.phoneLabel}
                      </label>
                      <input
                        id="ctwt-promo-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ctwt-promo-company" className="block text-xs font-semibold text-slate-700">
                        {ui.companyLabel}
                      </label>
                      <div className="relative mt-1.5">
                        <Building2 className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
                        <input
                          id="ctwt-promo-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full rounded-sm border border-slate-300 bg-white py-2.5 pr-3.5 pl-9 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ctwt-promo-notes" className="block text-xs font-semibold text-slate-700">
                      {ui.notesLabel}
                    </label>
                    <textarea
                      id="ctwt-promo-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="rounded-sm border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="ctwt-pressable inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#030D22] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A2B6E] disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? directory.sendingLabel : ui.submitCta}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
