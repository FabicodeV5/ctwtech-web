import type { Locale } from '../i18n/translations';

export const ALL_SOLUTION_SLUGS = [
  'starlink',
  'cctv',
  'networking',
  'air-conditioning',
  'automatic-doors',
  'access-control',
  'pbx',
  'wifi',
  'time-attendance',
  'radio',
] as const;

export type SolutionSlug = (typeof ALL_SOLUTION_SLUGS)[number];

export interface SolutionPageUIStrings {
  backToHome: string;
  requestDeployment: string;
  compareSpecsAnchor: string;
  comparisonHeading: string;
  comparisonFeatureCol: string;
  deploymentsHeading: string;
  workflowHeading: string;
  exploreOtherSolutions: string;
  allTenMenuSubtitle: string;
  viewFullSpecsCta: string;
  consultBannerTitle: string;
  consultBannerBody: string;
  consultBannerPhoneLabel: string;
}

export const SOLUTION_NAV_LABELS: Record<Locale, Record<SolutionSlug, string>> = {
  en: {
    starlink: 'Starlink Satellite',
    cctv: 'IP CCTV Surveillance',
    networking: 'Enterprise Networking',
    'air-conditioning': 'Air Conditioning',
    'automatic-doors': 'Automatic Doors',
    'access-control': 'Access Control',
    pbx: 'PBX Telephony',
    wifi: 'WiFi Management',
    'time-attendance': 'Time Attendance',
    radio: 'Radio Communications',
  },
  es: {
    starlink: 'Starlink Satelital',
    cctv: 'Videovigilancia CCTV',
    networking: 'Redes y Fibra',
    'air-conditioning': 'Climatización HVAC',
    'automatic-doors': 'Puertas Automáticas',
    'access-control': 'Control de Acceso',
    pbx: 'Telefonía IP PBX',
    wifi: 'Gestión WiFi',
    'time-attendance': 'Control de Asistencia',
    radio: 'Radiocomunicación',
  },
  fr: {
    starlink: 'Starlink Satellite',
    cctv: 'Vidéosurveillance CCTV',
    networking: 'Réseaux & Fibre',
    'air-conditioning': 'Climatisation HVAC',
    'automatic-doors': 'Portes Automatiques',
    'access-control': "Contrôle d'Accès",
    pbx: 'Téléphonie IP PBX',
    wifi: 'Gestion WiFi',
    'time-attendance': 'Temps & Présence',
    radio: 'Radiocommunication',
  },
  pt: {
    starlink: 'Starlink Satelital',
    cctv: 'Monitoramento CFTV',
    networking: 'Redes & Fibra',
    'air-conditioning': 'Ar-Condicionado',
    'automatic-doors': 'Portas Automáticas',
    'access-control': 'Controle de Acesso',
    pbx: 'Telefonia IP PBX',
    wifi: 'Gestão de WiFi',
    'time-attendance': 'Controle de Ponto',
    radio: 'Radiocomunicação',
  },
  zh: {
    starlink: 'Starlink 卫星通信',
    cctv: 'CCTV 智能监控',
    networking: '企业网络与光纤',
    'air-conditioning': '精密与商用空调',
    'automatic-doors': '智能自动门',
    'access-control': '生物识别门禁',
    pbx: 'IP PBX 语音通信',
    wifi: '企业 WiFi 管理',
    'time-attendance': '智能考勤系统',
    radio: 'VHF/UHF 对讲系统',
  },
};

export const SOLUTION_PAGE_UI: Record<Locale, SolutionPageUIStrings> = {
  en: {
    backToHome: 'Back to Overview',
    requestDeployment: 'Schedule Engineering Assessment',
    compareSpecsAnchor: 'Compare Hardware Matrix',
    comparisonHeading: 'Side-by-Side Technical Comparison Matrix',
    comparisonFeatureCol: 'Specification',
    deploymentsHeading: 'Engineered Deployment Environments',
    workflowHeading: 'CTWT Turnkey Integration Methodology',
    exploreOtherSolutions: 'Switch to Another CTWT Solution',
    allTenMenuSubtitle: 'Complete Enterprise & Residential Portfolio — Select any solution for full hardware specs',
    viewFullSpecsCta: 'Explore Hardware Sets & Full Specs',
    consultBannerTitle: 'Need a Custom Bill of Materials or Site Survey?',
    consultBannerBody:
      'Our Georgetown engineering team sizes hardware, mounts, power backup, and network integration tailored to your exact site.',
    consultBannerPhoneLabel: 'Call Georgetown HQ: +592 227-4247',
  },
  fr: {
    backToHome: "Retour à l'accueil",
    requestDeployment: 'Planifier une étude technique',
    compareSpecsAnchor: 'Comparer les modèles',
    comparisonHeading: 'Matrice Comparative des Spécifications Techniques',
    comparisonFeatureCol: 'Caractéristique',
    deploymentsHeading: 'Environnements de Déploiement',
    workflowHeading: "Méthodologie d'Intégration Clé en Main CTWT",
    exploreOtherSolutions: 'Explorer une autre solution CTWT',
    allTenMenuSubtitle: 'Portefeuille complet — Cliquez sur une solution pour voir les équipements et fiches techniques',
    viewFullSpecsCta: 'Voir les équipements & spécifications',
    consultBannerTitle: "Besoin d'un dimensionnement sur mesure ?",
    consultBannerBody:
      'Nos ingénieurs à Georgetown conçoivent le montage, la redondance électrique et le réseau adaptés à votre site.',
    consultBannerPhoneLabel: 'Siège Georgetown : +592 227-4247',
  },
  es: {
    backToHome: 'Volver al inicio',
    requestDeployment: 'Solicitar levantamiento técnico',
    compareSpecsAnchor: 'Comparar matriz de equipos',
    comparisonHeading: 'Matriz Comparativa de Especificaciones Técnicas',
    comparisonFeatureCol: 'Especificación',
    deploymentsHeading: 'Escenarios Reales de Despliegue',
    workflowHeading: 'Metodología de Integración Llave en Mano CTWT',
    exploreOtherSolutions: 'Cambiar a otra solución de CTWT',
    allTenMenuSubtitle: 'Portafolio completo de soluciones — Haz clic para abrir su página técnica y sets de hardware',
    viewFullSpecsCta: 'Ver sets de equipos y especificaciones',
    consultBannerTitle: '¿Necesitas una cotización o inspección técnica en sitio?',
    consultBannerBody:
      'Nuestro equipo de ingeniería en Georgetown dimensiona equipos, herrajes, respaldo eléctrico e integración de red a medida.',
    consultBannerPhoneLabel: 'Central Georgetown: +592 227-4247',
  },
  pt: {
    backToHome: 'Voltar ao início',
    requestDeployment: 'Agendar vistoria técnica',
    compareSpecsAnchor: 'Comparar matriz de hardware',
    comparisonHeading: 'Matriz Comparativa de Especificações Técnicas',
    comparisonFeatureCol: 'Especificação',
    deploymentsHeading: 'Ambientes de Implantação',
    workflowHeading: 'Metodologia de Integração Turnkey CTWT',
    exploreOtherSolutions: 'Explorar outra solução CTWT',
    allTenMenuSubtitle: 'Portfólio completo — Selecione qualquer solução para ver os kits e especificações completas',
    viewFullSpecsCta: 'Ver kits de hardware e especificações',
    consultBannerTitle: 'Precisa de um projeto sob medida ou vistoria local?',
    consultBannerBody:
      'Nossa equipe de engenharia em Georgetown dimensiona equipamentos, suportes, energia e integração de rede para sua operação.',
    consultBannerPhoneLabel: 'Matriz Georgetown: +592 227-4247',
  },
  zh: {
    backToHome: '返回总览首页',
    requestDeployment: '预约现场工程勘测',
    compareSpecsAnchor: '对比硬件参数矩阵',
    comparisonHeading: '全系硬件技术参数横向对比',
    comparisonFeatureCol: '技术指标',
    deploymentsHeading: '典型行业部署场景',
    workflowHeading: 'CTWT 端到端交付标准流程',
    exploreOtherSolutions: '切换浏览其他科技解决方案',
    allTenMenuSubtitle: '完整解决方案矩阵 — 点击任意方案查看全套硬件型号与详细技术规格',
    viewFullSpecsCta: '查看全套硬件型号与技术规格',
    consultBannerTitle: '需要定制配置清单或现场勘测方案？',
    consultBannerBody: '乔治敦本地工程团队为您提供硬件选型、抗风安装支架、后备电源及企业网络容灾集成。',
    consultBannerPhoneLabel: '乔治敦总部热线：+592 227-4247',
  },
};

export function isSolutionSlug(value: string | null | undefined): value is SolutionSlug {
  if (!value) return false;
  return (ALL_SOLUTION_SLUGS as readonly string[]).includes(value);
}

export function getSolutionRouteHref(slug: SolutionSlug): string {
  return `#/solutions/${slug}`;
}

export function parseSolutionSlugFromHash(hash: string): SolutionSlug | null {
  const match = /^#\/solutions\/([a-z0-9-]+)$/i.exec(hash.trim());
  if (!match) return null;
  const candidate = match[1].toLowerCase();
  return isSolutionSlug(candidate) ? candidate : null;
}

export function parseSolutionSlugFromSearch(search: string): SolutionSlug | null {
  if (!search) return null;
  const params = new URLSearchParams(search);
  const candidate = params.get('solution')?.trim().toLowerCase();
  return isSolutionSlug(candidate) ? candidate : null;
}

export function parseSolutionSlugFromLocation(location: {
  hash: string;
  search: string;
}): SolutionSlug | null {
  return parseSolutionSlugFromHash(location.hash) ?? parseSolutionSlugFromSearch(location.search);
}

export function getAllSolutionsForNav(
  locale: Locale
): Array<{ slug: SolutionSlug; label: string; href: string }> {
  return ALL_SOLUTION_SLUGS.map((slug) => ({
    slug,
    label: SOLUTION_NAV_LABELS[locale][slug],
    href: getSolutionRouteHref(slug),
  }));
}
