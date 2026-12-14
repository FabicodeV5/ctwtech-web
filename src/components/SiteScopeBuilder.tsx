import { useEffect, useState } from 'react';
import { ArrowDownRight, Check, MessageCircle, SlidersHorizontal } from 'lucide-react';
import type { SolutionSlug } from '../data/solutionRoutes';
import {
  SCOPE_SITE_OPTIONS,
  SCOPE_SYSTEM_OPTIONS,
  SCOPE_URGENCY_OPTIONS,
  buildEngineeringScopeBrief,
  getScopeBuilderCopy,
  type ScopeSiteType,
  type ScopeSystemSlug,
  type ScopeUrgency,
} from '../data/siteScopeBuilder';
import { useLocale } from '../i18n/LocaleContext';
import { buildWhatsAppUrl } from '../services/formDelivery';

interface SiteScopeBuilderProps {
  onApplyScope: (scope: { primarySolution: SolutionSlug; brief: string }) => void;
  prefillSystem?: SolutionSlug | null;
  prefillNonce?: number;
}

export function SiteScopeBuilder({
  onApplyScope,
  prefillSystem = null,
  prefillNonce = 0,
}: SiteScopeBuilderProps) {
  const { locale } = useLocale();
  const copy = getScopeBuilderCopy(locale);

  const [siteType, setSiteType] = useState<ScopeSiteType>('corporate');
  const [selectedSystems, setSelectedSystems] = useState<ScopeSystemSlug[]>(['starlink']);
  const [urgency, setUrgency] = useState<ScopeUrgency>('planned');
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    if (!prefillSystem || !prefillNonce) return;
    setSelectedSystems([prefillSystem]);
    setApplied(true);
  }, [prefillSystem, prefillNonce]);

  const toggleSystem = (slug: ScopeSystemSlug) => {
    setApplied(false);
    setSelectedSystems((prev) => {
      if (prev.includes(slug)) {
        return prev.length > 1 ? prev.filter((item) => item !== slug) : prev;
      }
      return [...prev, slug];
    });
  };

  const builtScope = buildEngineeringScopeBrief({
    locale,
    siteType,
    systems: selectedSystems,
    urgency,
  });

  const handleApply = () => {
    onApplyScope(builtScope);
    setApplied(true);
  };

  return (
    <div
      data-site-scope-builder="true"
      className="mt-10 rounded-md border border-slate-200 bg-slate-50/80 p-5 sm:p-7"
    >
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#0A2B6E] uppercase">
            <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
            <span>{copy.heading}</span>
          </div>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
            {copy.subheading}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Step 1: Site Environment */}
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            1 · {copy.stepSiteLabel}
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2">
            {SCOPE_SITE_OPTIONS.map((option) => {
              const active = siteType === option;
              const meta = copy.sites[option];
              return (
                <button
                  key={option}
                  type="button"
                  data-scope-site={option}
                  aria-pressed={active}
                  onClick={() => {
                    setSiteType(option);
                    setApplied(false);
                  }}
                  className={`ctwt-pressable min-h-[44px] cursor-pointer rounded-sm border px-3.5 py-2.5 text-left transition-colors ${
                    active
                      ? 'border-[#0A2B6E] bg-[#030D22] text-white'
                      : 'border-slate-200 bg-white text-[#030D22] hover:border-slate-300'
                  }`}
                >
                  <span className="block text-xs font-semibold">{meta.label}</span>
                  <span
                    className={`mt-0.5 block text-[11px] ${
                      active ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {meta.detail}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Required Systems */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              2 · {copy.stepSystemsLabel}
            </p>
            <span className="text-[11px] text-slate-400">{copy.multiSelectHint}</span>
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2">
            {SCOPE_SYSTEM_OPTIONS.map((slug) => {
              const active = selectedSystems.includes(slug);
              return (
                <button
                  key={slug}
                  type="button"
                  data-scope-system={slug}
                  aria-pressed={active}
                  onClick={() => toggleSystem(slug)}
                  className={`ctwt-pressable flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-sm border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#0A2B6E] bg-[#0A2B6E]/10 text-[#030D22]'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span>{copy.systems[slug]}</span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-xs border ${
                      active
                        ? 'border-[#0A2B6E] bg-[#0A2B6E] text-white'
                        : 'border-slate-300 bg-white text-transparent'
                    }`}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Urgency & Actions */}
        <div className="flex flex-col justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              3 · {copy.stepUrgencyLabel}
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2">
              {SCOPE_URGENCY_OPTIONS.map((option) => {
                const active = urgency === option;
                const meta = copy.urgencies[option];
                return (
                  <button
                    key={option}
                    type="button"
                    data-scope-urgency={option}
                    aria-pressed={active}
                    onClick={() => {
                      setUrgency(option);
                      setApplied(false);
                    }}
                    className={`ctwt-pressable min-h-[44px] cursor-pointer rounded-sm border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? 'border-[#0A2B6E] bg-[#030D22] text-white'
                        : 'border-slate-200 bg-white text-[#030D22] hover:border-slate-300'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{meta.label}</span>
                    <span
                      className={`mt-0.5 block text-[11px] ${
                        active ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {meta.detail}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-sm border border-slate-200 bg-white p-3.5">
            <p className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              {copy.previewLabel}
            </p>
            <pre className="mt-1.5 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-700">
              {builtScope.brief}
            </pre>
            <div className="mt-3.5 flex flex-col gap-2">
              <button
                type="button"
                data-scope-apply="true"
                onClick={handleApply}
                className="ctwt-pressable inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#030D22] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A2B6E]"
              >
                <span>{applied ? copy.appliedBadge : copy.applyToFormCta}</span>
                {applied ? (
                  <Check className="h-3.5 w-3.5 text-[#18D2D9]" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5 text-[#18D2D9]" />
                )}
              </button>
              <a
                data-scope-whatsapp="true"
                href={buildWhatsAppUrl(builtScope.brief)}
                target="_blank"
                rel="noopener noreferrer"
                className="ctwt-pressable inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#030D22] hover:border-[#0A2B6E] hover:text-[#0A2B6E]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#0A2B6E]" />
                <span>{copy.whatsappCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
