import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send, Shield } from 'lucide-react';
import { BRANCH_DIRECTORY } from '../data/branchDirectory';
import { CORPORATE_CONTENT } from '../data/corporateContent';
import { SOLUTION_NAV_LABELS, getAllSolutionsForNav, type SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { OFFICIAL_CONTACTS, buildMailtoUrl, buildWhatsAppUrl, deliverFormPayload } from '../services/formDelivery';
import { SpotlightCard } from './SpotlightCard';

interface FormDeliveryState {
  mode: 'webhook' | 'manual';
  referenceId: string | null;
}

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
      <section id="company" className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50/70 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#030D22] sm:text-4xl lg:text-5xl">
              {content.companyHeading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">{content.companyLead}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{content.companyStory}</p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {content.pillars.map((pillar) => (
              <SpotlightCard key={pillar.title} className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs">
                <div className="relative z-10">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#030D22] text-[#18D2D9]">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-bold text-[#030D22]">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#030D22] sm:text-4xl lg:text-5xl">
              {content.contactHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{content.contactSubheading}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="ctwt-hero-backdrop relative overflow-hidden rounded-3xl p-8 text-white shadow-xl lg:col-span-5 lg:p-9">
              <div aria-hidden="true" className="ctwt-dotted-grid pointer-events-none absolute inset-0 opacity-20" />
              <div className="relative z-10 space-y-6">
                <h3 className="font-display text-xl font-bold text-white">{directory.branchesTitle}</h3>

                {directory.branches.map((branch) => (
                  <div key={branch.id} className="rounded-2xl border border-white/15 bg-[#030D22]/55 p-4 backdrop-blur-md">
                    <p className="font-display text-sm font-bold text-[#18D2D9]">{branch.name}</p>
                    <div className="mt-2 flex items-start gap-2 text-xs text-slate-200">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#18D2D9]" />
                      <span className="ctwt-selectable">{branch.address}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#18D2D9]" />
                      <a href={`tel:${branch.phone.replace(/[^+\d]/g, '')}`} className="ctwt-selectable font-mono font-semibold text-white hover:text-[#18D2D9]">
                        {branch.phone}
                      </a>
                    </div>
                    <div className="mt-1.5 flex items-start gap-2 text-[11px] text-slate-300">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#18D2D9]" />
                      <span>{branch.hours}</span>
                    </div>
                  </div>
                ))}

                <div className="border-t border-white/15 pt-5">
                  <p className="text-[11px] font-semibold tracking-wider text-[#18D2D9] uppercase">{directory.directLinesLabel}</p>
                  <ul className="mt-3 space-y-2 text-xs">
                    <li className="flex items-center justify-between gap-2">
                      <span className="text-slate-300">{directory.storeTextLabel}</span>
                      <a href="tel:+5922239666" className="ctwt-selectable font-mono font-semibold text-white hover:text-[#18D2D9]">{OFFICIAL_CONTACTS.storeTextPhone}</a>
                    </li>
                    <li className="flex items-center justify-between gap-2">
                      <span className="text-slate-300">{directory.whatsappLabel}</span>
                      <a href={buildWhatsAppUrl('Hello CT Williams Technologies, I have an inquiry.')} target="_blank" rel="noopener noreferrer" className="ctwt-selectable font-mono font-semibold text-[#18D2D9] hover:underline">
                        {OFFICIAL_CONTACTS.whatsappDisplay}
                      </a>
                    </li>
                    <li className="flex items-center justify-between gap-2">
                      <span className="text-slate-300">{directory.usLineLabel}</span>
                      <a href="tel:+17189242247" className="ctwt-selectable font-mono font-semibold text-white hover:text-[#18D2D9]">{OFFICIAL_CONTACTS.usPhone}</a>
                    </li>
                    <li className="flex items-center justify-between gap-2 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-slate-300"><Mail className="h-3.5 w-3.5 text-[#18D2D9]" />{content.emailLabel}</span>
                      <a href={`mailto:${OFFICIAL_CONTACTS.email}`} className="ctwt-selectable font-semibold text-white hover:text-[#18D2D9]">{OFFICIAL_CONTACTS.email}</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/95 bg-white p-8 shadow-lg shadow-slate-900/5 lg:col-span-7 lg:p-10">
              <h3 className="font-display text-2xl font-bold text-[#030D22]">{content.formTitle}</h3>

              {delivery ? (
                <div role="status" className="mt-6 rounded-2xl border border-[#18D2D9]/50 bg-[#030D22] p-7 text-white">
                  {delivery.mode === 'webhook' ? (
                    <CheckCircle2 className="h-9 w-9 text-[#18D2D9]" />
                  ) : (
                    <AlertCircle className="h-9 w-9 text-amber-400" />
                  )}
                  <h4 className="font-display mt-4 text-xl font-bold">
                    {delivery.mode === 'webhook' ? content.quoteSuccessTitle : directory.manualDispatchTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {delivery.mode === 'webhook' ? content.quoteSuccessBody : directory.manualDispatchBody}
                  </p>
                  {delivery.referenceId && (
                    <p className="mt-2 font-mono text-xs text-[#18D2D9]">{delivery.referenceId}</p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a href={buildWhatsAppUrl(summaryBody)} target="_blank" rel="noopener noreferrer" className="ctwt-pressable inline-flex items-center gap-2 rounded-full bg-[#18D2D9] px-5 py-2.5 text-xs font-bold text-[#030D22]">
                      <MessageCircle className="h-4 w-4" />
                      <span>{directory.whatsappFallbackCta}</span>
                    </a>
                    <a href={buildMailtoUrl(delivery.referenceId ? `Consultation Request (${delivery.referenceId})` : 'Consultation Request', summaryBody)} className="ctwt-pressable inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:border-[#18D2D9]">
                      <Mail className="h-4 w-4 text-[#18D2D9]" />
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
                      <label htmlFor="ctwt-contact-name" className="block text-xs font-bold text-slate-700">{content.nameLabel}</label>
                      <input id="ctwt-contact-name" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder={content.namePlaceholder} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E] focus:bg-white" />
                    </div>
                    <div>
                      <label htmlFor="ctwt-contact-email" className="block text-xs font-bold text-slate-700">{content.emailInputLabel}</label>
                      <input id="ctwt-contact-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={content.emailPlaceholder} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E] focus:bg-white" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ctwt-contact-phone" className="block text-xs font-bold text-slate-700">{content.phoneInputLabel}</label>
                      <input id="ctwt-contact-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={content.phonePlaceholder} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E] focus:bg-white" />
                    </div>
                    <div>
                      <label htmlFor="ctwt-contact-solution" className="block text-xs font-bold text-slate-700">{content.solutionSelectLabel}</label>
                      <select id="ctwt-contact-solution" value={selectedSlug} onChange={(e) => setSelectedSlug(e.target.value as SolutionSlug)} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm font-medium text-[#030D22] outline-none focus:border-[#0A2B6E] focus:bg-white">
                        {solutions.map((sol) => (<option key={sol.slug} value={sol.slug}>{sol.label}</option>))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ctwt-contact-message" className="block text-xs font-bold text-slate-700">{content.messageLabel}</label>
                    <textarea id="ctwt-contact-message" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder={content.messagePlaceholder} className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-[#030D22] outline-none focus:border-[#0A2B6E] focus:bg-white" />
                  </div>
                  {errorMsg && (<p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">{errorMsg}</p>)}
                  <div className="flex flex-wrap items-center gap-3">
                    <button type="submit" disabled={submitting} className="ctwt-pressable inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#030D22] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#0A2B6E] disabled:opacity-60">
                      <Send className="h-4 w-4 text-[#18D2D9]" />
                      <span>{submitting ? directory.sendingLabel : content.submitQuoteCta}</span>
                    </button>
                    <a href={buildWhatsAppUrl(summaryBody)} target="_blank" rel="noopener noreferrer" className="ctwt-pressable inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3.5 text-xs font-bold text-[#030D22] hover:border-[#0A2B6E] hover:text-[#0A2B6E]">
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
