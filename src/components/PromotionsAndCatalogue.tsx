import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileText,
  ShoppingBag,
} from 'lucide-react';
import {
  COMPANY_PROFILE_URL,
  ONLINE_STORE_DISPLAY,
  ONLINE_STORE_URL,
  STORE_SHOWCASE_CONTENT,
} from '../data/promotionsAndStoreData';
import type { SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { SolutionGlyph } from './SolutionGlyph';
import { SpotlightCard } from './SpotlightCard';

interface PromotionsAndCatalogueProps {
  onSelectSolution: (slug: SolutionSlug) => void;
}

const QR_MATRIX: readonly string[] = [
  '11111110101101111111',
  '10000010011001000001',
  '10111010110101011101',
  '10111010010101011101',
  '10111010101101011101',
  '10000010110001000001',
  '11111110101011111111',
  '00000000110100000000',
  '11011011001110110110',
  '01100101101001011001',
  '10111010110110101110',
  '00101101001101010011',
  '00000000101101101010',
  '11111110110010110101',
  '10000010011101001110',
  '10111010100110110011',
  '10111010111001011100',
  '10111010010110100111',
  '10000010101101011001',
  '11111110110100110111',
];

function StoreQrGraphic({ ariaLabel }: { ariaLabel: string }) {
  return (
    <svg
      role="img"
      aria-label={ariaLabel}
      viewBox="0 0 24 24"
      className="h-36 w-36 rounded-2xl bg-white p-3 shadow-lg"
    >
      <rect x="0" y="0" width="24" height="24" rx="2" fill="#FFFFFF" />
      {QR_MATRIX.map((row, y) =>
        row.split('').map((cell, x) =>
          cell === '1' ? (
            <rect key={`${x}-${y}`} x={x + 2} y={y + 2} width="0.92" height="0.92" rx="0.18" fill="#030D22" />
          ) : null
        )
      )}
      <rect x="10.2" y="10.2" width="3.6" height="3.6" rx="0.8" fill="#0A2B6E" />
      <circle cx="12" cy="12" r="0.95" fill="#18D2D9" />
    </svg>
  );
}

export function PromotionsAndCatalogue({ onSelectSolution }: PromotionsAndCatalogueProps) {
  const { locale } = useLocale();
  const content = STORE_SHOWCASE_CONTENT[locale];

  return (
    <div className="bg-white">
      <section id="promotions" className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50/75 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#030D22] sm:text-4xl lg:text-5xl">
                {content.promotionsHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {content.promotionsSubheading}
              </p>
            </div>
            <a
              href={ONLINE_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ctwt-pressable inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#0A2B6E]/25 bg-white px-5 py-3 text-xs font-bold tracking-wide text-[#0A2B6E] shadow-xs transition-colors hover:border-[#0A2B6E] hover:bg-[#030D22] hover:text-white lg:self-auto"
            >
              <ShoppingBag className="h-4 w-4 text-[#18D2D9]" />
              <span>{ONLINE_STORE_DISPLAY}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {content.promotions.map((promo) => (
              <SpotlightCard
                key={promo.id}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/95 bg-white p-7 shadow-sm hover:border-[#18D2D9]/65 hover:shadow-xl hover:shadow-[#0A2B6E]/8"
              >
                <div className="relative z-10">
                  <button
                    type="button"
                    onClick={() => onSelectSolution(promo.solutionSlug)}
                    className="ctwt-pressable inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-[#0A2B6E] transition-colors group-hover:border-[#0A2B6E] group-hover:bg-[#030D22] group-hover:text-[#18D2D9]"
                  >
                    <SolutionGlyph slug={promo.solutionSlug} className="h-6 w-6" />
                  </button>
                  <h3 className="font-display mt-6 text-xl font-bold text-[#030D22]">{promo.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{promo.summary}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                    {promo.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0A2B6E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-8 flex flex-col gap-2.5 border-t border-slate-200/75 pt-5">
                  <a
                    href={ONLINE_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ctwt-pressable inline-flex items-center justify-center gap-2 rounded-full bg-[#030D22] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#0A2B6E]"
                  >
                    <ShoppingBag className="h-4 w-4 text-[#18D2D9]" />
                    <span>{promo.storeCta}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#18D2D9]" />
                  </a>
                  <a
                    href="#contact"
                    className="ctwt-pressable inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50/80 px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0A2B6E]/40 hover:bg-white hover:text-[#0A2B6E]"
                  >
                    <span>{promo.quoteCta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section id="catalogue" className="scroll-mt-24 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="ctwt-hero-backdrop relative overflow-hidden rounded-[2.25rem] p-8 text-white shadow-2xl shadow-[#030D22]/25 sm:p-12 lg:p-16">
            <div aria-hidden="true" className="ctwt-dotted-grid pointer-events-none absolute inset-0 opacity-25" />
            <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="font-display text-3xl leading-[1.1] font-bold text-white sm:text-4xl lg:text-5xl">
                  {content.storeHeading}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200/95 sm:text-lg">
                  {content.storeSubheading}
                </p>
                <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-300/85">
                  {content.storeDescription}
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {content.storeHighlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full border border-[#18D2D9]/35 bg-[#030D22]/55 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href={ONLINE_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ctwt-pressable inline-flex items-center gap-2.5 rounded-full bg-[#18D2D9] px-7 py-4 text-sm font-bold text-[#030D22] shadow-lg shadow-[#18D2D9]/25 hover:bg-[#22e2e9]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{content.visitStoreCta}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={COMPANY_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ctwt-pressable inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030D22]/45 px-6 py-4 text-sm font-semibold text-white backdrop-blur-md hover:border-[#18D2D9]/70 hover:bg-[#030D22]/70"
                  >
                    <FileText className="h-4 w-4 text-[#18D2D9]" />
                    <span>{content.downloadProfileCta}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#18D2D9]" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center lg:col-span-4">
                <a
                  href={ONLINE_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center rounded-3xl border border-white/15 bg-[#030D22]/70 p-6 text-center backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 hover:border-[#18D2D9]/60"
                >
                  <StoreQrGraphic ariaLabel={content.qrAriaLabel} />
                  <span className="font-display mt-4 text-sm font-bold tracking-wide text-[#18D2D9]">
                    {ONLINE_STORE_DISPLAY}
                  </span>
                  <span className="mt-1.5 max-w-[14rem] text-xs leading-relaxed text-slate-300">
                    {content.qrCaption}
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-24">
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#030D22] sm:text-3xl">
                {content.partnersHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {content.partnersSubheading}
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {content.partners.map((brand) => (
                <SpotlightCard
                  key={brand}
                  enableTilt={false}
                  className="flex items-center justify-center gap-2.5 rounded-2xl border border-slate-200/90 bg-slate-50/70 px-5 py-6 text-center shadow-2xs"
                >
                  <Building2 className="relative z-10 h-4 w-4 shrink-0 text-[#0A2B6E]" />
                  <span className="font-display relative z-10 text-sm font-bold tracking-tight text-[#030D22]">
                    {brand}
                  </span>
                </SpotlightCard>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">{content.trademarkNote}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
