import type { SolutionSlug } from './solutionRoutes';

export type ScopeSiteType = 'corporate' | 'mining' | 'retail' | 'maritime';
export type ScopeUrgency = 'immediate' | 'planned' | 'budgeting';
export type ScopeSystemSlug = SolutionSlug;

export const SCOPE_SITE_OPTIONS: readonly ScopeSiteType[] = [
  'corporate',
  'mining',
  'retail',
  'maritime',
] as const;

export const SCOPE_SYSTEM_OPTIONS: readonly ScopeSystemSlug[] = [
  'starlink',
  'cctv',
  'networking',
  'wifi',
  'pbx',
  'radio',
  'access-control',
  'time-attendance',
  'automatic-doors',
  'air-conditioning',
] as const;

export const SCOPE_URGENCY_OPTIONS: readonly ScopeUrgency[] = [
  'immediate',
  'planned',
  'budgeting',
] as const;

export interface ScopeBuilderCopy {
  heading: string;
  subheading: string;
  stepSiteLabel: string;
  stepSystemsLabel: string;
  stepUrgencyLabel: string;
  multiSelectHint: string;
  previewLabel: string;
  applyToFormCta: string;
  appliedBadge: string;
  whatsappCta: string;
  briefHeader: string;
  fieldSite: string;
  fieldSystems: string;
  fieldUrgency: string;
  sites: Record<ScopeSiteType, { label: string; detail: string }>;
  systems: Record<ScopeSystemSlug, string>;
  urgencies: Record<ScopeUrgency, { label: string; detail: string }>;
}

const SCOPE_BUILDER_COPY: Record<string, ScopeBuilderCopy> = {
  en: {
    heading: 'Project Scope Builder',
    subheading:
      'Configure your site profile, required engineering systems, and deployment timeline to pre-fill a technical quote brief.',
    stepSiteLabel: 'Site Environment',
    stepSystemsLabel: 'Required Systems',
    stepUrgencyLabel: 'Deployment Window',
    multiSelectHint: 'Select one or more systems',
    previewLabel: 'Generated Technical Brief',
    applyToFormCta: 'Load Scope into Quote Form',
    appliedBadge: 'Loaded into form below',
    whatsappCta: 'Send Scope via WhatsApp',
    briefHeader: '[TECHNICAL PROJECT SCOPE]',
    fieldSite: 'Site Environment',
    fieldSystems: 'Systems',
    fieldUrgency: 'Timeline',
    sites: {
      corporate: { label: 'Corporate HQ / Office', detail: 'Multi-floor enterprise & server rooms' },
      mining: { label: 'Mining / Interior Remote Site', detail: 'Off-grid, rugged & camp operations' },
      retail: { label: 'Retail / Mall / Commercial', detail: 'High-traffic stores & warehouses' },
      maritime: { label: 'Maritime / Port / Offshore', detail: 'Vessels, wharves & coastal hubs' },
    },
    systems: {
      starlink: 'Starlink Enterprise & Failover',
      cctv: 'IP Surveillance & CCTV 4K',
      networking: 'Enterprise Networking & Fiber',
      wifi: 'Enterprise Wi-Fi & Point-to-Point',
      pbx: 'IP-PBX & VoIP Telephony',
      radio: 'Two-Way Digital Radio Systems',
      'access-control': 'Smart Access Control',
      'time-attendance': 'Biometric Time & Attendance',
      'automatic-doors': 'Automatic Doors & Entry',
      'air-conditioning': 'Commercial HVAC & Cooling',
    },
    urgencies: {
      immediate: { label: 'Immediate (< 14 Days)', detail: 'Priority field mobilization' },
      planned: { label: 'Planned (30–60 Days)', detail: 'Scheduled commissioning' },
      budgeting: { label: 'Site Survey / RFP', detail: 'Engineering assessment & BoQ' },
    },
  },
  fr: {
    heading: 'Configurateur de Portée Technique',
    subheading:
      'Sélectionnez le type de site, les systèmes requis et votre calendrier pour pré-remplir une demande de devis structurée.',
    stepSiteLabel: 'Type de Site',
    stepSystemsLabel: 'Systèmes Requis',
    stepUrgencyLabel: 'Calendrier',
    multiSelectHint: 'Sélectionnez un ou plusieurs systèmes',
    previewLabel: 'Synthèse Technique Générée',
    applyToFormCta: 'Charger dans le Formulaire',
    appliedBadge: 'Chargé dans le formulaire',
    whatsappCta: 'Envoyer via WhatsApp',
    briefHeader: '[PORTÉE TECHNIQUE DU PROJET]',
    fieldSite: 'Environnement',
    fieldSystems: 'Systèmes',
    fieldUrgency: 'Échéance',
    sites: {
      corporate: { label: 'Siège Social / Bureaux', detail: 'Réseaux d’entreprise et salles serveurs' },
      mining: { label: 'Site Minier / Intérieur Isolé', detail: 'Opérations distantes et camps' },
      retail: { label: 'Commerce / Entrepôt', detail: 'Points de vente et zones logistiques' },
      maritime: { label: 'Maritime / Port / Offshore', detail: 'Navires, quais et bases côtières' },
    },
    systems: {
      starlink: 'Starlink Entreprise & Secours',
      cctv: 'Vidéosurveillance IP / CCTV 4K',
      networking: 'Réseaux & Fibre Optique',
      wifi: 'Wi-Fi Entreprise & Liaisons Sans Fil',
      pbx: 'Téléphonie IP-PBX & VoIP',
      radio: 'Radiocommunication Numérique',
      'access-control': 'Contrôle d’Accès Intelligent',
      'time-attendance': 'Pointage Biométrique & Présence',
      'automatic-doors': 'Portes Automatiques & Entrées',
      'air-conditioning': 'Climatisation Commerciale HVAC',
    },
    urgencies: {
      immediate: { label: 'Immédiat (< 14 Jours)', detail: 'Mobilisation prioritaire' },
      planned: { label: 'Planifié (30–60 Jours)', detail: 'Mise en service programmée' },
      budgeting: { label: 'Étude de Site / Appel d’Offres', detail: 'Évaluation technique et devis' },
    },
  },
  es: {
    heading: 'Configurador de Alcance Técnico',
    subheading:
      'Define el tipo de sitio, los sistemas requeridos y el plazo para pre-llenar una solicitud de cotización lista para ingeniería.',
    stepSiteLabel: 'Tipo de Sitio',
    stepSystemsLabel: 'Sistemas Requeridos',
    stepUrgencyLabel: 'Plazo de Despliegue',
    multiSelectHint: 'Selecciona uno o más sistemas',
    previewLabel: 'Resumen Técnico Generado',
    applyToFormCta: 'Cargar en el Formulario',
    appliedBadge: 'Cargado en el formulario',
    whatsappCta: 'Enviar Alcance por WhatsApp',
    briefHeader: '[ALCANCE TÉCNICO DE PROYECTO]',
    fieldSite: 'Tipo de Sitio',
    fieldSystems: 'Sistemas',
    fieldUrgency: 'Plazo',
    sites: {
      corporate: { label: 'Oficina Corporativa / Sede', detail: 'Edificios empresariales y cuartos de rack' },
      mining: { label: 'Minería / Sitio Remoto Interior', detail: 'Operaciones aisladas y campamentos' },
      retail: { label: 'Retail / Centro Comercial', detail: 'Tiendas, bodegas y alto tráfico' },
      maritime: { label: 'Marítimo / Puerto / Offshore', detail: 'Embarcaciones, muelles y bases costeras' },
    },
    systems: {
      starlink: 'Starlink Empresarial y Failover',
      cctv: 'Videovigilancia IP / CCTV 4K',
      networking: 'Redes Empresariales y Fibra',
      wifi: 'Wi-Fi Empresarial y Enlaces PtP',
      pbx: 'Telefonía IP-PBX y VoIP',
      radio: 'Radiocomunicación Digital Dos Vías',
      'access-control': 'Control de Acceso Inteligente',
      'time-attendance': 'Control Biométrico de Asistencia',
      'automatic-doors': 'Puertas Automáticas y Accesos',
      'air-conditioning': 'Climatización Comercial HVAC',
    },
    urgencies: {
      immediate: { label: 'Inmediato (< 14 Días)', detail: 'Movilización prioritaria en campo' },
      planned: { label: 'Planificado (30–60 Días)', detail: 'Despliegue programado' },
      budgeting: { label: 'Levantamiento / Licitación', detail: 'Evaluación técnica y presupuesto' },
    },
  },
  pt: {
    heading: 'Configurador de Escopo Técnico',
    subheading:
      'Defina o perfil do local, os sistemas necessários e o prazo para preencher automaticamente um resumo técnico de cotação.',
    stepSiteLabel: 'Tipo de Local',
    stepSystemsLabel: 'Sistemas Necessários',
    stepUrgencyLabel: 'Prazo de Implantação',
    multiSelectHint: 'Selecione um ou mais sistemas',
    previewLabel: 'Resumo Técnico Gerado',
    applyToFormCta: 'Carregar no Formulário',
    appliedBadge: 'Carregado no formulário',
    whatsappCta: 'Enviar Escopo no WhatsApp',
    briefHeader: '[ESCOPO TÉCNICO DO PROJETO]',
    fieldSite: 'Tipo de Local',
    fieldSystems: 'Sistemas',
    fieldUrgency: 'Prazo',
    sites: {
      corporate: { label: 'Sede Corporativa / Escritório', detail: 'Ambientes corporativos e salas de rack' },
      mining: { label: 'Mineração / Local Remoto', detail: 'Operações no interior e acampamentos' },
      retail: { label: 'Varejo / Shopping / Comercial', detail: 'Lojas, depósitos e alto fluxo' },
      maritime: { label: 'Marítimo / Porto / Offshore', detail: 'Embarcações, cais e bases costeiras' },
    },
    systems: {
      starlink: 'Starlink Corporativo e Failover',
      cctv: 'CFTV IP 4K e Monitoramento',
      networking: 'Redes Corporativas e Fibra',
      wifi: 'Wi-Fi Corporativo e Links PtP',
      pbx: 'Telefonia IP-PBX e VoIP',
      radio: 'Rádio Comunicação Digital',
      'access-control': 'Controle de Acesso Inteligente',
      'time-attendance': 'Ponto Biométrico e Frequência',
      'automatic-doors': 'Portas Automáticas e Acessos',
      'air-conditioning': 'Climatização Comercial HVAC',
    },
    urgencies: {
      immediate: { label: 'Imediato (< 14 Dias)', detail: 'Mobilização prioritária em campo' },
      planned: { label: 'Planejado (30–60 Dias)', detail: 'Implantação programada' },
      budgeting: { label: 'Vistoria Técnica / RFP', detail: 'Avaliação e orçamento detalhado' },
    },
  },
  zh: {
    heading: '项目技术范围配置器',
    subheading:
      '选择场地类型、所需系统与部署周期，一键生成工程报价需求并填入下方表单。',
    stepSiteLabel: '场地环境',
    stepSystemsLabel: '所需系统',
    stepUrgencyLabel: '部署周期',
    multiSelectHint: '可多选系统模块',
    previewLabel: '已生成技术摘要',
    applyToFormCta: '填入下方报价表单',
    appliedBadge: '已载入下方表单',
    whatsappCta: '通过 WhatsApp 发送需求',
    briefHeader: '[工程项目范围摘要]',
    fieldSite: '场地环境',
    fieldSystems: '所需系统',
    fieldUrgency: '部署周期',
    sites: {
      corporate: { label: '企业总部 / 办公楼', detail: '多层办公与机房基础设施' },
      mining: { label: '矿业 / 内陆偏远营地', detail: '离网与高可靠野外作业现场' },
      retail: { label: '商业零售 / 商场仓储', detail: '高客流门店与物流中心' },
      maritime: { label: '海事 / 港口 / 离岸平台', detail: '船舶、码头与沿海枢纽' },
    },
    systems: {
      starlink: 'Starlink 企业卫星通信与热备',
      cctv: '4K IP 安防监控 (CCTV)',
      networking: '企业网络与光纤工程',
      wifi: '企业级 Wi-Fi 与无线桥接',
      pbx: 'IP-PBX 企业语音通信系统',
      radio: '数字对讲与集群无线电',
      'access-control': '智能门禁控制系统',
      'time-attendance': '生物识别考勤管理',
      'automatic-doors': '自动门禁通道系统',
      'air-conditioning': '商用暖通空调 (HVAC)',
    },
    urgencies: {
      immediate: { label: '紧急部署 (< 14 天)', detail: '优先安排现场工程师进场' },
      planned: { label: '计划实施 (30–60 天)', detail: '按项目排期交付验收' },
      budgeting: { label: '现场勘测 / 招标预算', detail: '技术勘察与物料清单评估' },
    },
  },
};

export function getScopeBuilderCopy(locale: string): ScopeBuilderCopy {
  return SCOPE_BUILDER_COPY[locale] ?? SCOPE_BUILDER_COPY.en;
}

export interface ScopeSelectionInput {
  locale: string;
  siteType: ScopeSiteType;
  systems: readonly ScopeSystemSlug[];
  urgency: ScopeUrgency;
}

export interface BuiltEngineeringScope {
  primarySolution: SolutionSlug;
  brief: string;
}

export function buildEngineeringScopeBrief(input: ScopeSelectionInput): BuiltEngineeringScope {
  const copy = getScopeBuilderCopy(input.locale);
  const effectiveSystems: readonly ScopeSystemSlug[] =
    input.systems.length > 0 ? input.systems : ['starlink'];
  const primarySolution: SolutionSlug = effectiveSystems[0];

  const siteLabel = copy.sites[input.siteType].label;
  const systemsText = effectiveSystems.map((slug) => copy.systems[slug]).join(', ');
  const urgencyLabel = copy.urgencies[input.urgency].label;

  const brief = [
    copy.briefHeader,
    `${copy.fieldSite}: ${siteLabel}`,
    `${copy.fieldSystems}: ${systemsText}`,
    `${copy.fieldUrgency}: ${urgencyLabel}`,
  ].join('\n');

  return { primarySolution, brief };
}
