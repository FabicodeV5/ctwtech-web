export const SUPPORTED_LOCALES = ['en', 'fr', 'es', 'pt', 'zh'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  fr: 'FR',
  es: 'ES',
  pt: 'PT',
  zh: '中文',
};

export interface NavSolutionLink {
  key: string;
  label: string;
  href: string;
}

export interface TranslationDictionary {
  brandName: string;
  nav: {
    home: string;
    solutions: string;
    promotions: string;
    catalogue: string;
    company: string;
    contact: string;
    speakUp: string;
    languageSelectorLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    solutionItems: NavSolutionLink[];
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    videoAriaLabel: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    brandName: 'C T Williams Technologies Inc.',
    nav: {
      home: 'Home',
      solutions: 'Our Solutions',
      promotions: 'Promotions',
      catalogue: 'Our Catalogue',
      company: 'Company',
      contact: 'Contact Us',
      speakUp: 'Speak Up',
      languageSelectorLabel: 'Select language',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      solutionItems: [
        { key: 'satellite', label: 'Satellite Services', href: '#satellite' },
        { key: 'networking', label: 'Networking', href: '#networking' },
        { key: 'wifi', label: 'WiFi Management', href: '#wifi' },
        { key: 'access', label: 'Access Control', href: '#access' },
        { key: 'cctv', label: 'CCTV Solutions', href: '#cctv' },
        { key: 'pbx', label: 'PBX Solutions', href: '#pbx' },
        { key: 'hvac', label: 'Air Condition Solutions', href: '#hvac' },
        { key: 'radio', label: 'Radio Set', href: '#radio' },
      ],
    },
    hero: {
      headline: 'We provide Technological Solutions for your Home, Office & Business.',
      subheadline:
        'Enterprise connectivity, satellite communications, intelligent security, unified telephony, and climate infrastructure engineered for uninterrupted operations.',
      primaryCta: 'View our products and services',
      secondaryCta: 'Find Products and Solutions',
      scrollHint: 'Scroll to explore system architecture',
      videoAriaLabel: 'Interactive scroll-driven technology showcase',
    },
  },
  fr: {
    brandName: 'C T Williams Technologies Inc.',
    nav: {
      home: 'Accueil',
      solutions: 'Nos Solutions',
      promotions: 'Promotions',
      catalogue: 'Notre Catalogue',
      company: 'Entreprise',
      contact: 'Contactez-nous',
      speakUp: 'Speak Up',
      languageSelectorLabel: 'Choisir la langue',
      openMenuLabel: 'Ouvrir le menu de navigation',
      closeMenuLabel: 'Fermer le menu de navigation',
      solutionItems: [
        { key: 'satellite', label: 'Services Satellitaires', href: '#satellite' },
        { key: 'networking', label: 'Réseaux', href: '#networking' },
        { key: 'wifi', label: 'Gestion WiFi', href: '#wifi' },
        { key: 'access', label: "Contrôle d'Accès", href: '#access' },
        { key: 'cctv', label: 'Vidéosurveillance IP', href: '#cctv' },
        { key: 'pbx', label: 'Solutions PBX', href: '#pbx' },
        { key: 'hvac', label: 'Climatisation', href: '#hvac' },
        { key: 'radio', label: 'Radiocommunication', href: '#radio' },
      ],
    },
    hero: {
      headline: 'Nous fournissons des solutions technologiques pour votre maison, bureau et entreprise.',
      subheadline:
        'Connectivité critique, communications par satellite, sécurité intelligente, téléphonie unifiée et climatisation conçues pour une continuité totale.',
      primaryCta: 'Voir nos produits et services',
      secondaryCta: 'Trouver des produits et solutions',
      scrollHint: "Faites défiler pour explorer l'architecture",
      videoAriaLabel: 'Vitrine technologique interactive pilotée par le défilement',
    },
  },
  es: {
    brandName: 'C T Williams Technologies Inc.',
    nav: {
      home: 'Inicio',
      solutions: 'Soluciones',
      promotions: 'Promociones',
      catalogue: 'Catálogo',
      company: 'Empresa',
      contact: 'Contacto',
      speakUp: 'Speak Up',
      languageSelectorLabel: 'Seleccionar idioma',
      openMenuLabel: 'Abrir menú de navegación',
      closeMenuLabel: 'Cerrar menú de navegación',
      solutionItems: [
        { key: 'satellite', label: 'Servicios Satelitales', href: '#satellite' },
        { key: 'networking', label: 'Redes e Infraestructura', href: '#networking' },
        { key: 'wifi', label: 'Gestión WiFi', href: '#wifi' },
        { key: 'access', label: 'Control de Acceso', href: '#access' },
        { key: 'cctv', label: 'Videovigilancia CCTV', href: '#cctv' },
        { key: 'pbx', label: 'Telefonía PBX', href: '#pbx' },
        { key: 'hvac', label: 'Climatización', href: '#hvac' },
        { key: 'radio', label: 'Radiocomunicación', href: '#radio' },
      ],
    },
    hero: {
      headline: 'Brindamos soluciones tecnológicas para su hogar, oficina y empresa.',
      subheadline:
        'Conectividad empresarial, comunicaciones satelitales, seguridad inteligente, telefonía unificada y climatización diseñadas para operaciones sin interrupciones.',
      primaryCta: 'Ver nuestros productos y servicios',
      secondaryCta: 'Encontrar productos y soluciones',
      scrollHint: 'Desplaza para explorar la arquitectura',
      videoAriaLabel: 'Escaparate tecnológico interactivo controlado por desplazamiento',
    },
  },
  pt: {
    brandName: 'C T Williams Technologies Inc.',
    nav: {
      home: 'Início',
      solutions: 'Nossas Soluções',
      promotions: 'Promoções',
      catalogue: 'Nosso Catálogo',
      company: 'Empresa',
      contact: 'Contato',
      speakUp: 'Speak Up',
      languageSelectorLabel: 'Selecionar idioma',
      openMenuLabel: 'Abrir menu de navegação',
      closeMenuLabel: 'Fechar menu de navegação',
      solutionItems: [
        { key: 'satellite', label: 'Serviços via Satélite', href: '#satellite' },
        { key: 'networking', label: 'Redes Corporativas', href: '#networking' },
        { key: 'wifi', label: 'Gestão de WiFi', href: '#wifi' },
        { key: 'access', label: 'Controle de Acesso', href: '#access' },
        { key: 'cctv', label: 'Soluções de CFTV', href: '#cctv' },
        { key: 'pbx', label: 'Soluções PBX', href: '#pbx' },
        { key: 'hvac', label: 'Ar-Condicionado', href: '#hvac' },
        { key: 'radio', label: 'Radiocomunicação', href: '#radio' },
      ],
    },
    hero: {
      headline: 'Fornecemos soluções tecnológicas para sua casa, escritório e empresa.',
      subheadline:
        'Conectividade corporativa, comunicações via satélite, segurança inteligente, telefonia unificada e climatização projetadas para operações contínuas.',
      primaryCta: 'Ver nossos produtos e serviços',
      secondaryCta: 'Encontrar produtos e soluções',
      scrollHint: 'Role para explorar a arquitetura do sistema',
      videoAriaLabel: 'Vitrine tecnológica interativa controlada pela rolagem',
    },
  },
  zh: {
    brandName: 'C T Williams Technologies Inc.',
    nav: {
      home: '首页',
      solutions: '解决方案',
      promotions: '优惠活动',
      catalogue: '产品目录',
      company: '关于公司',
      contact: '联系我们',
      speakUp: 'Speak Up',
      languageSelectorLabel: '选择语言',
      openMenuLabel: '打开导航菜单',
      closeMenuLabel: '关闭导航菜单',
      solutionItems: [
        { key: 'satellite', label: '卫星通信服务', href: '#satellite' },
        { key: 'networking', label: '网络部署与管理', href: '#networking' },
        { key: 'wifi', label: 'WiFi 智能管理', href: '#wifi' },
        { key: 'access', label: '门禁与考勤控制', href: '#access' },
        { key: 'cctv', label: 'IP 视频监控', href: '#cctv' },
        { key: 'pbx', label: 'PBX 通信系统', href: '#pbx' },
        { key: 'hvac', label: '商用与家用空调', href: '#hvac' },
        { key: 'radio', label: '无线电对讲系统', href: '#radio' },
      ],
    },
    hero: {
      headline: '为您的家庭、办公室与企业提供全方位科技解决方案。',
      subheadline: '融合企业级网络、全球卫星通信、智能安防监控、云端语音通信与精密空调系统的可靠基础设施。',
      primaryCta: '查看我们的产品与服务',
      secondaryCta: '查找产品与解决方案',
      scrollHint: '向下滚动探索系统架构',
      videoAriaLabel: '随滚动推进的交互式科技视觉展示',
    },
  },
};

export function resolveLocale(input?: string | null): Locale {
  if (!input) return DEFAULT_LOCALE;
  const normalized = input.toLowerCase().trim();
  const match = SUPPORTED_LOCALES.find(
    (code) => normalized === code || normalized.startsWith(`${code}-`)
  );
  return match ?? DEFAULT_LOCALE;
}
