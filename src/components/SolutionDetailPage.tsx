import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  PhoneCall,
  Printer,
} from 'lucide-react';
import {
  SOLUTION_PAGE_UI,
  getAllSolutionsForNav,
  getSolutionDetail,
  getSolutionRouteHref,
  type SolutionHardwareTier,
  type SolutionSlug,
} from '../data/solutionCatalog';
import { useLocale } from '../i18n/LocaleContext';
import { OFFICIAL_CONTACTS } from '../services/formDelivery';
import { BrandLogo } from './BrandLogo';
import { CctvSizingCalculator } from './CctvSizingCalculator';
import { DualWanFailoverDiagram } from './DualWanFailoverDiagram';
import { WirelessCoverageCalculator } from './WirelessCoverageCalculator';
import { SkeletonImage } from './Skeleton';
import { EngineeringBlueprint, getSolutionHeroImageSrc } from './EngineeringBlueprint';
import { SolutionGlyph } from './SolutionGlyph';
import { SpotlightCard } from './SpotlightCard';

const DATASHEET_PRINT_COPY: Record<
  string,
  {
    buttonLabel: string;
    docTag: string;
    hqLabel: string;
    mallLabel: string;
  }
> = {
  en: {
    buttonLabel: 'Download Technical Spec Sheet',
    docTag: 'OFFICIAL ENGINEERING DATASHEET',
    hqLabel: 'Georgetown HQ',
    mallLabel: 'Amazonia Mall',
  },
  fr: {
    buttonLabel: 'Télécharger la Fiche Technique',
    docTag: 'FICHE TECHNIQUE OFFICIELLE',
    hqLabel: 'Siège Georgetown',
    mallLabel: 'Amazonia Mall',
  },
  es: {
    buttonLabel: 'Descargar Ficha Técnica (PDF)',
    docTag: 'FICHA TÉCNICA DE INGENIERÍA',
    hqLabel: 'Sede Georgetown',
    mallLabel: 'Amazonia Mall',
  },
  pt: {
    buttonLabel: 'Baixar Ficha Técnica (PDF)',
    docTag: 'FICHA TÉCNICA DE ENGENHARIA',
    hqLabel: 'Sede Georgetown',
    mallLabel: 'Amazonia Mall',
  },
  zh: {
    buttonLabel: '下载技术规格书 (PDF)',
    docTag: '官方工程技术规格书',
    hqLabel: '乔治敦总部',
    mallLabel: 'Amazonia Mall 门店',
  },
};

interface SolutionDetailPageProps {
  slug: SolutionSlug;
  onBackHome: (sectionHash?: string) => void;
  onRequestQuote?: (slug: SolutionSlug) => void;
  onSelectSolution: (slug: SolutionSlug) => void;
}

function HardwareVisualBanner({
  tier,
  slug,
}: {
  tier: SolutionHardwareTier;
  slug: SolutionSlug;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (tier.imageSrc && !imgFailed) {
    return (
      <div data-no-cursor-aura="true" className="relative aspect-video w-full overflow-hidden bg-[#030D22]">
        <SkeletonImage
          src={tier.imageSrc}
          alt={tier.name}
          skeletonVariant="dark"
          wrapperClassName="h-full w-full"
          onImageError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030D22] via-[#030D22]/15 to-transparent"
        />
        <div className="absolute bottom-3.5 left-4 inline-flex items-center gap-2 rounded-sm border border-[#18D2D9]/45 bg-[#030D22]/80 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#18D2D9] backdrop-blur-xs">
          <Cpu className="h-3.5 w-3.5" />
          <span>{tier.visualCode}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ctwt-hero-backdrop relative flex aspect-video w-full flex-col justify-between overflow-hidden p-6">
      <div
        aria-hidden="true"
        className="ctwt-dotted-grid pointer-events-none absolute inset-0 opacity-35"
      />
      <EngineeringBlueprint
        slug={slug}
        visualCode={tier.visualCode}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-[#18D2D9]/40 bg-[#030D22]/75 text-[#18D2D9] shadow-none backdrop-blur-xs">
          <SolutionGlyph slug={slug} className="h-6 w-6" />
        </span>
        <span className="rounded-sm border border-white/20 bg-[#030D22]/65 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#18D2D9] backdrop-blur-xs">
          {tier.visualCode}
        </span>
      </div>

      <div className="relative z-10 max-w-md">
        <p className="text-xs font-medium text-slate-200/90">{tier.idealFor}</p>
      </div>
    </div>
  );
}

export function SolutionDetailPage({
  slug,
  onBackHome,
  onRequestQuote,
  onSelectSolution,
}: SolutionDetailPageProps) {
  const { locale } = useLocale();
  const detail = getSolutionDetail(locale, slug);
  const ui = SOLUTION_PAGE_UI[locale];
  const navSolutions = getAllSolutionsForNav(locale);
  const printCopy = DATASHEET_PRINT_COPY[locale] ?? DATASHEET_PRINT_COPY.en;

  const handlePrintDatasheet = () => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  };

  return (
    <article className="bg-white text-[#0F172A]" data-solution-detail-page={slug}>
      {/* Print-only executive header */}
      <div
        data-solution-print-header="true"
        className="hidden border-b-2 border-[#030D22] px-6 py-4 print:flex print:items-center print:justify-between"
      >
        <BrandLogo variant="dark" showTagline={false} />
        <div className="text-right">
          <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#0A2B6E] uppercase">
            {printCopy.docTag}
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-slate-600">
            REF: CTWT-{slug.toUpperCase()}
          </p>
        </div>
      </div>
      {/* Deep Navy Architectural Hero — Zero eyebrows, zero numbered headings */}
      <section className="ctwt-hero-backdrop relative overflow-hidden py-16 text-white lg:py-24">
        <div
          aria-hidden="true"
          data-solution-hero-media={slug}
          className="pointer-events-none absolute inset-0 print:hidden"
        >
          <img
            src={getSolutionHeroImageSrc(slug)}
            alt=""
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030D22] via-[#030D22]/85 to-[#030D22]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030D22] via-transparent to-[#030D22]/55" />
        </div>
        <div
          aria-hidden="true"
          className="ctwt-dotted-grid pointer-events-none absolute inset-0 opacity-20"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
          <div
            data-print-hide="true"
            className="flex flex-wrap items-center justify-between gap-3 print:hidden"
          >
            <button
              type="button"
              onClick={() => onBackHome('#home')}
              className="ctwt-pressable inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-white/20 bg-white/8 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xs hover:border-[#18D2D9]/60 hover:bg-white/12"
            >
              <ArrowLeft className="h-4 w-4 text-[#18D2D9]" />
              <span>{ui.backToHome}</span>
            </button>

            <button
              type="button"
              data-solution-print-btn="true"
              onClick={handlePrintDatasheet}
              className="ctwt-pressable inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-[#18D2D9]/50 bg-[#030D22]/80 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xs hover:border-[#18D2D9] hover:bg-[#0A2B6E]"
            >
              <Printer className="h-4 w-4 text-[#18D2D9]" />
              <span>{printCopy.buttonLabel}</span>
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-md border border-[#18D2D9]/45 bg-[#030D22]/70 text-[#18D2D9] shadow-none shadow-[#18D2D9]/15">
                <SolutionGlyph slug={slug} className="h-7 w-7" />
              </div>

              <h1 className="font-display mt-6 text-4xl leading-[1.08] font-bold text-white sm:text-5xl lg:text-6xl">
                {detail.title}
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-200/95 sm:text-lg">
                {detail.lead}
              </p>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300/85">
                {detail.architectureSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  data-solution-quote-cta="true"
                  onClick={() => (onRequestQuote ? onRequestQuote(slug) : onBackHome('#contact'))}
                  className="ctwt-pressable inline-flex cursor-pointer items-center gap-2.5 rounded-sm bg-[#18D2D9] px-6 py-3.5 text-sm font-semibold text-[#030D22] shadow-none shadow-[#18D2D9]/25 hover:bg-[#22e2e9]"
                >
                  <span>{ui.requestDeployment}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href="#comparison-matrix"
                  className="ctwt-pressable inline-flex items-center gap-2 rounded-sm border border-white/25 bg-[#030D22]/45 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-xs hover:border-[#18D2D9]/70"
                >
                  <span>{ui.compareSpecsAnchor}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#18D2D9]" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 lg:col-span-4">
              {detail.keyMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-md border border-white/15 bg-[#030D22]/60 p-4 backdrop-blur-xs"
                >
                  <div className="font-display text-xl font-bold text-[#18D2D9] sm:text-2xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-slate-300">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hardware Sets / Kits & Full Technical Specification Sheets */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#030D22] sm:text-4xl">
            {detail.tiersHeading}
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg">
            {detail.tiersSubheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {detail.tiers.map((tier) => (
            <SpotlightCard
              key={tier.id}
              enableTilt={false}
              className="group flex flex-col overflow-hidden rounded-md border border-slate-200/95 bg-white shadow-none shadow-slate-900/5 hover:border-[#18D2D9]/70"
            >
              <HardwareVisualBanner tier={tier} slug={slug} />

              <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap gap-2">
                    {tier.highlights.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-sm border border-[#0A2B6E]/20 bg-slate-100 px-3 py-1 text-xs font-semibold text-[#0A2B6E]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold text-[#030D22]">
                    {tier.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {tier.tagline}
                  </p>

                  {/* Precision Hardware Spec Sheet */}
                  <dl className="mt-6 divide-y divide-slate-200/80 rounded-md border border-slate-200/90 bg-slate-50/75 px-4 py-2">
                    {tier.specs.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-1 py-2.5 text-xs sm:grid-cols-12 sm:gap-3"
                      >
                        <dt className="font-semibold text-slate-700 sm:col-span-5">
                          {row.label}
                        </dt>
                        <dd className="font-medium text-[#030D22] sm:col-span-7">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                  <span className="text-xs font-medium text-slate-500">
                    {tier.idealFor}
                  </span>
                  <button
                    type="button"
                    data-solution-quote-cta="true"
                  onClick={() => (onRequestQuote ? onRequestQuote(slug) : onBackHome('#contact'))}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#0A2B6E] transition-colors hover:text-[#1D4ED8]"
                  >
                    <span>{ui.requestDeployment}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Side-by-Side Technical Comparison Table */}
      <section
        id="comparison-matrix"
        className="scroll-mt-24 border-y border-slate-200/80 bg-slate-50/90 py-20"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#030D22] sm:text-3xl">
            {ui.comparisonHeading}
          </h2>

          <div className="mt-8 overflow-x-auto rounded-md border border-slate-200 bg-white shadow-none">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#030D22] text-white">
                  <th className="px-5 py-4 text-xs font-semibold tracking-wider uppercase">
                    {ui.comparisonFeatureCol}
                  </th>
                  {detail.comparisonHeaders.map((header) => (
                    <th
                      key={header}
                      className="px-5 py-4 text-xs font-semibold tracking-wider text-[#18D2D9] uppercase"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {detail.comparisonRows.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold text-[#030D22]">
                      {row.feature}
                    </td>
                    {row.values.map((val, idx) => (
                      <td key={`${row.feature}-${idx}`} className="px-5 py-4 text-slate-700">
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Deployment Sectors & CTWT Turnkey Integration Methodology */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <h2 className="font-display text-3xl font-bold text-[#030D22] sm:text-4xl">
          {ui.deploymentsHeading}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {detail.deployments.map((dep) => (
            <SpotlightCard
              key={dep.sector}
              className="rounded-md border border-slate-200/90 bg-white p-7 shadow-none"
            >
              <div className="relative z-10">
                <h3 className="font-display text-xl font-bold text-[#030D22]">
                  {dep.sector}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {dep.description}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                  {dep.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-semibold text-slate-800"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0A2B6E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Turnkey Delivery Flow — Zero numerical prefixes */}
        <div className="mt-20 rounded-md bg-gradient-to-br from-[#030D22] via-[#071A42] to-[#0A2B6E] p-8 text-white sm:p-12">
          <div className="flex items-center gap-3">
            <Layers className="h-6 w-6 text-[#18D2D9]" />
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {ui.workflowHeading}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {detail.workflowSteps.map((step) => (
              <div
                key={step.title}
                className="rounded-md border border-white/15 bg-[#030D22]/55 p-6 backdrop-blur-xs"
              >
                <div className="h-1.5 w-10 rounded-sm bg-[#18D2D9]" />
                <h3 className="font-display mt-4 text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Direct Georgetown HQ Consultation Callout */}
          <div className="mt-10 flex flex-col justify-between gap-6 rounded-md border border-[#18D2D9]/35 bg-[#030D22]/75 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                {ui.consultBannerTitle}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                {ui.consultBannerBody}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="tel:+5922274247"
                className="ctwt-pressable inline-flex items-center gap-2 rounded-sm bg-[#18D2D9] px-5 py-3 text-xs font-bold text-[#030D22] shadow-none shadow-[#18D2D9]/20"
              >
                <PhoneCall className="h-4 w-4" />
                <span>{ui.consultBannerPhoneLabel}</span>
              </a>
            </div>
          </div>
        </div>

        {/* All 10 Solutions Switcher Dock */}
        <div className="mt-16">
          <h3 className="font-display text-lg font-bold text-[#030D22]">
            {ui.exploreOtherSolutions}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {navSolutions.map((item) => {
              const isCurrent = item.slug === slug;
              return (
                <a
                  key={item.slug}
                  href={getSolutionRouteHref(item.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectSolution(item.slug);
                  }}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`ctwt-pressable inline-flex items-center gap-2 rounded-sm border px-4 py-2 text-xs font-semibold transition-all ${
                    isCurrent
                      ? 'border-[#030D22] bg-[#030D22] text-[#18D2D9] shadow-none'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0A2B6E] hover:bg-white hover:text-[#0A2B6E]'
                  }`}
                >
                  <SolutionGlyph slug={item.slug} className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>
          {(slug === 'starlink' || slug === 'networking') && <DualWanFailoverDiagram />}
          {slug === 'cctv' && <CctvSizingCalculator />}
          {(slug === 'wifi' || slug === 'radio') && <WirelessCoverageCalculator mode={slug} />}

      {/* Print-only executive contact footer */}
      <div
        data-solution-print-footer="true"
        className="hidden border-t border-slate-300 px-6 py-4 text-[11px] text-slate-700 print:block"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-bold text-[#030D22]">C T Williams Technologies Inc.</p>
            <p className="mt-0.5">
              {printCopy.hqLabel}: {OFFICIAL_CONTACTS.hqAddress} ({OFFICIAL_CONTACTS.hqPhone})
            </p>
            <p>
              {printCopy.mallLabel}: {OFFICIAL_CONTACTS.mallAddress} ({OFFICIAL_CONTACTS.mallPhone})
            </p>
          </div>
          <div className="text-right font-mono">
            <p>{OFFICIAL_CONTACTS.email}</p>
            <p>WhatsApp: {OFFICIAL_CONTACTS.whatsappDisplay}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
