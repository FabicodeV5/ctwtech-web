import { COMPANY_PROFILE_URL } from '../data/promotionsAndStoreData';
import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRANCH_DIRECTORY } from '../data/branchDirectory';
import { CORPORATE_CONTENT } from '../data/corporateContent';
import { SOLUTION_NAV_LABELS, getAllSolutionsForNav, type SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { OFFICIAL_CONTACTS, buildMailtoUrl, buildWhatsAppUrl, deliverFormPayload } from '../services/formDelivery';

interface FormDeliveryState {
  mode: 'webhook' | 'manual';
  referenceId: string | null;
}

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

export function CompanyAndContact() {
  const { locale } = useLocale();
  const content = CORPORATE_CONTENT[locale];
  const directory = BRANCH_DIRECTORY[locale];
  const solutions = getAllSolutionsForNav(locale);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<SolutionSlug>('starlink');
  const [message, setMessage] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [delivery, setDelivery] = useState<FormDeliveryState | null>(null);

  const summaryBody = `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nSolution: ${SOLUTION_NAV_LABELS[locale][selectedSlug]}\nDetails: ${message}`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const result = await deliverFormPayload(
        'contact',
        { fullName, email, phone, solution: selectedSlug, message, locale },
        { honeypot: websiteTrap }
      );
      if (result.deliveredVia === 'blocked') return;
      setDelivery({ mode: result.deliveredVia, referenceId: result.referenceId });
    } catch {
      setErrorMsg(directory.deliveryErrorLabel);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
            <section id="company" className="ctwt-company-backdrop scroll-mt-20 border-b border-slate-800 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-block border-l-2 border-[#18D2D9] pl-3 font-mono text-xs font-semibold tracking-wider text-[#18D2D9] uppercase">
                {COMPANY_HIGHLIGHT_COPY[locale].tag}
              </p>
              <h2 className="font-display mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {COMPANY_HIGHLIGHT_COPY[locale].headline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {COMPANY_HIGHLIGHT_COPY[locale].lead}
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#contact"
                  className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-white px-6 py-3 text-sm font-semibold text-[#030D22] hover:bg-slate-100"
                >
                  <span>{COMPANY_HIGHLIGHT_COPY[locale].consultCta}</span>
                </a>
                <a
                  href={COMPANY_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ctwt-pressable inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:border-[#18D2D9]"
                >
                  <span>{COMPANY_HIGHLIGHT_COPY[locale].profileCta}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-white/15 rounded-md border border-white/15 bg-[#030D22]/80 backdrop-blur-xs lg:col-span-5">
              {COMPANY_HIGHLIGHT_COPY[locale].metrics.map((m) => (
                <div key={m.label} className="p-4 text-center sm:p-5">
                  <p className="font-mono text-2xl font-bold text-[#18D2D9] sm:text-3xl">{m.value}</p>
                  <p className="mt-1.5 text-[11px] leading-snug text-slate-300 sm:text-xs">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMPANY_HIGHLIGHT_COPY[locale].pillars.map((pillar) => (
              <div
                key={pillar.code}
                className="rounded-md border border-white/12 bg-[#030D22]/75 p-6 transition-colors duration-150 hover:border-[#18D2D9]/60"
              >
                <span className="font-mono text-xs font-semibold text-[#18D2D9]">{pillar.code}</span>
                <h3 className="font-display mt-2.5 text-lg font-bold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-slate-200 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#030D22] sm:text-4xl lg:text-5xl">
              {content.contactHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{content.contactSubheading}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-5">
              <h3 className="font-display border-b border-slate-200 pb-3 text-lg font-bold text-[#030D22]">
                {directory.branchesTitle}
              </h3>

              <div className="divide-y divide-slate-200 border-b border-slate-200">
                {directory.branches.map((branch) => (
                  <div key={branch.id} className="py-5 first:pt-1">
                    <p className="font-display text-sm font-bold text-[#0A2B6E]">{branch.name}</p>
                    <div className="mt-2 flex items-start gap-2 text-xs text-slate-700">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <span className="ctwt-selectable">{branch.address}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <a href={`tel:${branch.phone.replace(/[^+\d]/g, '')}`} className="ctwt-selectable font-mono font-semibold text-[#030D22] hover:text-[#0A2B6E]">
                        {branch.phone}
                      </a>
                    </div>
                    <div className="mt-1.5 flex items-start gap-2 text-xs text-slate-500">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{branch.hours}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  {directory.directLinesLabel}
                </p>
                <ul className="mt-3 divide-y divide-slate-100 border-y border-slate-200 text-xs">
                  <li className="flex items-center justify-between gap-2 py-2.5">
                    <span className="text-slate-600">{directory.storeTextLabel}</span>
                    <a href="tel:+5922239666" className="ctwt-selectable font-mono font-semibold text-[#030D22] hover:text-[#0A2B6E]">
                      {OFFICIAL_CONTACTS.storeTextPhone}
                    </a>
                  </li>
                  <li className="flex items-center justify-between gap-2 py-2.5">
                    <span className="text-slate-600">{directory.whatsappLabel}</span>
                    <a href={buildWhatsAppUrl('Hello CT Williams Technologies, I have an inquiry.')} target="_blank" rel="noopener noreferrer" className="ctwt-selectable font-mono font-semibold text-[#0A2B6E] hover:underline">
                      {OFFICIAL_CONTACTS.whatsappDisplay}
                    </a>
                  </li>
                  <li className="flex items-center justify-between gap-2 py-2.5">
                    <span className="text-slate-600">{directory.usLineLabel}</span>
                    <a href="tel:+17189242247" className="ctwt-selectable font-mono font-semibold text-[#030D22] hover:text-[#0A2B6E]">
                      {OFFICIAL_CONTACTS.usPhone}
                    </a>
                  </li>
                  <li className="flex items-center justify-between gap-2 py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-slate-600">
                      <Mail className="h-3.5 w-3.5 text-slate-400" />
                      {content.emailLabel}
                    </span>
                    <a href={`mailto:${OFFICIAL_CONTACTS.email}`} className="ctwt-selectable font-mono font-semibold text-[#030D22] hover:text-[#0A2B6E]">
                      {OFFICIAL_CONTACTS.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-md border border-slate-200 bg-slate-50/70 p-7 lg:col-span-7 lg:p-9">
              <h3 className="font-display text-xl font-bold text-[#030D22]">{content.formTitle}</h3>

              {delivery ? (
                <div role="status" className="mt-6 rounded-md border border-slate-800 bg-[#030D22] p-7 text-white">
                  {delivery.mode === 'webhook' ? (
                    <CheckCircle2 className="h-7 w-7 text-[#18D2D9]" />
                  ) : (
                    <AlertCircle className="h-7 w-7 text-amber-400" />
                  )}
                  <h4 className="font-display mt-3.5 text-lg font-bold">
                    {delivery.mode === 'webhook' ? content.quoteSuccessTitle : directory.manualDispatchTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {delivery.mode === 'webhook' ? content.quoteSuccessBody : directory.manualDispatchBody}
                  </p>
                  {delivery.referenceId && (
                    <p className="mt-2 font-mono text-xs text-[#18D2D9]">{delivery.referenceId}</p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a href={buildWhatsAppUrl(summaryBody)} target="_blank" rel="noopener noreferrer" className="ctwt-pressable inline-flex items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-xs font-semibold text-[#030D22] hover:bg-slate-100">
                      <MessageCircle className="h-4 w-4 text-[#0A2B6E]" />
                      <span>{directory.whatsappFallbackCta}</span>
                    </a>
                    <a href={buildMailtoUrl(delivery.referenceId ? `Consultation Request (${delivery.referenceId})` : 'Consultation Request', summaryBody)} className="ctwt-pressable inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:border-white">
                      <Mail className="h-4 w-4 text-slate-300" />
                      <span>{directory.emailFallbackCta}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div aria-hidden="true" className="hidden">
                    <label htmlFor="ctwt-contact-website">Website</label>
                    <input id="ctwt-contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={websiteTrap} onChange={(e) => setWebsiteTrap(e.target.value)} />
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ctwt-contact-name" className="block text-xs font-semibold text-slate-700">{content.nameLabel}</label>
                      <input id="ctwt-contact-name" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder={content.namePlaceholder} className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]" />
                    </div>
                    <div>
                      <label htmlFor="ctwt-contact-email" className="block text-xs font-semibold text-slate-700">{content.emailInputLabel}</label>
                      <input id="ctwt-contact-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={content.emailPlaceholder} className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ctwt-contact-phone" className="block text-xs font-semibold text-slate-700">{content.phoneInputLabel}</label>
                      <input id="ctwt-contact-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={content.phonePlaceholder} className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]" />
                    </div>
                    <div>
                      <label htmlFor="ctwt-contact-solution" className="block text-xs font-semibold text-slate-700">{content.solutionSelectLabel}</label>
                      <select id="ctwt-contact-solution" value={selectedSlug} onChange={(e) => setSelectedSlug(e.target.value as SolutionSlug)} className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#030D22] outline-none focus:border-[#0A2B6E]">
                        {solutions.map((sol) => (<option key={sol.slug} value={sol.slug}>{sol.label}</option>))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ctwt-contact-message" className="block text-xs font-semibold text-slate-700">{content.messageLabel}</label>
                    <textarea id="ctwt-contact-message" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder={content.messagePlaceholder} className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E]" />
                  </div>
                  {errorMsg && (<p role="alert" className="rounded-sm border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">{errorMsg}</p>)}
                  <div className="flex flex-col items-stretch gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <button type="submit" disabled={submitting} className="ctwt-pressable inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#030D22] px-6 py-3 sm:w-auto text-sm font-semibold text-white transition-colors hover:bg-[#0A2B6E] disabled:opacity-60">
                      <Send className="h-4 w-4" />
                      <span>{submitting ? directory.sendingLabel : content.submitQuoteCta}</span>
                    </button>
                    <a href={buildWhatsAppUrl(summaryBody)} target="_blank" rel="noopener noreferrer" className="ctwt-pressable inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-5 py-3 text-xs sm:w-auto font-semibold text-[#030D22] hover:border-[#0A2B6E] hover:text-[#0A2B6E]">
                      <MessageCircle className="h-4 w-4 text-[#0A2B6E]" />
                      <span>{directory.whatsappFallbackCta}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
