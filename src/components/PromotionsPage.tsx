import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { BRANCH_DIRECTORY } from '../data/branchDirectory';
import { CORPORATE_CONTENT } from '../data/corporateContent';
import { ONLINE_STORE_DISPLAY, buildOnlineStoreUrl, STORE_SHOWCASE_CONTENT } from '../data/promotionsAndStoreData';
import { getAllSolutionsForNav, getSolutionRouteHref, type SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { OFFICIAL_CONTACTS, buildMailtoUrl, buildWhatsAppUrl, deliverFormPayload } from '../services/formDelivery';

type AppLocale = keyof typeof BRANCH_DIRECTORY;

interface PromotionsPageProps {
  onSelectSolution: (slug: SolutionSlug) => void;
  onNavigateHome: (sectionHash?: string) => void;
}

interface PageUiCopy {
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

const PROMOTIONS_UI: Record<AppLocale, PageUiCopy> = {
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

type CategoryFilter = 'all' | 'connectivity' | 'security' | 'networking';

function classifyBundle(text: string): Exclude<CategoryFilter, 'all'> {
  const lower = text.toLowerCase();
  if (/(starlink|satellite|pbx|voice|telecom|radio|antenna)/.test(lower)) return 'connectivity';
  if (/(cctv|camera|surveillance|biometric|access|alarm|gate|security)/.test(lower)) return 'security';
  return 'networking';
}

interface QuoteState {
  mode: 'webhook' | 'manual';
  referenceId: string | null;
}

const PROMO_COOLDOWN_NOTICE: Record<string, string> = {
  en: 'Please wait 15 seconds before submitting another reservation.',
  fr: 'Veuillez patienter 15 secondes avant une nouvelle réservation.',
  es: 'Por favor espera 15 segundos antes de enviar otra reserva.',
  pt: 'Aguarde 15 segundos antes de enviar outra reserva.',
  zh: '请等待 15 秒后再提交新的预约。',
};

export function PromotionsPage({ onSelectSolution, onNavigateHome }: PromotionsPageProps) {
  const { locale } = useLocale();
  const ui = PROMOTIONS_UI[locale];
  const corporate = CORPORATE_CONTENT[locale];
  const storeData = STORE_SHOWCASE_CONTENT[locale];
  const directory = BRANCH_DIRECTORY[locale];
  const solutions = getAllSolutionsForNav(locale);
  const bundles = storeData.promotions;

  const [category, setCategory] = useState<CategoryFilter>('all');
  const [selectedBundleId, setSelectedBundleId] = useState<string>(() => bundles[0]?.id ?? '');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [quoteState, setQuoteState] = useState<QuoteState | null>(null);

  const filteredBundles = bundles.filter((item) => {
    if (category === 'all') return true;
    return classifyBundle([item.title, item.summary].join(' ')) === category;
  });

  const activeBundle = bundles.find((b) => b.id === selectedBundleId) ?? bundles[0];
  const activeBundleTitle = activeBundle ? activeBundle.title : 'General Promotion Inquiry';
  const cleanName = fullName.trim();
  const cleanEmail = email.trim();
  const cleanPhone = phone.trim();
  const cleanCompany = company.trim();
  const cleanNotes = notes.trim();
  const inquirySummary = `Promotion Campaign: ${activeBundleTitle}\nName: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone || 'N/A'}\nCompany: ${cleanCompany || 'N/A'}\nNotes: ${cleanNotes || 'N/A'}`;

  const handleSelectBundleForQuote = (bundleId: string) => {
    setSelectedBundleId(bundleId);
    setQuoteState(null);
    const target = document.getElementById('promotion-quote');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!cleanName || !cleanEmail) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const result = await deliverFormPayload(
        'contact',
        {
          fullName: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          solution: solutions[0]?.slug ?? ('starlink' as SolutionSlug),
          message: `[PROMOTION: ${activeBundleTitle}]\nCompany: ${cleanCompany || 'N/A'}\n${cleanNotes || 'N/A'}`,
          locale,
        },
        { honeypot: websiteTrap, cooldownScope: 'promotions' }
      );
      if (result.deliveredVia === 'blocked') {
        if (result.blockedReason === 'cooldown') {
          setErrorMsg(PROMO_COOLDOWN_NOTICE[locale] ?? PROMO_COOLDOWN_NOTICE.en);
        }
        return;
      }
      setQuoteState({ mode: result.deliveredVia, referenceId: result.referenceId });
    } catch {
      setErrorMsg(directory.deliveryErrorLabel);
    } finally {
      setSubmitting(false);
    }
  };

  const filterTabs: Array<{ key: CategoryFilter; label: string; count: number }> = [
    { key: 'all', label: ui.filterAll, count: bundles.length },
    {
      key: 'connectivity',
      label: ui.filterConnectivity,
      count: bundles.filter((item) => classifyBundle([item.title, item.summary].join(' ')) === 'connectivity').length,
    },
    {
      key: 'security',
      label: ui.filterSecurity,
      count: bundles.filter((item) => classifyBundle([item.title, item.summary].join(' ')) === 'security').length,
    },
    {
      key: 'networking',
      label: ui.filterNetworking,
      count: bundles.filter((item) => classifyBundle([item.title, item.summary].join(' ')) === 'networking').length,
    },
  ];

  return (
    <div data-promotions-page="true" className="bg-white text-[#030D22]">
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-slate-600">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('#home');
              }}
              className="hover:text-[#0A2B6E]"
            >
              {ui.breadcrumbHome}
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#030D22]">{ui.breadcrumbCurrent}</span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigateHome('#home')}
            className="ctwt-pressable inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#030D22] hover:border-[#0A2B6E] hover:text-[#0A2B6E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{ui.backLabel}</span>
          </button>
        </div>
      </div>

      <section className="ctwt-hero-backdrop border-b border-slate-800 bg-[#030D22] py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-block border-l-2 border-[#18D2D9] pl-3 font-mono text-xs font-semibold tracking-wider text-[#18D2D9] uppercase">
            {ui.statusTag}
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem]">
            {ui.heroTitle}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {ui.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#promotion-quote"
              className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-white px-6 py-3 text-sm font-semibold text-[#030D22] hover:bg-slate-100"
            >
              <span>{ui.primaryCta}</span>
              <ArrowRight className="h-4 w-4 text-[#0A2B6E]" />
            </a>
            <a
              href={buildOnlineStoreUrl('promotions_hero', locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:border-white"
            >
              <ShoppingBag className="h-4 w-4 text-[#18D2D9]" />
              <span>{ui.secondaryCta}</span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-300" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {ui.pillars.map((pillar) => (
              <div key={pillar} className="py-4 font-mono text-xs font-medium text-slate-200 md:px-6 md:first:pl-0 md:last:pr-0">
                {pillar}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="ctwt-no-scrollbar flex w-full flex-nowrap items-center gap-2 overflow-x-auto sm:w-auto sm:flex-wrap">
              {filterTabs.map((tab) => {
                const active = category === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setCategory(tab.key)}
                    aria-pressed={active}
                    className={
                      active
                        ? 'ctwt-pressable min-h-[40px] shrink-0 cursor-pointer rounded-sm bg-[#030D22] px-4 py-2 font-mono text-xs font-semibold text-white'
                        : 'ctwt-pressable min-h-[40px] shrink-0 cursor-pointer rounded-sm border border-slate-200 bg-slate-50 px-4 py-2 font-mono text-xs font-medium text-slate-700 hover:border-[#0A2B6E]'
                    }
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-xs text-slate-500">
              {filteredBundles.length} / {bundles.length}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {filteredBundles.map((bundle, idx) => {
              const highlights: readonly string[] = bundle.deliverables ?? [];
              return (
                <article
                  key={bundle.id}
                  className="flex flex-col justify-between rounded-md border border-slate-200 bg-white transition-colors duration-150 hover:border-[#0A2B6E]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 bg-[#030D22] px-6 py-4"><span className="rounded-sm bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white uppercase">{ui.campaignPrefix} {String(idx + 1).padStart(2, '0')}</span></div>

                    <div className="p-6 sm:p-7">
                      
                      <h2 className="font-display mt-1.5 text-xl font-bold text-[#030D22]">{bundle.title}</h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{bundle.summary}</p>

                      {highlights.length > 0 && (
                        <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                          {highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A2B6E]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-slate-200 bg-slate-50/70 p-5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => handleSelectBundleForQuote(bundle.id)}
                      className="ctwt-pressable inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#030D22] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0A2B6E]"
                    >
                      <span>{ui.reserveOfferCta}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={buildWhatsAppUrl('Hello CT Williams Engineering, I would like details on promotion: ' + bundle.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ctwt-pressable inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#030D22] hover:border-[#0A2B6E]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#0A2B6E]" />
                      <span>{ui.whatsappOfferCta}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[#030D22] sm:text-3xl">{ui.tiersHeading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{ui.tiersSubheading}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 border border-slate-200 bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {ui.tiers.map((tier) => (
              <div key={tier.code} className="p-7">
                <span className="font-mono text-xs font-semibold text-[#0A2B6E]">{tier.code}</span>
                <h3 className="font-display mt-2 text-lg font-bold text-[#030D22]">{tier.name}</h3>
                <dl className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] text-slate-400 uppercase">Scope</dt>
                    <dd className="mt-0.5 font-semibold text-slate-800">{tier.scope}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-slate-400 uppercase">Warranty & SLA</dt>
                    <dd className="mt-0.5 text-slate-700">{tier.warranty}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-slate-400 uppercase">Engineering</dt>
                    <dd className="mt-0.5 text-slate-700">{tier.engineering}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-slate-400 uppercase">Fulfillment</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#0A2B6E]">{tier.turnaround}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="promotion-quote" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#030D22] sm:text-3xl">{ui.formHeading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{ui.formSubheading}</p>
              </div>

              <div className="rounded-md border border-slate-200 bg-slate-50 p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#030D22]">
                  <ShieldCheck className="h-4 w-4 text-[#0A2B6E]" />
                  <span>{ui.storeBannerTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{ui.storeBannerBody}</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={buildOnlineStoreUrl('promotions_card', locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ctwt-pressable inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#0A2B6E] px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-[#030D22]"
                  >
                    <span>{ONLINE_STORE_DISPLAY}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={'tel:+' + OFFICIAL_CONTACTS.whatsappDigits}
                    className="ctwt-pressable inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-semibold text-[#030D22] hover:border-[#0A2B6E]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0A2B6E]" />
                    <span>{OFFICIAL_CONTACTS.whatsappDisplay}</span>
                  </a>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  {ui.relatedSolutionsTitle}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {solutions.slice(0, 6).map((sol) => (
                    <a
                      key={sol.slug}
                      href={getSolutionRouteHref(sol.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectSolution(sol.slug);
                      }}
                      className="rounded-sm border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0A2B6E] hover:text-[#0A2B6E]"
                    >
                      {sol.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-md border border-slate-200 bg-slate-50/70 p-6 sm:p-9 lg:col-span-7">
              {quoteState ? (
                <div role="status" className="rounded-md border border-slate-800 bg-[#030D22] p-7 text-white">
                  {quoteState.mode === 'webhook' ? (
                    <CheckCircle2 className="h-7 w-7 text-[#18D2D9]" />
                  ) : (
                    <AlertCircle className="h-7 w-7 text-amber-400" />
                  )}
                  <h3 className="font-display mt-3.5 text-lg font-bold">
                    {quoteState.mode === 'webhook' ? corporate.quoteSuccessTitle : directory.manualDispatchTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {quoteState.mode === 'webhook' ? corporate.quoteSuccessBody : directory.manualDispatchBody}
                  </p>
                  {quoteState.referenceId && (
                    <p className="mt-2 font-mono text-xs text-[#18D2D9]">{quoteState.referenceId}</p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(inquirySummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ctwt-pressable inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-xs font-semibold text-[#030D22] hover:bg-slate-100"
                    >
                      <MessageCircle className="h-4 w-4 text-[#0A2B6E]" />
                      <span>{directory.whatsappFallbackCta}</span>
                    </a>
                    <a
                      href={buildMailtoUrl('Promotion Reservation: ' + activeBundleTitle, inquirySummary)}
                      className="ctwt-pressable inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:border-white"
                    >
                      <Mail className="h-4 w-4 text-slate-300" />
                      <span>{directory.emailFallbackCta}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div aria-hidden="true" className="hidden">
                    <label htmlFor="ctwt-promo-website">Website</label>
                    <input
                      id="ctwt-promo-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteTrap}
                      onChange={(e) => setWebsiteTrap(e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="ctwt-promo-bundle" className="block text-xs font-semibold text-slate-700">
                      {ui.bundleSelectLabel}
                    </label>
                    <select
                      id="ctwt-promo-bundle"
                      value={selectedBundleId}
                      onChange={(e) => setSelectedBundleId(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#030D22] outline-none focus:border-[#0A2B6E]"
                    >
                      {bundles.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ctwt-promo-name" className="block text-xs font-semibold text-slate-700">
                        {ui.nameLabel}
                      </label>
                      <input
                        id="ctwt-promo-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ctwt-promo-email" className="block text-xs font-semibold text-slate-700">
                        {ui.emailLabel}
                      </label>
                      <input
                        id="ctwt-promo-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ctwt-promo-phone" className="block text-xs font-semibold text-slate-700">
                        {ui.phoneLabel}
                      </label>
                      <input
                        id="ctwt-promo-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ctwt-promo-company" className="block text-xs font-semibold text-slate-700">
                        {ui.companyLabel}
                      </label>
                      <div className="relative mt-1.5">
                        <Building2 className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
                        <input
                          id="ctwt-promo-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full rounded-sm border border-slate-300 bg-white py-2.5 pr-3.5 pl-9 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ctwt-promo-notes" className="block text-xs font-semibold text-slate-700">
                      {ui.notesLabel}
                    </label>
                    <textarea
                      id="ctwt-promo-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="rounded-sm border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="ctwt-pressable inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#030D22] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A2B6E] disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? directory.sendingLabel : ui.submitCta}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
