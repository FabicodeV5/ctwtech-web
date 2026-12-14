import { MessageCircle } from 'lucide-react';
import { SOLUTION_NAV_LABELS, type SolutionSlug } from '../data/solutionRoutes';
import type { Locale } from '../i18n/translations';
import { useLocale } from '../i18n/LocaleContext';
import { buildWhatsAppUrl } from '../services/formDelivery';

interface WhatsAppWidgetProps {
  activeSolution?: SolutionSlug | null;
  promotionsActive?: boolean;
}

const LABELS: Record<
  Locale,
  { cta: string; generalMsg: string; solutionPrefix: string; promotionsMsg: string }
> = {
  en: {
    cta: 'WhatsApp Engineering',
    generalMsg: 'Hello CT Williams Technologies, I would like a technical consultation or quote.',
    solutionPrefix: 'Hello CT Williams Technologies, I would like specs and a quote for',
    promotionsMsg:
      'Hello CT Williams Technologies, I would like details and availability on your current enterprise promotions.',
  },
  es: {
    cta: 'WhatsApp Ingeniería',
    generalMsg: 'Hola CT Williams Technologies, deseo una asesoría técnica o cotización.',
    solutionPrefix: 'Hola CT Williams Technologies, deseo información y cotización sobre',
    promotionsMsg:
      'Hola CT Williams Technologies, deseo información y disponibilidad sobre las promociones vigentes.',
  },
  fr: {
    cta: 'WhatsApp Ingénierie',
    generalMsg:
      'Bonjour CT Williams Technologies, je souhaite une consultation technique ou un devis.',
    solutionPrefix: 'Bonjour CT Williams Technologies, je souhaite un devis concernant',
    promotionsMsg:
      'Bonjour CT Williams Technologies, je souhaite connaître les disponibilités de vos promotions en cours.',
  },
  pt: {
    cta: 'WhatsApp Engenharia',
    generalMsg:
      'Olá CT Williams Technologies, gostaria de uma consultoria técnica ou orçamento.',
    solutionPrefix: 'Olá CT Williams Technologies, gostaria de informações e orçamento para',
    promotionsMsg:
      'Olá CT Williams Technologies, gostaria de detalhes e disponibilidade sobre as promoções vigentes.',
  },
  zh: {
    cta: 'WhatsApp 工程咨询',
    generalMsg: '您好 CT Williams Technologies，我想咨询技术方案与报价。',
    solutionPrefix: '您好 CT Williams Technologies，我想咨询以下方案的规格与报价：',
    promotionsMsg: '您好 CT Williams Technologies，我想咨询当前企业促销套餐的详情与库存情况。',
  },
};

export function WhatsAppWidget({
  activeSolution = null,
  promotionsActive = false,
}: WhatsAppWidgetProps) {
  const { locale } = useLocale();
  const copy = LABELS[locale];
  const message = activeSolution
    ? `${copy.solutionPrefix} ${SOLUTION_NAV_LABELS[locale][activeSolution]}.`
    : promotionsActive
      ? copy.promotionsMsg
      : copy.generalMsg;

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.cta}
      className="ctwt-pressable fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-sm border border-[#18D2D9]/45 bg-[#030D22]/95 min-h-[44px] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs font-semibold text-white shadow-md shadow-slate-900/20 shadow-[#030D22]/30 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#18D2D9] hover:bg-[#0A2B6E]"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full rounded-sm bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-sm bg-emerald-400" />
      </span>
      <MessageCircle className="h-4 w-4 text-[#18D2D9]" />
      <span className="hidden sm:inline">{copy.cta}</span>
    </a>
  );
}
