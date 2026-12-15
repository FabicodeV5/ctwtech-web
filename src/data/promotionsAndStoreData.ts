import { withBaseUrl } from '../utils/assetUrl';
import type { Locale } from '../i18n/translations';
import type { SolutionSlug } from './solutionRoutes';

export const ONLINE_STORE_URL = 'https://www.ctwtech.store';

export type StoreUtmCampaign =
  | 'home_catalogue_cta'
  | 'home_catalogue_qr'
  | 'promotions_hero'
  | 'promotions_card'
  | 'footer_brand'
  | 'company_profile_doc';

export function buildOnlineStoreUrl(campaign: StoreUtmCampaign, content?: string): string {
  const url = new URL(ONLINE_STORE_URL);
  url.searchParams.set('utm_source', 'ctwtech.com');
  url.searchParams.set('utm_medium', 'referral');
  url.searchParams.set('utm_campaign', campaign);
  const cleanContent = content?.trim();
  if (cleanContent) {
    url.searchParams.set('utm_content', cleanContent);
  }
  return url.toString();
}
export const ONLINE_STORE_DISPLAY = 'www.ctwtech.store';
export const COMPANY_PROFILE_URL = withBaseUrl('/docs/CTWT-Company-Profile.html');

export interface PromotionBundle {
  id: string;
  solutionSlug: SolutionSlug;
  title: string;
  summary: string;
  deliverables: [string, string, string];
  storeCta: string;
  quoteCta: string;
}

export interface StoreShowcaseContent {
  promotionsHeading: string;
  promotionsSubheading: string;
  promotions: PromotionBundle[];
  storeHeading: string;
  storeSubheading: string;
  storeDescription: string;
  storeHighlights: [string, string, string];
  visitStoreCta: string;
  downloadProfileCta: string;
  qrCaption: string;
  qrAriaLabel: string;
  partnersHeading: string;
  partnersSubheading: string;
  partners: string[];
  trademarkNote: string;
}

const PARTNER_BRANDS = [
  'Starlink',
  'Innovair Corporation',
  'Ubiquiti UniFi',
  'Hikvision',
  'Yeastar',
  'ZKTeco',
  'Motorola Solutions',
  'Avaya',
];

export const STORE_SHOWCASE_CONTENT: Record<Locale, StoreShowcaseContent> = {
  en: {
    promotionsHeading: 'Featured Deployment Bundles & Promotions',
    promotionsSubheading: 'Pre-engineered hardware packages ready for immediate purchase on our online store or turnkey installation by our Georgetown engineers.',
    promotions: [
      {
        id: 'promo-starlink',
        solutionSlug: 'starlink',
        title: 'Starlink Business Continuity Bundle',
        summary: 'Low-orbit broadband terminal paired with wind-rated roof mount, surge arrestor, and dual-WAN automatic failover setup.',
        deliverables: ['Starlink Standard Gen 3 Kit', 'Grounded Mast & Surge Arrestor', 'Dual-WAN Firewall Failover'],
        storeCta: 'Order on ctwtech.store',
        quoteCta: 'Request Installation Quote',
      },
      {
        id: 'promo-cctv',
        solutionSlug: 'cctv',
        title: '4K Color-Night Perimeter Security Pack',
        summary: 'Four 8MP ultra-HD night-vision IP cameras with PoE switch, encrypted NVR storage, and live mobile monitoring.',
        deliverables: ['4x 4K AI Color-Night Cameras', 'PoE+ NVR & Surveillance Drive', 'Encrypted Mobile App Access'],
        storeCta: 'Order on ctwtech.store',
        quoteCta: 'Request Installation Quote',
      },
      {
        id: 'promo-climate',
        solutionSlug: 'air-conditioning',
        title: 'High-SEER Inverter Climate & Surge Pack',
        summary: 'Energy-saving Innovair inverter split unit bundled with electronic voltage protection and vacuum-tested copper piping.',
        deliverables: ['Innovair High-SEER Inverter AC', 'Electronic Voltage & Surge Guard', 'Certified Copper Line Installation'],
        storeCta: 'Order on ctwtech.store',
        quoteCta: 'Request Installation Quote',
      },
    ],
    storeHeading: 'Official Online Store & Digital Catalogue',
    storeSubheading: 'Browse real-time hardware stock, networking gear, CCTV kits, Starlink mounts, radios, and climate accessories at www.ctwtech.store.',
    storeDescription: 'Order individual devices or full project kits online with Georgetown pickup or nationwide delivery across Guyana, backed by CTWT warranty and support.',
    storeHighlights: ['Direct Ordering at www.ctwtech.store', 'Local Guyana Stock & Genuine Spares', 'Downloadable Corporate Profile'],
    visitStoreCta: 'Visit www.ctwtech.store',
    downloadProfileCta: 'Open Company Profile',
    qrCaption: 'Scan with your phone camera to open www.ctwtech.store',
    qrAriaLabel: 'QR code linking to CT Williams Technologies online store at www.ctwtech.store',
    partnersHeading: 'Authorized Technology Ecosystem & Partners',
    partnersSubheading: 'Certified integration across globally trusted telecommunications, security, networking, and climate manufacturers.',
    partners: PARTNER_BRANDS,
    trademarkNote: 'Manufacturer names and trademarks remain the property of their respective owners and are referenced strictly to identify supported hardware ecosystems.',
  },
  es: {
    promotionsHeading: 'Paquetes Destacados y Promociones Vigentes',
    promotionsSubheading: 'Kits de hardware preconfigurados listos para compra directa en nuestra tienda en línea o instalación llave en mano en todo Guyana.',
    promotions: [
      {
        id: 'promo-starlink',
        solutionSlug: 'starlink',
        title: 'Paquete Starlink Continuidad Empresarial',
        summary: 'Terminal satelital de órbita baja con soporte estructural resistente al viento, protector contra sobretensiones y respaldo Dual-WAN.',
        deliverables: ['Kit Hardware Starlink Standard Gen 3', 'Mástil Aterrizado y Protección Surge', 'Configuración Failover Dual-WAN'],
        storeCta: 'Comprar en ctwtech.store',
        quoteCta: 'Solicitar Instalación',
      },
      {
        id: 'promo-cctv',
        solutionSlug: 'cctv',
        title: 'Pack Seguridad Perimetral 4K Visión Nocturna',
        summary: 'Cuatro cámaras IP Ultra-HD de 8MP con visión nocturna a color, grabador NVR cifrado y acceso móvil en tiempo real.',
        deliverables: ['4x Cámaras IP 4K IA Color Nocturno', 'Grabador NVR PoE+ y Disco Dedicado', 'Configuración App Móvil Cifrada'],
        storeCta: 'Comprar en ctwtech.store',
        quoteCta: 'Solicitar Instalación',
      },
      {
        id: 'promo-climate',
        solutionSlug: 'air-conditioning',
        title: 'Pack Climatización Inverter + Protector de Voltaje',
        summary: 'Aire acondicionado Inverter Innovair de alta eficiencia energética con protector electrónico de voltaje e instalación certificada.',
        deliverables: ['Unidad Split Inverter Innovair', 'Protector Electrónico contra Picos', 'Instalación en Cobre con Vacío'],
        storeCta: 'Comprar en ctwtech.store',
        quoteCta: 'Solicitar Instalación',
      },
    ],
    storeHeading: 'Tienda en Línea Oficial y Catálogo Digital',
    storeSubheading: 'Explore inventario disponible, equipos de red, kits CCTV, accesorios Starlink, radios y climatización en www.ctwtech.store.',
    storeDescription: 'Adquiera equipos individuales o lotes completos en línea con retiro en Georgetown o envío nacional en Guyana, con garantía y soporte técnico CTWT.',
    storeHighlights: ['Compra Directa en www.ctwtech.store', 'Inventario Local y Repuestos Originales', 'Perfil Corporativo Descargable'],
    visitStoreCta: 'Ir a www.ctwtech.store',
    downloadProfileCta: 'Abrir Perfil Corporativo',
    qrCaption: 'Escanea con la cámara de tu móvil para abrir www.ctwtech.store',
    qrAriaLabel: 'Código QR hacia la tienda en línea www.ctwtech.store de CT Williams Technologies',
    partnersHeading: 'Ecosistema Tecnológico y Alianzas Autorizadas',
    partnersSubheading: 'Integración certificada con fabricantes líderes mundiales en telecomunicaciones, seguridad electrónica, redes y climatización.',
    partners: PARTNER_BRANDS,
    trademarkNote: 'Las marcas y nombres de fabricantes pertenecen a sus respectivos propietarios y se mencionan únicamente como referencia de compatibilidad.',
  },
  fr: {
    promotionsHeading: 'Offres Groupées & Promotions en Cours',
    promotionsSubheading: 'Ensembles matériels prêts à commander sur notre boutique en ligne ou à déployer clé en main à Georgetown.',
    promotions: [
      {
        id: 'promo-starlink',
        solutionSlug: 'starlink',
        title: 'Pack Continuité Starlink Entreprise',
        summary: 'Terminal satellite orbite basse avec mât résistant au vent, parafoudre et basculement automatique Dual-WAN.',
        deliverables: ['Kit Matériel Starlink Standard Gen 3', 'Mât Mis à la Terre & Parafoudre', 'Configuration Basculement Dual-WAN'],
        storeCta: 'Commander sur ctwtech.store',
        quoteCta: 'Demander un Devis Pose',
      },
      {
        id: 'promo-cctv',
        solutionSlug: 'cctv',
        title: 'Pack Vidéosurveillance 4K Vision Nocturne',
        summary: 'Quatre caméras IP Ultra-HD 8MP couleur de nuit avec enregistreur NVR PoE chiffré et supervision mobile en direct.',
        deliverables: ['4x Caméras IP 4K IA Couleur Nuit', 'Enregistreur NVR PoE+ & Disque Pro', 'Accès Mobile Sécurisé'],
        storeCta: 'Commander sur ctwtech.store',
        quoteCta: 'Demander un Devis Pose',
      },
      {
        id: 'promo-climate',
        solutionSlug: 'air-conditioning',
        title: 'Pack Climatisation Inverter + Protection Tension',
        summary: 'Climatiseur split Inverter Innovair haute efficacité livré avec protecteur de surtension et mise en service certifiée.',
        deliverables: ['Unité Split Inverter Innovair SEER2', 'Protecteur Électronique de Tension', 'Liaison Cuivre Tirée au Vide'],
        storeCta: 'Commander sur ctwtech.store',
        quoteCta: 'Demander un Devis Pose',
      },
    ],
    storeHeading: 'Boutique en Ligne Officielle & Catalogue Numérique',
    storeSubheading: 'Consultez nos équipements réseau, kits CCTV, accessoires Starlink, radios et climatisation sur www.ctwtech.store.',
    storeDescription: 'Commandez à l’unité ou par projet en ligne avec retrait à Georgetown ou livraison dans tout le Guyana, avec garantie CT Williams Technologies.',
    storeHighlights: ['Achat Direct sur www.ctwtech.store', 'Stock Local & Pièces Origine', 'Profil Entreprise Téléchargeable'],
    visitStoreCta: 'Visiter www.ctwtech.store',
    downloadProfileCta: 'Ouvrir le Profil Entreprise',
    qrCaption: 'Scannez avec votre téléphone pour ouvrir www.ctwtech.store',
    qrAriaLabel: 'Code QR vers la boutique en ligne www.ctwtech.store',
    partnersHeading: 'Écosystème Technologique & Partenaires Agréés',
    partnersSubheading: 'Intégration certifiée auprès des leaders mondiaux des télécommunications, de la sécurité, des réseaux et du génie climatique.',
    partners: PARTNER_BRANDS,
    trademarkNote: 'Les noms et marques des fabricants appartiennent à leurs propriétaires respectifs.',
  },
  pt: {
    promotionsHeading: 'Pacotes em Destaque e Promoções',
    promotionsSubheading: 'Kits de hardware pré-configurados prontos para compra direta em nossa loja online ou instalação turnkey.',
    promotions: [
      {
        id: 'promo-starlink',
        solutionSlug: 'starlink',
        title: 'Pacote Starlink Continuidade Corporativa',
        summary: 'Kit satélite de órbita baixa com suporte contra ventos fortes, proteção contra surtos e failover automático Dual-WAN.',
        deliverables: ['Kit Hardware Starlink Standard Gen 3', 'Suporte Aterrado e Proteção Surge', 'Configuração Failover Dual-WAN'],
        storeCta: 'Comprar em ctwtech.store',
        quoteCta: 'Solicitar Instalação',
      },
      {
        id: 'promo-cctv',
        solutionSlug: 'cctv',
        title: 'Kit Segurança Perimetral 4K Visão Noturna',
        summary: 'Quatro câmeras IP Ultra-HD de 8MP com visão noturna colorida, gravador NVR criptografado e acesso remoto móvel.',
        deliverables: ['4x Câmeras IP 4K IA Visão Noturna', 'Gravador NVR PoE+ e Armazenamento', 'Acesso Remoto via Smartphone'],
        storeCta: 'Comprar em ctwtech.store',
        quoteCta: 'Solicitar Instalação',
      },
      {
        id: 'promo-climate',
        solutionSlug: 'air-conditioning',
        title: 'Kit Climatização Inverter + Protetor de Tensão',
        summary: 'Ar-condicionado Split Inverter Innovair de alta eficiência com protetor eletrônico de tensão e instalação certificada.',
        deliverables: ['Unidade Split Inverter Innovair', 'Protetor Eletrônico contra Surtos', 'Instalação em Cobre a Vácuo'],
        storeCta: 'Comprar em ctwtech.store',
        quoteCta: 'Solicitar Instalação',
      },
    ],
    storeHeading: 'Loja Online Oficial e Catálogo Digital',
    storeSubheading: 'Confira disponibilidade de redes, kits CFTV, suportes Starlink, rádios e climatização em www.ctwtech.store.',
    storeDescription: 'Compre itens avulsos ou kits completos online com retirada em Georgetown ou entrega em toda a Guiana, com garantia CTWT.',
    storeHighlights: ['Compra Direta em www.ctwtech.store', 'Estoque Local e Peças Originais', 'Perfil Corporativo para Download'],
    visitStoreCta: 'Acessar www.ctwtech.store',
    downloadProfileCta: 'Abrir Perfil Corporativo',
    qrCaption: 'Aponte a câmera do celular para abrir www.ctwtech.store',
    qrAriaLabel: 'Código QR para a loja online www.ctwtech.store',
    partnersHeading: 'Ecossistema Tecnológico e Parceiros Autorizados',
    partnersSubheading: 'Integração certificada com fabricantes líderes globais em telecomunicações, segurança, redes e climatização.',
    partners: PARTNER_BRANDS,
    trademarkNote: 'As marcas registradas pertencem aos seus respectivos proprietários.',
  },
  zh: {
    promotionsHeading: '精选工程套装与限时优惠',
    promotionsSubheading: '预先匹配优化的硬件套装，支持前往官方在线商城直接下单，或由乔治敦工程团队提供上门安装。',
    promotions: [
      {
        id: 'promo-starlink',
        solutionSlug: 'starlink',
        title: 'Starlink 企业双链路连续性套装',
        summary: '包含 Starlink 标准版终端、抗强风屋顶支架、防雷浪涌保护器及企业防火墙双 WAN 自动容灾配置。',
        deliverables: ['Starlink Standard Gen 3 全套硬件', '接地抗风支架与防雷保护器', '双 WAN 自动容灾切换调试'],
        storeCta: '前往 ctwtech.store 选购',
        quoteCta: '预约工程安装报价',
      },
      {
        id: 'promo-cctv',
        solutionSlug: 'cctv',
        title: '4K 全彩夜视周界安防四摄套装',
        summary: '四台 800 万像素超高清全彩夜视 IP 摄像机，配 PoE 网络录像机、加密存储及手机实时远程监控。',
        deliverables: ['4x 4K AI 全彩夜视网络摄像机', 'PoE+ NVR 录像机与监控专用盘', 'iOS / Android 加密远程查看'],
        storeCta: '前往 ctwtech.store 选购',
        quoteCta: '预约工程安装报价',
      },
      {
        id: 'promo-climate',
        solutionSlug: 'air-conditioning',
        title: '高能效变频空调与稳压保护套装',
        summary: '授权 Innovair 高效变频分体空调，搭配智能防浪涌稳压保护器与抽真空标准铜管工程安装。',
        deliverables: ['Innovair 高能效变频空调机组', '智能电子稳压防浪涌保护器', '抽真空保压铜管标准施工'],
        storeCta: '前往 ctwtech.store 选购',
        quoteCta: '预约工程安装报价',
      },
    ],
    storeHeading: '官方在线商城与数字产品目录',
    storeSubheading: '欢迎直接访问 www.ctwtech.store 浏览现货硬件库存、网络设备、CCTV 监控套装、Starlink 配件与对讲机。',
    storeDescription: '支持单品或整套项目在线下单，提供乔治敦本地自提或圭亚那全境配送，并享受 CT Williams Technologies 原厂质保与技术支持。',
    storeHighlights: ['访问 www.ctwtech.store 在线直购', '圭亚那本地现货与原厂备件', '可下载企业技术简介'],
    visitStoreCta: '访问 www.ctwtech.store',
    downloadProfileCta: '打开企业技术简介',
    qrCaption: '使用手机相机扫描二维码直达 www.ctwtech.store',
    qrAriaLabel: '前往 CT Williams Technologies 官方在线商城 www.ctwtech.store 的二维码',
    partnersHeading: '授权技术生态与合作伙伴',
    partnersSubheading: '与全球领先的卫星通信、网络架构、智能安防、语音总机及精密空调制造商建立认证合作。',
    partners: PARTNER_BRANDS,
    trademarkNote: '上述制造商名称及商标均归其各自所有者所有，仅用于说明本司支持的硬件技术生态。',
  },
};
