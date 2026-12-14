import { COMPANY_PROFILE_URL } from '../data/promotionsAndStoreData';
import { useLocale } from '../i18n/LocaleContext';
const COMPANY_HIGHLIGHT_COPY = {
  en: {
    tag: 'C T WILLIAMS TECHNOLOGIES INC. · GUYANA INFRASTRUCTURE',
    headline: 'Mission-Critical Systems Built for Continuous Operation',
    lead: 'From high-throughput Starlink links and enterprise fiber to commercial HVAC, smart access, and IP surveillance, we engineer and commission complete systems under one accountable roof.',
    metrics: [
      { value: '10+', label: 'Integrated Engineering Divisions' },
      { value: '2', label: 'Georgetown & Amazonia Hubs' },
      { value: '24/7', label: 'Enterprise Uptime & Field Readiness' },
    ],
    pillars: [
      {
        code: '01',
        title: 'Turnkey Field Execution',
        body: 'Site surveys, structured cabling, clean rack dressing, and tested commissioning—no fragmented handoffs.',
      },
      {
        code: '02',
        title: 'Genuine Hardware & Local Spares',
        body: 'Authorized systems backed by local technical support, replacement components, and long-term serviceability.',
      },
      {
        code: '03',
        title: 'Engineered for Local Conditions',
        body: 'Surge protection, thermal management, and remote-ready connectivity built for coastal and interior sites.',
      },
    ],
    profileCta: 'Open Company Profile',
    consultCta: 'Schedule Site Assessment',
  },
  fr: {
    tag: 'C T WILLIAMS TECHNOLOGIES INC. · INFRASTRUCTURE GUYANA',
    headline: 'Des Systèmes Critiques Conçus pour la Continuité',
    lead: 'De la connectivité Starlink et la fibre d’entreprise à la climatisation, au contrôle d’accès et à la vidéosurveillance IP, nous assurons l’ingénierie et la mise en service complète.',
    metrics: [
      { value: '10+', label: 'Pôles d’Ingénierie Intégrés' },
      { value: '2', label: 'Sites Georgetown & Amazonia' },
      { value: '24/7', label: 'Disponibilité & Intervention Terrain' },
    ],
    pillars: [
      {
        code: '01',
        title: 'Exécution Terrain Clé en Main',
        body: 'Études de site, câblage structuré, baies ordonnées et mise en service testée sans intermédiaires.',
      },
      {
        code: '02',
        title: 'Matériel Agréé & Pièces Locales',
        body: 'Équipements authentiques soutenus par un support technique local et des pièces de rechange.',
      },
      {
        code: '03',
        title: 'Adapté aux Environnements Exigeants',
        body: 'Protection contre les surtensions, maîtrise thermique et liaisons fiables sur la côte comme à l’intérieur.',
      },
    ],
    profileCta: 'Ouvrir le Profil Entreprise',
    consultCta: 'Planifier une Évaluation',
  },
  es: {
    tag: 'C T WILLIAMS TECHNOLOGIES INC. · INFRAESTRUCTURA EN GUYANA',
    headline: 'Sistemas Críticos Diseñados para Operar sin Interrupciones',
    lead: 'Desde conectividad Starlink y fibra empresarial hasta climatización, control de acceso y videovigilancia IP, diseñamos y ponemos en marcha soluciones completas bajo un mismo respaldo.',
    metrics: [
      { value: '10+', label: 'Divisiones de Ingeniería' },
      { value: '2', label: 'Sedes Georgetown y Amazonia' },
      { value: '24/7', label: 'Continuidad y Respuesta en Campo' },
    ],
    pillars: [
      {
        code: '01',
        title: 'Ejecución Integral en Campo',
        body: 'Levantamiento técnico, cableado estructurado, racks ordenados y pruebas de entrega sin terceros sueltos.',
      },
      {
        code: '02',
        title: 'Hardware Original y Repuestos',
        body: 'Equipos autorizados respaldados por soporte técnico local, componentes de reemplazo y mantenimiento.',
      },
      {
        code: '03',
        title: 'Listos para Clima y Sitios Remotos',
        body: 'Protección eléctrica, control térmico y enlaces estables para operaciones urbanas e interiores.',
      },
    ],
    profileCta: 'Abrir Perfil Corporativo',
    consultCta: 'Agendar Evaluación Técnica',
  },
  pt: {
    tag: 'C T WILLIAMS TECHNOLOGIES INC. · INFRAESTRUTURA NA GUIANA',
    headline: 'Sistemas Críticos Projetados para Operação Contínua',
    lead: 'Da conectividade Starlink e fibra corporativa à climatização, controle de acesso e vigilância IP, entregamos engenharia e comissionamento completo com responsabilidade única.',
    metrics: [
      { value: '10+', label: 'Frentes de Engenharia' },
      { value: '2', label: 'Unidades Georgetown e Amazonia' },
      { value: '24/7', label: 'Disponibilidade e Suporte em Campo' },
    ],
    pillars: [
      {
        code: '01',
        title: 'Execução Completa em Campo',
        body: 'Vistoria técnica, cabeamento estruturado, racks organizados e comissionamento testado de ponta a ponta.',
      },
      {
        code: '02',
        title: 'Hardware Original e Peças Locais',
        body: 'Sistemas autorizados com suporte técnico local, peças de reposição e manutenção contínua.',
      },
      {
        code: '03',
        title: 'Preparado para Locais Exigentes',
        body: 'Proteção contra surtos, eficiência térmica e conectividade estável para áreas urbanas e remotas.',
      },
    ],
    profileCta: 'Abrir Perfil da Empresa',
    consultCta: 'Agendar Avaliação Técnica',
  },
  zh: {
    tag: 'C T WILLIAMS TECHNOLOGIES INC. · 圭亚那基础设施工程',
    headline: '面向连续稳定运行的关键任务技术系统',
    lead: '涵盖 Starlink 卫星通信、企业光纤网络、精密空调、智能门禁与 IP 安防监控，提供从方案设计到现场调试的一体化交付。',
    metrics: [
      { value: '10+', label: '专业工程业务板块' },
      { value: '2', label: 'Georgetown 与 Amazonia 服务网点' },
      { value: '24/7', label: '高可用保障与现场响应' },
    ],
    pillars: [
      {
        code: '01',
        title: '全流程现场工程交付',
        body: '从现场勘测、结构化布线、机柜理线到联调测试，责任清晰、一次到位。',
      },
      {
        code: '02',
        title: '原厂正品与本地备件支持',
        body: '授权设备体系配合本地工程团队与备件供应，保障长期稳定运维。',
      },
      {
        code: '03',
        title: '适应复杂与偏远作业环境',
        body: '兼顾浪涌防护、散热温控与多链路冗余，满足沿海与内陆站点需求。',
      },
    ],
    profileCta: '查看公司简介',
    consultCta: '预约现场评估',
  },
} as const;

export function CompanySection() {
  const { locale } = useLocale();

  return (
    <section id="company" className="ctwt-company-backdrop relative scroll-mt-20 border-b border-slate-800 py-20 text-white sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#18D2D9]/45 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {COMPANY_HIGHLIGHT_COPY[locale].headline}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {COMPANY_HIGHLIGHT_COPY[locale].lead}
            </p>

            <div className="mt-8 flex justify-center">
              <a
                href={COMPANY_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/20 bg-white/5 px-7 py-3 text-sm font-medium text-white transition-colors hover:border-[#18D2D9] hover:bg-white/10"
              >
                <span>{COMPANY_HIGHLIGHT_COPY[locale].profileCta}</span>
              </a>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMPANY_HIGHLIGHT_COPY[locale].pillars.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-md border border-white/12 bg-[#030D22]/75 p-7 text-center transition-colors duration-150 hover:border-[#18D2D9]/60 active:border-[#18D2D9] focus-within:border-[#18D2D9]"
              >
                <h3 className="font-display text-lg font-bold text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
