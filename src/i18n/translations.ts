import type { SolutionStageKey } from '../motion/scrollVideoController';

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
  key: SolutionStageKey;
  label: string;
  href: string;
}

export interface HeroSolutionCard {
  key: SolutionStageKey;
  title: string;
  summary: string;
  specs: [string, string, string];
  ctaLabel: string;
  href: string;
}

export interface TranslationDictionary {
  brandName: string;
  brandMotto: string;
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
    overviewCards: [string, string, string];
    scrollHint: string;
    videoAriaLabel: string;
    solutions: Record<SolutionStageKey, HeroSolutionCard>;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    brandName: 'C T Williams Technologies Inc.',
    brandMotto: 'Shaping the future today',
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
        { key: 'starlink', label: 'Starlink', href: '#starlink' },
        { key: 'cctv', label: 'CCTV', href: '#cctv' },
        { key: 'networking', label: 'Networking', href: '#networking' },
        { key: 'air-conditioning', label: 'Air Conditioning', href: '#air-conditioning' },
        { key: 'automatic-doors', label: 'Automatic Doors', href: '#automatic-doors' },
        { key: 'access-control', label: 'Access Control', href: '#access-control' },
      ],
    },
    hero: {
      headline: 'We provide Technological Solutions for your Home, Office & Business.',
      subheadline:
        'Integrated satellite connectivity, intelligent surveillance, enterprise networking, climate engineering, automated entrances, and biometric security built for continuous operations.',
      primaryCta: 'View our products and services',
      secondaryCta: 'Find Products and Solutions',
      overviewCards: [
        'Low-Orbit Connectivity',
        'Intelligent Surveillance',
        'Biometric Perimeter Security',
      ],
      scrollHint: 'Scroll through every integrated technology layer',
      videoAriaLabel: 'Interactive scroll-driven showcase of CT Williams Technologies solutions',
      solutions: {
        starlink: {
          key: 'starlink',
          title: 'Starlink High-Throughput Connectivity',
          summary:
            'Low-latency satellite broadband engineered for remote operations, maritime fleets, interior sites, and redundant enterprise failover across Guyana.',
          specs: ['High-Speed Low-Earth Orbit', 'Remote & Maritime Links', 'Automatic WAN Failover'],
          ctaLabel: 'Explore Starlink deployments',
          href: '#starlink',
        },
        cctv: {
          key: 'cctv',
          title: 'IP CCTV & Visual Intelligence',
          summary:
            'High-definition IP surveillance grids with remote live monitoring, encrypted network recording, and perimeter analytics for commercial and residential assets.',
          specs: ['Ultra-HD Night Optics', 'Encrypted NVR Storage', 'Remote Multi-Site Viewing'],
          ctaLabel: 'Explore CCTV architecture',
          href: '#cctv',
        },
        networking: {
          key: 'networking',
          title: 'Enterprise Networking & WiFi',
          summary:
            'Structured fiber backbones, managed switching, and high-density wireless networks architected to eliminate bottlenecks and downtime.',
          specs: ['Structured Fiber & Cat6A', 'Managed Enterprise WiFi', 'Zero-Bottleneck Routing'],
          ctaLabel: 'Explore Networking solutions',
          href: '#networking',
        },
        'air-conditioning': {
          key: 'air-conditioning',
          title: 'Precision Air Conditioning Systems',
          summary:
            'VRF, commercial, residential, and split climate systems designed, installed, and maintained for optimal thermal efficiency and equipment longevity.',
          specs: ['VRF & Commercial HVAC', 'Server Room Cooling', 'Preventive Maintenance'],
          ctaLabel: 'Explore Air Conditioning',
          href: '#air-conditioning',
        },
        'automatic-doors': {
          key: 'automatic-doors',
          title: 'Smart Automatic Doors',
          summary:
            'Touchless commercial sliding and heavy-duty automated entrance systems engineered for smooth traffic flow, safety sensors, and architectural elegance.',
          specs: ['Motion & Radar Sensors', 'Heavy-Duty Glass Drives', 'Fail-Safe Emergency Release'],
          ctaLabel: 'Explore Automatic Doors',
          href: '#automatic-doors',
        },
        'access-control': {
          key: 'access-control',
          title: 'Biometric Access Control',
          summary:
            'Multi-factor biometric terminals, smart locks, and centralized time-attendance software protecting every entry point across your organization.',
          specs: ['Biometric & RFID Readers', 'Time Attendance Sync', 'Centralized Audit Trail'],
          ctaLabel: 'Explore Access Control',
          href: '#access-control',
        },
      },
    },
  },
  fr: {
    brandName: 'C T Williams Technologies Inc.',
    brandMotto: "Façonner l'avenir dès aujourd'hui",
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
        { key: 'starlink', label: 'Starlink', href: '#starlink' },
        { key: 'cctv', label: 'Vidéosurveillance CCTV', href: '#cctv' },
        { key: 'networking', label: 'Réseaux', href: '#networking' },
        { key: 'air-conditioning', label: 'Climatisation', href: '#air-conditioning' },
        { key: 'automatic-doors', label: 'Portes Automatiques', href: '#automatic-doors' },
        { key: 'access-control', label: "Contrôle d'Accès", href: '#access-control' },
      ],
    },
    hero: {
      headline: 'Nous fournissons des solutions technologiques pour votre maison, bureau et entreprise.',
      subheadline:
        'Connectivité satellite, vidéosurveillance intelligente, réseaux critiques, climatisation, portes automatisées et sécurité biométrique conçus pour la continuité.',
      primaryCta: 'Voir nos produits et services',
      secondaryCta: 'Trouver des produits et solutions',
      overviewCards: [
        'Connectivité Orbite Basse',
        'Surveillance Intelligente',
        'Sécurité Biométrique',
      ],
      scrollHint: 'Faites défiler chaque solution technologique',
      videoAriaLabel: 'Vitrine interactive des solutions CT Williams Technologies pilotée par le défilement',
      solutions: {
        starlink: {
          key: 'starlink',
          title: 'Connectivité Satellite Starlink',
          summary:
            'Haut débit par satellite à faible latence pour les sites isolés, opérations maritimes et la redondance réseau des entreprises.',
          specs: ['Orbite Basse Haute Vitesse', 'Sites Isolés & Maritimes', 'Basculement WAN Automatique'],
          ctaLabel: 'Découvrir Starlink',
          href: '#starlink',
        },
        cctv: {
          key: 'cctv',
          title: 'Vidéosurveillance IP & CCTV',
          summary:
            'Systèmes de caméras IP haute définition avec supervision à distance, stockage chiffré et protection périmétrique continue.',
          specs: ['Optique Nocturne Ultra-HD', 'Enregistrement NVR Chiffré', 'Supervision Multi-Sites'],
          ctaLabel: 'Découvrir la vidéosurveillance',
          href: '#cctv',
        },
        networking: {
          key: 'networking',
          title: 'Réseaux Corporatifs & WiFi',
          summary:
            'Infrastructures fibre optique, commutation gérée et couverture WiFi haute densité conçues pour éliminer toute interruption.',
          specs: ['Fibre & Câblage Structuré', 'WiFi Entreprise Géré', 'Routage Haute Disponibilité'],
          ctaLabel: 'Découvrir nos réseaux',
          href: '#networking',
        },
        'air-conditioning': {
          key: 'air-conditioning',
          title: 'Systèmes de Climatisation',
          summary:
            'Conception, installation et maintenance de systèmes VRF, commerciaux et résidentiels à haute efficacité énergétique.',
          specs: ['Climatisation VRF & Split', 'Refroidissement Salles Serveurs', 'Maintenance Préventive'],
          ctaLabel: 'Découvrir la climatisation',
          href: '#air-conditioning',
        },
        'automatic-doors': {
          key: 'automatic-doors',
          title: 'Portes Automatiques Intelligentes',
          summary:
            'Entrées coulissantes sans contact dotées de capteurs de sécurité avancés et de motorisations haute endurance.',
          specs: ['Capteurs Radar & Mouvement', 'Motorisation Silencieuse', 'Déverrouillage Sécurisé'],
          ctaLabel: 'Découvrir les portes automatiques',
          href: '#automatic-doors',
        },
        'access-control': {
          key: 'access-control',
          title: "Contrôle d'Accès Biométrique",
          summary:
            'Terminaux biométriques, serrures électroniques et gestion des présences centralisée pour sécuriser chaque accès.',
          specs: ['Lecteurs Biométriques & RFID', 'Gestion du Temps & Présence', "Journal d'Audit Centralisé"],
          ctaLabel: "Découvrir le contrôle d'accès",
          href: '#access-control',
        },
      },
    },
  },
  es: {
    brandName: 'C T Williams Technologies Inc.',
    brandMotto: 'Construyendo el futuro hoy',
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
        { key: 'starlink', label: 'Starlink', href: '#starlink' },
        { key: 'cctv', label: 'CCTV', href: '#cctv' },
        { key: 'networking', label: 'Redes', href: '#networking' },
        { key: 'air-conditioning', label: 'Climatización', href: '#air-conditioning' },
        { key: 'automatic-doors', label: 'Puertas Automáticas', href: '#automatic-doors' },
        { key: 'access-control', label: 'Control de Acceso', href: '#access-control' },
      ],
    },
    hero: {
      headline: 'Brindamos soluciones tecnológicas para su hogar, oficina y empresa.',
      subheadline:
        'Conectividad satelital Starlink, videovigilancia inteligente, redes corporativas, climatización de precisión, puertas automáticas y control biométrico diseñados para operar sin pausas.',
      primaryCta: 'Ver nuestros productos y servicios',
      secondaryCta: 'Encontrar productos y soluciones',
      overviewCards: [
        'Conectividad Satelital',
        'Videovigilancia IP',
        'Seguridad Biométrica',
      ],
      scrollHint: 'Desplaza para recorrer cada solución tecnológica',
      videoAriaLabel: 'Recorrido visual interactivo controlado por scroll de CT Williams Technologies',
      solutions: {
        starlink: {
          key: 'starlink',
          title: 'Conectividad Satelital Starlink',
          summary:
            'Internet satelital de baja latencia y alto rendimiento para zonas remotas, operaciones marítimas, minería y respaldo empresarial continuo.',
          specs: ['Órbita Baja Alta Velocidad', 'Cobertura Remota y Marítima', 'Respaldo WAN Automático'],
          ctaLabel: 'Explorar soluciones Starlink',
          href: '#starlink',
        },
        cctv: {
          key: 'cctv',
          title: 'Videovigilancia IP y CCTV',
          summary:
            'Redes de cámaras IP de ultra alta definición con monitoreo remoto en tiempo real, grabación cifrada y analítica perimetral.',
          specs: ['Visión Nocturna Ultra-HD', 'Grabación NVR Cifrada', 'Monitoreo Multi-Sede'],
          ctaLabel: 'Explorar sistemas CCTV',
          href: '#cctv',
        },
        networking: {
          key: 'networking',
          title: 'Redes Corporativas y WiFi',
          summary:
            'Cableado estructurado, fibra óptica, switching administrado y cobertura WiFi empresarial diseñados para máxima estabilidad.',
          specs: ['Fibra Óptica y Cat6A', 'WiFi Empresarial Gestionado', 'Arquitectura Cero Cuellos'],
          ctaLabel: 'Explorar infraestructura de redes',
          href: '#networking',
        },
        'air-conditioning': {
          key: 'air-conditioning',
          title: 'Aire Acondicionado de Precisión',
          summary:
            'Diseño, instalación y mantenimiento de unidades VRF, comerciales, residenciales y split con soporte técnico y repuestos garantizados.',
          specs: ['Sistemas VRF y Comerciales', 'Climatización de Servidores', 'Mantenimiento Preventivo'],
          ctaLabel: 'Explorar climatización',
          href: '#air-conditioning',
        },
        'automatic-doors': {
          key: 'automatic-doors',
          title: 'Puertas Automáticas Inteligentes',
          summary:
            'Sistemas automatizados de acceso corredizo sin contacto con sensores de presencia de alta precisión para comercios y corporativos.',
          specs: ['Sensores Radar de Movimiento', 'Motores de Tráfico Intenso', 'Apertura Segura de Emergencia'],
          ctaLabel: 'Explorar puertas automáticas',
          href: '#automatic-doors',
        },
        'access-control': {
          key: 'access-control',
          title: 'Control de Acceso Biométrico',
          summary:
            'Terminales biométricas, cerraduras electrónicas e integración de asistencia laboral para blindar cada punto de entrada.',
          specs: ['Lectores Biométricos y RFID', 'Control de Asistencia', 'Trazabilidad Centralizada'],
          ctaLabel: 'Explorar control de acceso',
          href: '#access-control',
        },
      },
    },
  },
  pt: {
    brandName: 'C T Williams Technologies Inc.',
    brandMotto: 'Moldando o futuro hoje',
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
        { key: 'starlink', label: 'Starlink', href: '#starlink' },
        { key: 'cctv', label: 'CFTV', href: '#cctv' },
        { key: 'networking', label: 'Redes', href: '#networking' },
        { key: 'air-conditioning', label: 'Ar-Condicionado', href: '#air-conditioning' },
        { key: 'automatic-doors', label: 'Portas Automáticas', href: '#automatic-doors' },
        { key: 'access-control', label: 'Controle de Acesso', href: '#access-control' },
      ],
    },
    hero: {
      headline: 'Fornecemos soluções tecnológicas para sua casa, escritório e empresa.',
      subheadline:
        'Conectividade Starlink, monitoramento inteligente, redes corporativas, climatização de precisão, portas automáticas e controle biométrico para operações contínuas.',
      primaryCta: 'Ver nossos produtos e serviços',
      secondaryCta: 'Encontrar produtos e soluções',
      overviewCards: [
        'Conectividade Satelital',
        'Monitoramento Inteligente',
        'Segurança Biométrica',
      ],
      scrollHint: 'Role para explorar cada solução tecnológica',
      videoAriaLabel: 'Vitrine interativa controlada por rolagem das soluções CT Williams Technologies',
      solutions: {
        starlink: {
          key: 'starlink',
          title: 'Conectividade Satelital Starlink',
          summary:
            'Banda larga via satélite de baixa latência para áreas remotas, operações marítimas e redundância corporativa.',
          specs: ['Órbita Baixa Alta Velocidade', 'Operações Remotas e Marítimas', 'Redundância WAN Automática'],
          ctaLabel: 'Explorar Starlink',
          href: '#starlink',
        },
        cctv: {
          key: 'cctv',
          title: 'Monitoramento IP e CFTV',
          summary:
            'Vigilância por vídeo IP de alta definição com visualização remota em tempo real e gravação criptografada.',
          specs: ['Visão Noturna Ultra-HD', 'Armazenamento NVR Seguro', 'Monitoramento Multi-Unidades'],
          ctaLabel: 'Explorar sistemas de CFTV',
          href: '#cctv',
        },
        networking: {
          key: 'networking',
          title: 'Redes Corporativas e WiFi',
          summary:
            'Infraestrutura em fibra óptica, switches gerenciáveis e redes sem fio de alta densidade projetadas para máxima disponibilidade.',
          specs: ['Fibra Óptica e Cat6A', 'WiFi Corporativo Gerenciado', 'Roteamento de Alta Performance'],
          ctaLabel: 'Explorar soluções de rede',
          href: '#networking',
        },
        'air-conditioning': {
          key: 'air-conditioning',
          title: 'Ar-Condicionado de Precisão',
          summary:
            'Projetos, instalação e manutenção de sistemas VRF, comerciais, residenciais e split com eficiência térmica superior.',
          specs: ['Sistemas VRF e Comerciais', 'Refrigeração para Data Centers', 'Manutenção Preventiva'],
          ctaLabel: 'Explorar climatização',
          href: '#air-conditioning',
        },
        'automatic-doors': {
          key: 'automatic-doors',
          title: 'Portas Automáticas Inteligentes',
          summary:
            'Entradas deslizantes automatizadas sem contato com sensores de segurança e acionamento silencioso de alto fluxo.',
          specs: ['Sensores de Movimento e Radar', 'Acionamento de Alto Tráfego', 'Destravamento de Emergência'],
          ctaLabel: 'Explorar portas automáticas',
          href: '#automatic-doors',
        },
        'access-control': {
          key: 'access-control',
          title: 'Controle de Acesso Biométrico',
          summary:
            'Terminais biométricos, fechaduras eletrônicas e gestão integrada de ponto para proteger cada acesso da sua organização.',
          specs: ['Leitores Biométricos e RFID', 'Gestão de Ponto Integrada', 'Auditoria Centralizada'],
          ctaLabel: 'Explorar controle de acesso',
          href: '#access-control',
        },
      },
    },
  },
  zh: {
    brandName: 'C T Williams Technologies Inc.',
    brandMotto: '今日塑造未来',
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
        { key: 'starlink', label: 'Starlink 卫星网络', href: '#starlink' },
        { key: 'cctv', label: 'CCTV 视频监控', href: '#cctv' },
        { key: 'networking', label: '企业网络架构', href: '#networking' },
        { key: 'air-conditioning', label: '精密空调系统', href: '#air-conditioning' },
        { key: 'automatic-doors', label: '智能自动门', href: '#automatic-doors' },
        { key: 'access-control', label: '生物识别门禁', href: '#access-control' },
      ],
    },
    hero: {
      headline: '为您的家庭、办公室与企业提供全方位科技解决方案。',
      subheadline:
        '融合 Starlink 低轨卫星通信、高清智能监控、企业级光纤网络、精密空调工程、智能自动门与生物识别门禁的可靠基础设施。',
      primaryCta: '查看我们的产品与服务',
      secondaryCta: '查找产品与解决方案',
      overviewCards: ['低轨卫星高速互联', '高清智能视觉安防', '生物识别门禁防护'],
      scrollHint: '向下滚动逐项探索核心科技方案',
      videoAriaLabel: '随滚动推进的 CT Williams Technologies 核心方案展示视频',
      solutions: {
        starlink: {
          key: 'starlink',
          title: 'Starlink 高速卫星通信',
          summary: '专为偏远矿区、海事船队与企业双链路冗余打造的低延迟低轨卫星宽带连接。',
          specs: ['低轨高速宽带接入', '偏远与海事全覆盖', '企业网络自动容灾切换'],
          ctaLabel: '了解 Starlink 方案',
          href: '#starlink',
        },
        cctv: {
          key: 'cctv',
          title: 'IP CCTV 智能视频监控',
          summary: '超高清夜视网络摄像矩阵，支持加密录像存储与多园区远程实时监控。',
          specs: ['超高清全彩夜视光学', '加密 NVR 安全存储', '跨区域远程集中监控'],
          ctaLabel: '了解 CCTV 监控架构',
          href: '#cctv',
        },
        networking: {
          key: 'networking',
          title: '企业级网络与无线覆盖',
          summary: '结构化光纤骨干网、托管交换与高密度企业 WiFi，消除带宽瓶颈与断网风险。',
          specs: ['光纤与六类结构化布线', '高密度托管企业 WiFi', '高可用零瓶颈路由'],
          ctaLabel: '了解企业网络方案',
          href: '#networking',
        },
        'air-conditioning': {
          key: 'air-conditioning',
          title: '商用与精密空调系统',
          summary: '提供 VRF 多联机、商业办公、机房恒温及住宅分体空调的设计、安装与预防性维保。',
          specs: ['VRF 商用中央空调', '机房精密恒温制冷', '原厂备件与定期维保'],
          ctaLabel: '了解空调制冷方案',
          href: '#air-conditioning',
        },
        'automatic-doors': {
          key: 'automatic-doors',
          title: '智能感应自动门系统',
          summary: '采用微波雷达与安全光幕的无接触自动平移门，兼顾高频通行效率与现代建筑美学。',
          specs: ['智能雷达防夹感应', '高负荷静音驱动电机', '断电应急安全开启'],
          ctaLabel: '了解智能自动门',
          href: '#automatic-doors',
        },
        'access-control': {
          key: 'access-control',
          title: '生物识别门禁与考勤控制',
          summary: '集成人脸/指纹识别终端、智能电子锁与集中式考勤管理平台，守护每一道安全防线。',
          specs: ['生物识别与加密门禁卡', '考勤排班实时同步', '全流程集中安全审计'],
          ctaLabel: '了解门禁控制方案',
          href: '#access-control',
        },
      },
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
