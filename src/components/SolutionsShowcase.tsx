import { ArrowUpRight } from 'lucide-react';
import {
  SOLUTION_PAGE_UI,
  getSolutionRouteHref,
  type SolutionSlug,
} from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import type { SolutionStageKey } from '../motion/scrollVideoController';
import { withBaseUrl } from '../utils/assetUrl';
import { EngineeringVisualBanner, getDefaultVisualCodeForSlug } from './EngineeringBlueprint';
import { SkeletonImage } from './Skeleton';
import { SolutionGlyph } from './SolutionGlyph';
import { SpotlightCard } from './SpotlightCard';

const PRIMARY_KEYS: SolutionStageKey[] = [
  'starlink',
  'cctv',
  'networking',
  'air-conditioning',
  'automatic-doors',
  'access-control',
];

const PRIMARY_PHOTO_BY_KEY: Record<SolutionStageKey, string> = {
  starlink: withBaseUrl('/media/heroes/starlink.webp'),
  cctv: withBaseUrl('/media/heroes/cctv.webp'),
  networking: withBaseUrl('/media/heroes/networking.webp'),
  'air-conditioning': withBaseUrl('/media/heroes/air-conditioning.webp'),
  'automatic-doors': withBaseUrl('/media/heroes/automatic-doors.webp'),
  'access-control': withBaseUrl('/media/heroes/access-control.webp'),
};

interface SolutionsShowcaseProps {
  onSelectSolution: (slug: SolutionSlug) => void;
}

export function SolutionsShowcase({ onSelectSolution }: SolutionsShowcaseProps) {
  const { locale, t } = useLocale();
  const uiText = SOLUTION_PAGE_UI[locale];

  return (
    <section id="solutions" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#030D22] sm:text-4xl lg:text-5xl">
            {t.solutionsSection.primaryHeading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t.solutionsSection.primarySubheading}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRIMARY_KEYS.map((key) => {
            const item = t.hero.solutions[key];
            const photoSrc = PRIMARY_PHOTO_BY_KEY[key];
            const visualCode = getDefaultVisualCodeForSlug(item.key);
            return (
              <SpotlightCard
                key={item.key}
                id={item.key}
                onClick={() => onSelectSolution(item.key)}
                role="link"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSolution(item.key);
                  }
                }}
                className="group cursor-pointer scroll-mt-24 overflow-hidden rounded-md border border-slate-200/90 bg-slate-50/70 shadow-none hover:border-[#18D2D9]/60 hover:bg-white"
              >
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <EngineeringVisualBanner
                      slug={item.key}
                      visualCode={visualCode}
                      imageSrc={photoSrc}
                      imageAlt={item.title}
                      dataPrimaryCardVisual={item.key}
                      borderClassName="border-b border-slate-200/80"
                    />

                    <div className="p-7 pb-0">
                      <h3 className="font-display text-xl font-bold text-[#030D22]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {item.summary}
                      </p>

                      <ul className="mt-6 flex flex-wrap gap-2">
                        {item.specs.map((spec) => (
                          <li
                            key={spec}
                            className="rounded-sm border border-slate-200/90 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                          >
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mx-7 mt-8 mb-7 border-t border-slate-200/70 pt-4">
                    <a
                      href={getSolutionRouteHref(item.key)}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onSelectSolution(item.key);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#0A2B6E] transition-colors group-hover:text-[#1D4ED8]"
                    >
                      <span>{uiText.viewFullSpecsCta}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        <div
          id="specialized-systems"
          className="mt-28 scroll-mt-24 rounded-[2rem] bg-gradient-to-br from-[#030D22] via-[#071A42] to-[#0A2B6E] p-8 text-white shadow-2xl shadow-[#030D22]/25 sm:p-12 lg:p-14"
        >
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.solutionsSection.secondaryHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200/90 sm:text-lg">
              {t.solutionsSection.secondarySubheading}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {t.solutionsSection.secondaryItems.map((sec) => (
              <SpotlightCard
                key={sec.key}
                id={sec.key}
                onClick={() => onSelectSolution(sec.key)}
                role="link"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSolution(sec.key);
                  }
                }}
                className="group cursor-pointer overflow-hidden rounded-md border border-white/15 bg-[#030D22]/75 shadow-none"
              >
                <div className="relative z-10 flex h-full flex-col">
                  <div
                    data-no-cursor-aura="true"
                    className="relative aspect-video w-full overflow-hidden bg-[#071A42]"
                  >
                    <SkeletonImage
                      src={sec.imageSrc}
                      alt={sec.imageAlt}
                      loading="lazy"
                      skeletonVariant="dark"
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030D22] via-[#030D22]/20 to-transparent"
                    />
                    <div className="absolute bottom-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#18D2D9]/40 bg-[#030D22]/80 text-[#18D2D9] backdrop-blur-xs">
                      <SolutionGlyph slug={sec.key} className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {sec.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {sec.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap gap-2">
                        {sec.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-sm border border-[#18D2D9]/30 bg-[#18D2D9]/10 px-3 py-1 text-xs font-medium text-[#18D2D9]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <a
                        href={getSolutionRouteHref(sec.key)}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onSelectSolution(sec.key);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-white transition-colors hover:text-[#18D2D9]"
                      >
                        <span>{uiText.viewFullSpecsCta}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#18D2D9]" />
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
