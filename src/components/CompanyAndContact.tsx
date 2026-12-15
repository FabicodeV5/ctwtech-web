import { CompanySection } from './CompanySection';
import { GuyanaCoverageMap } from './GuyanaCoverageMap';
import { SiteScopeBuilder } from './SiteScopeBuilder';
import { useEffect, useState, type FormEvent } from 'react';
import { buildEngineeringScopeBrief } from '../data/siteScopeBuilder';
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



const CONFIDENTIAL_OPTION_LABEL: Record<string, string> = {
  en: 'Confidential Report / Speak Up',
  fr: 'Signalement Confidentiel / Speak Up',
  es: 'Reporte Confidencial / Speak Up',
  pt: 'Relato Confidencial / Speak Up',
  zh: '保密反馈 / 合规举报',
};

const COOLDOWN_NOTICE: Record<string, string> = {
  en: 'Please wait 15 seconds before sending another request.',
  fr: 'Veuillez patienter 15 secondes avant un nouvel envoi.',
  es: 'Por favor espera 15 segundos antes de enviar otra solicitud.',
  pt: 'Aguarde 15 segundos antes de enviar outra solicitação.',
  zh: '请等待 15 秒后再提交新的请求。',
};

export interface ContactPrefillPayload {
  solution: SolutionSlug;
  nonce: number;
}

interface CompanyAndContactProps {
  contactPrefill?: ContactPrefillPayload | null;
}

export function CompanyAndContact({ contactPrefill = null }: CompanyAndContactProps) {
  const { locale } = useLocale();
  const content = CORPORATE_CONTENT[locale];
  const directory = BRANCH_DIRECTORY[locale];
  const solutions = getAllSolutionsForNav(locale);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<SolutionSlug | 'confidential'>('starlink');
  const [message, setMessage] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [delivery, setDelivery] = useState<FormDeliveryState | null>(null);

  const cleanName = fullName.trim();
  const cleanEmail = email.trim();
  const cleanPhone = phone.trim();
  const cleanMessage = message.trim();
  const summaryBody = `Name: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone || 'N/A'}\nSolution: ${(selectedSlug === 'confidential' ? CONFIDENTIAL_OPTION_LABEL[locale] : SOLUTION_NAV_LABELS[locale][selectedSlug])}\nDetails: ${cleanMessage}`;

  useEffect(() => {
    if (!contactPrefill?.solution || !contactPrefill.nonce) return;
    const built = buildEngineeringScopeBrief({
      locale,
      siteType: 'corporate',
      systems: [contactPrefill.solution],
      urgency: 'planned',
    });
    setSelectedSlug(built.primarySolution);
    setMessage(built.brief);
    setDelivery(null);
    setErrorMsg(null);
  }, [contactPrefill?.nonce, contactPrefill?.solution, locale]);

  const handleApplyScope = (scope: { primarySolution: SolutionSlug; brief: string }) => {
    setSelectedSlug(scope.primarySolution);
    setMessage(scope.brief);
    setDelivery(null);
    setErrorMsg(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!cleanName || !cleanEmail || !cleanMessage) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const result = await deliverFormPayload(
        'contact',
        {
          fullName: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          solution: selectedSlug,
          message: cleanMessage,
          locale,
        },
        { honeypot: websiteTrap, cooldownScope: 'contact' }
      );
      if (result.deliveredVia === 'blocked') {
        if (result.blockedReason === 'cooldown') {
          setErrorMsg(COOLDOWN_NOTICE[locale] ?? COOLDOWN_NOTICE.en);
        }
        return;
      }
      setDelivery({ mode: result.deliveredVia, referenceId: result.referenceId });
    } catch {
      setErrorMsg(directory.deliveryErrorLabel);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <CompanySection />

      <section id="contact" className="scroll-mt-24 border-t border-slate-200 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#030D22] sm:text-4xl lg:text-5xl">
              {content.contactHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{content.contactSubheading}</p>
          </div>

          <SiteScopeBuilder
            onApplyScope={handleApplyScope}
            prefillSystem={contactPrefill?.solution ?? null}
            prefillNonce={contactPrefill?.nonce ?? 0}
          />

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

              <GuyanaCoverageMap />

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
                      <select id="ctwt-contact-solution" value={selectedSlug} onChange={(e) => setSelectedSlug(e.target.value as SolutionSlug | 'confidential')} className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#030D22] outline-none focus:border-[#0A2B6E]">
                        {solutions.map((sol) => (<option key={sol.slug} value={sol.slug}>{sol.label}</option>))}
                  <option value="confidential">{CONFIDENTIAL_OPTION_LABEL[locale]}</option>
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
