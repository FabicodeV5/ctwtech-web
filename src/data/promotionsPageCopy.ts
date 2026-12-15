import type { BRANCH_DIRECTORY } from './branchDirectory';
import type { SolutionSlug } from './solutionRoutes';
import { withBaseUrl } from '../utils/assetUrl';

export type PromotionsLocale = keyof typeof BRANCH_DIRECTORY;
export type PromotionCategoryFilter = 'all' | 'connectivity' | 'security' | 'networking';

export interface TierSpecLabels {
  scope: string;
  warranty: string;
  engineering: string;
  fulfillment: string;
}

const TIER_SPEC_LABELS: Record<PromotionsLocale, TierSpecLabels> = {
  en: { scope: 'Scope', warranty: 'Warranty & SLA', engineering: 'Engineering', fulfillment: 'Fulfillment' },
  fr: { scope: 'Périmètre', warranty: 'Garantie & SLA', engineering: 'Ingénierie', fulfillment: 'Exécution' },
  es: { scope: 'Alcance', warranty: 'Garantía y SLA', engineering: 'Ingeniería', fulfillment: 'Entrega' },
  pt: { scope: 'Escopo', warranty: 'Garantia e SLA', engineering: 'Engenharia', fulfillment: 'Execução' },
  zh: { scope: '部署范围', warranty: '质保与 SLA', engineering: '工程交付', fulfillment: '交付周期' },
};

const PROMO_COOLDOWN_NOTICE: Record<PromotionsLocale, string> = {
  en: 'Please wait 15 seconds before submitting another reservation.',
  fr: 'Veuillez patienter 15 secondes avant une nouvelle réservation.',
  es: 'Por favor espera 15 segundos antes de enviar otra reserva.',
  pt: 'Aguarde 15 segundos antes de enviar outra reserva.',
  zh: '请等待 15 秒后再提交新的预约。',
};

export interface PageUiCopy {
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  backLabel: string;
  statusTag: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  secondaryCta: string;
  pillars: [string, string, string];
  filterAll: string;
  filterConnectivity: string;
  filterSecurity: string;
  filterNetworking: string;
  campaignPrefix: string;
  reserveOfferCta: string;
  whatsappOfferCta: string;
  tiersHeading: string;
  tiersSubheading: string;
  tiers: Array<{
    code: string;
    name: string;
    scope: string;
    warranty: string;
    engineering: string;
    turnaround: string;
  }>;
  formHeading: string;
  formSubheading: string;
  bundleSelectLabel: string;
  nameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  companyLabel: string;
  notesLabel: string;
  submitCta: string;
  storeBannerTitle: string;
  storeBannerBody: string;
  relatedSolutionsTitle: string;
}

const PROMOTIONS_UI: Record<PromotionsLocale, PageUiCopy> = {
  en: {
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'Promotions & Deployment Offers',
    backLabel: 'Back to Overview',
    statusTag: 'ACTIVE DEPLOYMENT CAMPAIGNS · GUYANA & CARIBBEAN',
    heroTitle: 'Enterprise & Commercial Technology Promotions',
    heroSubtitle:
      'Turnkey hardware bundles, scheduled multi-site installations, and preferred commercial pricing engineered and backed by C T Williams Technologies Inc.',
    primaryCta: 'Reserve a Promotion Bundle',
    secondaryCta: 'Shop Instant Stock on www.ctwtech.store',
    pillars: [
      '01 / Turnkey Field Commissioning Included',
      '02 / Authorized Manufacturer Warranty & Spares',
      '03 / Mandela Ave HQ & Amazonia Mall Fulfillment',
    ],
    filterAll: 'All Campaigns',
    filterConnectivity: 'Satellite & Comms',
    filterSecurity: 'Surveillance & Access',
    filterNetworking: 'Networking & Power',
    campaignPrefix: 'CAMPAIGN',
    reserveOfferCta: 'Reserve This Offer',
    whatsappOfferCta: 'Ask Engineering Desk',
    tiersHeading: 'Commercial & Enterprise Volume Deployment Tiers',
    tiersSubheading:
      'Structured procurement terms for single offices, multi-branch retail networks, and industrial sites across Guyana.',
    tiers: [
      {
        code: 'TIER 01',
        name: 'Single-Site / SME Package',
        scope: '1 Location · Bundled Hardware + Mounting',
        warranty: '12-Month Manufacturer Warranty',
        engineering: 'On-site commissioning & configuration',
        turnaround: '48–72 Hours Dispatch',
      },
      {
        code: 'TIER 02',
        name: 'Multi-Branch Commercial',
        scope: '2–5 Locations · Preferred Fleet Pricing',
        warranty: 'Extended Commercial SLA Coverage',
        engineering: 'Unified central monitoring & cabling audit',
        turnaround: 'Dedicated Project Lead',
      },
      {
        code: 'TIER 03',
        name: 'Industrial & Campus Enterprise',
        scope: '6+ Locations · Custom Tender & Spares',
        warranty: 'Priority 24/7 NOC & Preventive Maintenance',
        engineering: 'Full architectural design & redundancy plan',
        turnaround: 'Scheduled Phased Rollout',
      },
    ],
    formHeading: 'Lock In Promotion Pricing & Schedule Site Assessment',
    formSubheading:
      'Select your preferred promotion package below. Our engineering desk will confirm stock allocation and installation scheduling.',
    bundleSelectLabel: 'Selected Promotion Campaign',
    nameLabel: 'Full Name',
    emailLabel: 'Work Email',
    phoneLabel: 'Phone / WhatsApp',
    companyLabel: 'Company or Organization',
    notesLabel: 'Site Location & Deployment Requirements',
    submitCta: 'Request Promotion Allocation',
    storeBannerTitle: 'Need Immediate Single-Unit Hardware Pickup?',
    storeBannerBody:
      'Browse live retail inventory and order directly online or pick up at Mandela Avenue HQ and Amazonia Mall.',
    relatedSolutionsTitle: 'Explore Core Engineering Divisions',
  },
  fr: {
    breadcrumbHome: 'Accueil',
    breadcrumbCurrent: 'Promotions & Offres de Déploiement',
    backLabel: 'Retour à l’accueil',
    statusTag: 'CAMPAGNES ACTIVES · GUYANA & CARAÏBES',
    heroTitle: 'Promotions Technologiques Entreprises & Commerces',
    heroSubtitle:
      'Packs matériels clés en main, installations multi-sites et tarifs préférentiels garantis par C T Williams Technologies Inc.',
    primaryCta: 'Réserver une Offre',
    secondaryCta: 'Boutique en ligne www.ctwtech.store',
    pillars: [
      '01 / Mise en service sur site incluse',
      '02 / Garantie constructeur agréée',
      '03 / Retrait Mandela Ave HQ & Amazonia Mall',
    ],
    filterAll: 'Toutes les offres',
    filterConnectivity: 'Satellite & Télécom',
    filterSecurity: 'Vidéosurveillance & Accès',
    filterNetworking: 'Réseau & Énergie',
    campaignPrefix: 'CAMPAGNE',
    reserveOfferCta: 'Réserver cette offre',
    whatsappOfferCta: 'Contacter un ingénieur',
    tiersHeading: 'Niveaux de Déploiement Commercial & Entreprise',
    tiersSubheading:
      'Conditions structurées pour bureaux uniques, réseaux multi-agences et sites industriels.',
    tiers: [
      {
        code: 'NIVEAU 01',
        name: 'Site Unique / PME',
        scope: '1 Site · Pack Matériel + Installation',
        warranty: 'Garantie constructeur 12 mois',
        engineering: 'Configuration et mise en service sur site',
        turnaround: 'Expédition 48–72 h',
      },
      {
        code: 'NIVEAU 02',
        name: 'Réseau Multi-Agences',
        scope: '2–5 Sites · Tarification Flotte Préférentielle',
        warranty: 'Couverture SLA Commerciale Étendue',
        engineering: 'Supervision centralisée et audit câblage',
        turnaround: 'Chef de projet dédié',
      },
      {
        code: 'NIVEAU 03',
        name: 'Industriel & Campus Entreprise',
        scope: '6+ Sites · Appel d’offres & Pièces de rechange',
        warranty: 'Support NOC 24/7 & Maintenance préventive',
        engineering: 'Architecture complète et plan de redondance',
        turnaround: 'Déploiement phasé planifié',
      },
    ],
    formHeading: 'Bloquer le Tarif Promotionnel & Planifier une Visite',
    formSubheading:
      'Sélectionnez votre offre ci-dessous pour confirmer la disponibilité matérielle et le calendrier d’installation.',
    bundleSelectLabel: 'Campagne Promotionnelle Sélectionnée',
    nameLabel: 'Nom complet',
    emailLabel: 'E-mail professionnel',
    phoneLabel: 'Téléphone / WhatsApp',
    companyLabel: 'Entreprise ou Organisation',
    notesLabel: 'Localisation du site et besoins techniques',
    submitCta: 'Demander l’allocation promotionnelle',
    storeBannerTitle: 'Besoin d’un retrait immédiat en magasin ?',
    storeBannerBody:
      'Consultez le stock disponible en ligne ou retirez votre équipement à Mandela Avenue HQ et Amazonia Mall.',
    relatedSolutionsTitle: 'Découvrir nos Divisions d’Ingénierie',
  },
  es: {
    breadcrumbHome: 'Inicio',
    breadcrumbCurrent: 'Promociones y Ofertas de Despliegue',
    backLabel: 'Volver al Inicio',
    statusTag: 'CAMPAÑAS ACTIVAS · GUYANA Y EL CARIBE',
    heroTitle: 'Promociones Tecnológicas Corporativas y Comerciales',
    heroSubtitle:
      'Paquetes llave en mano, instalaciones programadas multi-sede y precios preferenciales respaldados por C T Williams Technologies Inc.',
    primaryCta: 'Reservar Paquete Promocional',
    secondaryCta: 'Comprar en Línea en www.ctwtech.store',
    pillars: [
      '01 / Puesta en marcha en campo incluida',
      '02 / Garantía oficial de fabricante y repuestos',
      '03 / Entrega en Mandela Ave HQ y Amazonia Mall',
    ],
    filterAll: 'Todas las Campañas',
    filterConnectivity: 'Satélite y Telecom',
    filterSecurity: 'Videovigilancia y Acceso',
    filterNetworking: 'Redes y Energía',
    campaignPrefix: 'CAMPAÑA',
    reserveOfferCta: 'Reservar Esta Oferta',
    whatsappOfferCta: 'Consultar por WhatsApp',
    tiersHeading: 'Niveles de Despliegue Comercial y Empresarial',
    tiersSubheading:
      'Condiciones estructuradas de adquisición para oficinas individuales, cadenas multi-sucursal y plantas industriales.',
    tiers: [
      {
        code: 'NIVEL 01',
        name: 'Sede Única / PYME',
        scope: '1 Ubicación · Hardware + Montaje Certificado',
        warranty: 'Garantía de fabricante de 12 meses',
        engineering: 'Configuración y puesta en marcha en sitio',
        turnaround: 'Despacho en 48–72 horas',
      },
      {
        code: 'NIVEL 02',
        name: 'Comercial Multi-Sucursal',
        scope: '2–5 Ubicaciones · Precio Preferencial de Flota',
        warranty: 'Cobertura SLA Comercial Extendida',
        engineering: 'Monitoreo centralizado y auditoría de cableado',
        turnaround: 'Ingeniero de proyecto asignado',
      },
      {
        code: 'NIVEL 03',
        name: 'Industrial y Campus Corporativo',
        scope: '6+ Ubicaciones · Licitación y Stock de Repuestos',
        warranty: 'Soporte NOC 24/7 y mantenimiento preventivo',
        engineering: 'Diseño arquitectónico integral y redundancia',
        turnaround: 'Despliegue por fases programado',
      },
    ],
    formHeading: 'Asegurar Precio Promocional y Agendar Evaluación',
    formSubheading:
      'Selecciona la campaña de tu interés. Nuestro equipo de ingeniería confirmará disponibilidad de inventario y fecha de instalación.',
    bundleSelectLabel: 'Campaña Promocional Seleccionada',
    nameLabel: 'Nombre Completo',
    emailLabel: 'Correo Corporativo',
    phoneLabel: 'Teléfono / WhatsApp',
    companyLabel: 'Empresa u Organización',
    notesLabel: 'Ubicación del Proyecto y Requerimientos',
    submitCta: 'Solicitar Reserva de Promoción',
    storeBannerTitle: '¿Necesitas retiro inmediato de equipos individuales?',
    storeBannerBody:
      'Consulta inventario disponible en nuestra tienda en línea o retira directamente en Mandela Avenue HQ y Amazonia Mall.',
    relatedSolutionsTitle: 'Explorar Divisiones de Ingeniería',
  },
  pt: {
    breadcrumbHome: 'Início',
    breadcrumbCurrent: 'Promoções e Ofertas de Implantação',
    backLabel: 'Voltar ao Início',
    statusTag: 'CAMPANHAS ATIVAS · GUIANA E CARIBE',
    heroTitle: 'Promoções Tecnológicas Corporativas e Comerciais',
    heroSubtitle:
      'Pacotes completos prontos para operar, instalações multi-unidade e condições comerciais preferenciais da C T Williams Technologies Inc.',
    primaryCta: 'Reservar Pacote Promocional',
    secondaryCta: 'Loja Online www.ctwtech.store',
    pillars: [
      '01 / Comissionamento em campo incluído',
      '02 / Garantia oficial do fabricante',
      '03 / Atendimento Mandela Ave HQ e Amazonia Mall',
    ],
    filterAll: 'Todas as Campanhas',
    filterConnectivity: 'Satélite e Telecom',
    filterSecurity: 'Vigilância e Acesso',
    filterNetworking: 'Redes e Energia',
    campaignPrefix: 'CAMPANHA',
    reserveOfferCta: 'Reservar Esta Oferta',
    whatsappOfferCta: 'Falar com Engenharia',
    tiersHeading: 'Níveis de Implantação Comercial e Corporativa',
    tiersSubheading:
      'Condições estruturadas para escritórios únicos, redes multi-filial e operações industriais.',
    tiers: [
      {
        code: 'NÍVEL 01',
        name: 'Unidade Única / PME',
        scope: '1 Local · Hardware + Instalação Certificada',
        warranty: 'Garantia de fabricante de 12 meses',
        engineering: 'Configuração e ativação no local',
        turnaround: 'Envio em 48–72 horas',
      },
      {
        code: 'NÍVEL 02',
        name: 'Comercial Multi-Filial',
        scope: '2–5 Locais · Preço Preferencial de Frota',
        warranty: 'Cobertura SLA Comercial Estendida',
        engineering: 'Monitoramento centralizado e auditoria de rede',
        turnaround: 'Líder de projeto dedicado',
      },
      {
        code: 'NÍVEL 03',
        name: 'Industrial e Campus Corporativo',
        scope: '6+ Locais · Projeto Sob Medida e Peças Reserva',
        warranty: 'Suporte NOC 24/7 e manutenção preventiva',
        engineering: 'Projeto arquitetônico completo e redundância',
        turnaround: 'Implantação em fases programadas',
      },
    ],
    formHeading: 'Garantir Preço Promocional e Agendar Avaliação',
    formSubheading:
      'Selecione o pacote desejado abaixo. Nossa engenharia confirmará estoque e cronograma de instalação.',
    bundleSelectLabel: 'Campanha Promocional Selecionada',
    nameLabel: 'Nome Completo',
    emailLabel: 'E-mail Corporativo',
    phoneLabel: 'Telefone / WhatsApp',
    companyLabel: 'Empresa ou Organização',
    notesLabel: 'Localização e Requisitos Técnicos',
    submitCta: 'Solicitar Reserva da Promoção',
    storeBannerTitle: 'Precisa de retirada imediata de equipamentos?',
    storeBannerBody:
      'Confira o estoque disponível online ou retire diretamente em Mandela Avenue HQ e Amazonia Mall.',
    relatedSolutionsTitle: 'Explorar Divisões de Engenharia',
  },
  zh: {
    breadcrumbHome: '首页',
    breadcrumbCurrent: '促销与部署方案',
    backLabel: '返回概览',
    statusTag: '当前部署优惠 · 圭亚那及加勒比地区',
    heroTitle: '企业与商业技术部署优惠方案',
    heroSubtitle:
      '由 C T Williams Technologies Inc. 提供原厂认证硬件套装、多站点工程安装与企业级采购优惠。',
    primaryCta: '锁定优惠套装',
    secondaryCta: '访问在线商城 www.ctwtech.store',
    pillars: [
      '01 / 包含现场安装与工程调试',
      '02 / 原厂授权质保与备件支持',
      '03 / Mandela Ave 总部及 Amazonia Mall 交付',
    ],
    filterAll: '全部优惠',
    filterConnectivity: '卫星与通信',
    filterSecurity: '安防与门禁',
    filterNetworking: '网络与能源',
    campaignPrefix: '优惠项目',
    reserveOfferCta: '立即预订此优惠',
    whatsappOfferCta: '咨询工程团队',
    tiersHeading: '商业与企业批量部署等级',
    tiersSubheading: '面向单店办公室、多分支商业网络及工业园区的标准化采购支持。',
    tiers: [
      {
        code: '等级 01',
        name: '单站点 / 中小企业套装',
        scope: '1 个站点 · 硬件套装 + 专业安装',
        warranty: '12 个月原厂质保',
        engineering: '现场调试与系统配置',
        turnaround: '48–72 小时内安排交付',
      },
      {
        code: '等级 02',
        name: '多分支商业网络',
        scope: '2–5 个站点 · 批量优选价格',
        warranty: '扩展商业级 SLA 保障',
        engineering: '集中监控与布线评估',
        turnaround: '专属项目负责人跟进',
      },
      {
        code: '等级 03',
        name: '工业及大型园区企业级',
        scope: '6+ 个站点 · 定制标书与备件库',
        warranty: '7×24 小时 NOC 支持与预防性维护',
        engineering: '完整架构设计与冗余方案',
        turnaround: '分阶段计划部署',
      },
    ],
    formHeading: '锁定促销价格并预约现场勘测',
    formSubheading: '请选择下方的促销方案，我们的工程团队将尽快确认库存配额与安装排期。',
    bundleSelectLabel: '已选促销方案',
    nameLabel: '姓名',
    emailLabel: '工作邮箱',
    phoneLabel: '电话 / WhatsApp',
    companyLabel: '公司或机构名称',
    notesLabel: '项目地址与技术需求',
    submitCta: '提交优惠预订申请',
    storeBannerTitle: '需要立即采购单台现货设备？',
    storeBannerBody: '访问在线商城查看实时库存，或前往 Mandela Avenue 总部与 Amazonia Mall 门店自提。',
    relatedSolutionsTitle: '浏览核心工程业务板块',
  },
};

export function getPromotionsPageCopy(
  locale: PromotionsLocale
): PageUiCopy & { tierLabels: TierSpecLabels } {
  const base = PROMOTIONS_UI[locale] ?? PROMOTIONS_UI.en;
  const tierLabels = TIER_SPEC_LABELS[locale] ?? TIER_SPEC_LABELS.en;
  return { ...base, tierLabels };
}

export function getPromotionCooldownNotice(locale: string): string {
  return PROMO_COOLDOWN_NOTICE[locale as PromotionsLocale] ?? PROMO_COOLDOWN_NOTICE.en;
}

export function classifyPromotionBundle(bundle: {
  id?: string;
  title: string;
  summary: string;
}): Exclude<PromotionCategoryFilter, 'all'> {
  if (bundle.id === 'promo-starlink') return 'connectivity';
  if (bundle.id === 'promo-cctv') return 'security';
  if (bundle.id === 'promo-climate') return 'networking';

  const normalized = `${bundle.title} ${bundle.summary}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  if (/(starlink|satelit|satellite|pbx|voix|voz|voice|telecom|radio|antenn|卫星|通信|电话|对讲)/.test(normalized)) {
    return 'connectivity';
  }
  if (/(cctv|camar|camer|surveillance|vigilanc|biometr|acces|alarm|gate|securit|segur|监控|安防|摄像|门禁)/.test(normalized)) {
    return 'security';
  }
  return 'networking';
}

export interface PromotionBundleVisual {
  slug: SolutionSlug;
  visualCode: string;
  imageSrc?: string;
}

export function resolvePromotionBundleVisual(bundleId: string): PromotionBundleVisual {
  switch (bundleId) {
    case 'promo-starlink':
      return {
        slug: 'starlink',
        visualCode: 'STD-GEN3',
        imageSrc: withBaseUrl('/media/heroes/starlink.webp'),
      };
    case 'promo-cctv':
      return {
        slug: 'cctv',
        visualCode: 'IPC-4K-AI',
        imageSrc: withBaseUrl('/media/heroes/cctv.webp'),
      };
    case 'promo-climate':
      return {
        slug: 'air-conditioning',
        visualCode: 'INV-SPLIT',
        imageSrc: withBaseUrl('/media/heroes/air-conditioning.webp'),
      };
    default:
      return {
        slug: 'networking',
        visualCode: 'SDWAN-NGFW',
        imageSrc: withBaseUrl('/media/heroes/networking.webp'),
      };
  }
}

export function buildPromotionInquiry(input: {
  bundleTitle: string;
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  notes?: string;
}): { summary: string; webhookMessage: string; mailSubject: string } {
  const cleanName = input.fullName.trim();
  const cleanEmail = input.email.trim();
  const cleanPhone = (input.phone ?? '').trim();
  const cleanCompany = (input.company ?? '').trim();
  const cleanNotes = (input.notes ?? '').trim();

  const summary = `Promotion Campaign: ${input.bundleTitle}\nName: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone || 'N/A'}\nCompany: ${cleanCompany || 'N/A'}\nNotes: ${cleanNotes || 'N/A'}`;
  const webhookMessage = `[PROMOTION: ${input.bundleTitle}]\nCompany: ${cleanCompany || 'N/A'}\n${cleanNotes || 'N/A'}`;
  const mailSubject = `Promotion Reservation: ${input.bundleTitle}`;

  return { summary, webhookMessage, mailSubject };
}
