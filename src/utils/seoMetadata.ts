import { SOLUTION_NAV_LABELS, type SolutionSlug } from '../data/solutionRoutes';
import type { Locale } from '../i18n/translations';

export const SITE_ORIGIN = 'https://www.ctwtech.com';

export interface PageSeoInput {
  locale: Locale;
  activeSolution: SolutionSlug | null;
  promotionsActive: boolean;
}

export interface PageSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
}

const HOME_SEO: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'CT Williams Technologies Inc. | Enterprise Engineering & ICT Solutions in Guyana',
    description:
      'Authorized Starlink, IP CCTV, enterprise networking, HVAC, access control, PBX, and radio engineering across Guyana. Georgetown HQ & Amazonia Mall.',
  },
  es: {
    title: 'CT Williams Technologies Inc. | Ingeniería Empresarial y Soluciones TIC en Guyana',
    description:
      'Starlink autorizado, CCTV IP, redes empresariales, HVAC, control de acceso, telefonía IP PBX y radiocomunicación en Guyana. Sede Georgetown y Amazonia Mall.',
  },
  fr: {
    title: 'CT Williams Technologies Inc. | Ingénierie & Solutions TIC Entreprise au Guyana',
    description:
      'Starlink agréé, vidéosurveillance CCTV IP, réseaux fibre, HVAC, contrôle d’accès, téléphonie PBX et radiocommunication au Guyana.',
  },
  pt: {
    title: 'CT Williams Technologies Inc. | Engenharia Corporativa e Soluções de TIC na Guiana',
    description:
      'Starlink autorizado, CFTV IP, redes corporativas, HVAC, controle de acesso, telefonia IP PBX e radiocomunicação na Guiana.',
  },
  zh: {
    title: 'CT Williams Technologies Inc. | 圭亚那企业工程与 ICT 基础设施解决方案',
    description:
      '提供圭亚那原厂授权 Starlink 卫星通信、IP CCTV 监控、企业网络、商用空调、门禁考勤与无线对讲工程交付。',
  },
};

const PROMOTIONS_SEO: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Enterprise Technology Promotions & Hardware Bundles | CT Williams Technologies',
    description:
      'Active commercial hardware bundles, turnkey deployment packages, and instant stock deals in Guyana from Georgetown HQ and Amazonia Mall.',
  },
  es: {
    title: 'Promociones Tecnológicas y Paquetes Corporativos | CT Williams Technologies',
    description:
      'Campañas activas de paquetes llave en mano, hardware empresarial con garantía oficial y entrega en Georgetown HQ y Amazonia Mall.',
  },
  fr: {
    title: 'Promotions Technologiques & Packs Entreprise | CT Williams Technologies',
    description:
      'Offres commerciales actives, packs matériels clés en main et disponibilité immédiate au Guyana.',
  },
  pt: {
    title: 'Promoções Tecnológicas e Pacotes Corporativos | CT Williams Technologies',
    description:
      'Campanhas ativas com pacotes prontos para operar, garantia oficial de fabricante e entrega em Georgetown e Amazonia Mall.',
  },
  zh: {
    title: '企业科技促销套餐与现货优惠 | CT Williams Technologies',
    description:
      '圭亚那企业硬件交钥匙优惠套餐，原厂质保，支持乔治敦总部与 Amazonia Mall 门店提货交付。',
  },
};

const SOLUTION_DESC_TEMPLATE: Record<Locale, (label: string) => string> = {
  en: (label) =>
    `${label} engineering, authorized hardware supply, turnkey installation, and local technical support in Guyana by CT Williams Technologies Inc.`,
  es: (label) =>
    `Ingeniería, suministro autorizado, instalación llave en mano y soporte técnico local de ${label} en Guyana por CT Williams Technologies Inc.`,
  fr: (label) =>
    `Ingénierie, fourniture agréée, installation clé en main et support local pour ${label} au Guyana par CT Williams Technologies Inc.`,
  pt: (label) =>
    `Engenharia, fornecimento autorizado, instalação turnkey e suporte técnico local de ${label} na Guiana pela CT Williams Technologies Inc.`,
  zh: (label) =>
    `CT Williams Technologies Inc. 提供圭亚那本地化 ${label} 工程设计、原厂设备供应、现场安装与运维支持。`,
};

export function getPageSeoMetadata({
  locale,
  activeSolution,
  promotionsActive,
}: PageSeoInput): PageSeoMetadata {
  if (activeSolution) {
    const label = SOLUTION_NAV_LABELS[locale][activeSolution];
    return {
      title: `${label} | CT Williams Technologies Guyana`,
      description: SOLUTION_DESC_TEMPLATE[locale](label),
      canonicalUrl: `${SITE_ORIGIN}/?solution=${activeSolution}`,
    };
  }

  if (promotionsActive) {
    return {
      title: PROMOTIONS_SEO[locale].title,
      description: PROMOTIONS_SEO[locale].description,
      canonicalUrl: `${SITE_ORIGIN}/?promotions=1`,
    };
  }

  return {
    title: HOME_SEO[locale].title,
    description: HOME_SEO[locale].description,
    canonicalUrl: `${SITE_ORIGIN}/`,
  };
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyPageSeoMetadata(input: PageSeoInput): PageSeoMetadata {
  const meta = getPageSeoMetadata(input);
  if (typeof document !== 'undefined') {
    document.title = meta.title;
    upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    upsertCanonical(meta.canonicalUrl);
  }
  return meta;
}
