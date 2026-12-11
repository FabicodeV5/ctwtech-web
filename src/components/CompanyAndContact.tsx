import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send, Shield } from 'lucide-react';
import { CORPORATE_CONTENT } from '../data/corporateContent';
import { getAllSolutionsForNav, type SolutionSlug } from '../data/solutionRoutes';
import { useLocale } from '../i18n/LocaleContext';
import { SpotlightCard } from './SpotlightCard';

export function CompanyAndContact() {
  const { locale } = useLocale();
  const content = CORPORATE_CONTENT[locale];
  const solutions = getAllSolutionsForNav(locale);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<SolutionSlug>('starlink');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <section id="company" className="scroll-mt-24 border-t border-slate-200/80 bg-slate-50/70 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#030D22] sm:text-4xl lg:text-5xl">
                {content.companyHeading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg">
                {content.companyLead}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {content.companyStory}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {content.companyStats.map((stat) => (
                <SpotlightCard
                  key={stat.label}
                  enableTilt={false}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs"
                >
                  <div className="relative z-10">
                    <div className="font-display text-xl font-bold text-[#0A2B6E] sm:text-2xl">
                      {stat.value}
                    </div>
                    <p className="mt-1.5 text-xs leading-snug font-medium text-slate-600">
                      {stat.label}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {content.pillars.map((pillar) => (
              <SpotlightCard
                key={pillar.title}
                className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs"
              >
                <div className="relative z-10">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#030D22] text-[#18D2D9]">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-bold text-[#030D22]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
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
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {content.contactSubheading}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="ctwt-hero-backdrop relative overflow-hidden rounded-[2rem] p-8 text-white shadow-xl lg:col-span-5 lg:p-10">
              <div aria-hidden="true" className="ctwt-dotted-grid pointer-events-none absolute inset-0 opacity-25" />
              <div className="relative z-10 space-y-7">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {content.hqTitle}
                  </h3>
                  <div className="mt-4 flex items-start gap-3 text-sm text-slate-200">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#18D2D9]" />
                    <span className="ctwt-selectable font-medium">{content.hqAddress}</span>
                  </div>
                </div>

                <div className="border-t border-white/15 pt-6">
                  <p className="text-xs font-semibold tracking-wider text-[#18D2D9] uppercase">
                    {content.phonesLabel}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {content.phones.map((num) => (
                      <li key={num} className="flex items-center gap-2.5 text-sm">
                        <Phone className="h-4 w-4 shrink-0 text-[#18D2D9]" />
                        <a
                          href={`tel:${num.replace(/[^+\d]/g, '')}`}
                          className="ctwt-selectable font-semibold text-white hover:text-[#18D2D9]"
                        >
                          {num}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/15 pt-6">
                  <p className="text-xs font-semibold tracking-wider text-[#18D2D9] uppercase">
                    {content.emailLabel}
                  </p>
                  <div className="mt-2.5 flex items-center gap-2.5 text-sm">
                    <Mail className="h-4 w-4 shrink-0 text-[#18D2D9]" />
                    <a
                      href={`mailto:${content.email}`}
                      className="ctwt-selectable font-semibold text-white hover:text-[#18D2D9]"
                    >
                      {content.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-white/15 pt-6">
                  <p className="text-xs font-semibold tracking-wider text-[#18D2D9] uppercase">
                    {content.hoursLabel}
                  </p>
                  <div className="mt-2.5 flex items-start gap-2.5 text-xs leading-relaxed text-slate-200">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#18D2D9]" />
                    <span>{content.hoursValue}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200/95 bg-white p-8 shadow-lg shadow-slate-900/5 lg:col-span-7 lg:p-10">
              <h3 className="font-display text-2xl font-bold text-[#030D22]">
                {content.formTitle}
              </h3>

              {submitted ? (
                <div
                  role="status"
                  className="mt-6 rounded-3xl border border-[#18D2D9]/50 bg-[#030D22] p-8 text-white"
                >
                  <CheckCircle2 className="h-9 w-9 text-[#18D2D9]" />
                  <h4 className="font-display mt-4 text-xl font-bold">
                    {content.quoteSuccessTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {content.quoteSuccessBody}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ctwt-contact-name" className="block text-xs font-bold text-slate-700">
                        {content.nameLabel}
                      </label>
                      <input
                        id="ctwt-contact-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={content.namePlaceholder}
                        className="mt-1.5 w-full rounded-2xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-[#030D22] outline-none transition-colors focus:border-[#0A2B6E] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="ctwt-contact-email" className="block text-xs font-bold text-slate-700">
                        {content.emailInputLabel}
                      </label>
                      <input
                        id="ctwt-contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={content.emailPlaceholder}
                        className="mt-1.5 w-full rounded-2xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-[#030D22] outline-none transition-colors focus:border-[#0A2B6E] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ctwt-contact-phone" className="block text-xs font-bold text-slate-700">
                        {content.phoneInputLabel}
                      </label>
                      <input
                        id="ctwt-contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={content.phonePlaceholder}
                        className="mt-1.5 w-full rounded-2xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-[#030D22] outline-none transition-colors focus:border-[#0A2B6E] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="ctwt-contact-solution" className="block text-xs font-bold text-slate-700">
                        {content.solutionSelectLabel}
                      </label>
                      <select
                        id="ctwt-contact-solution"
                        value={selectedSlug}
                        onChange={(e) => setSelectedSlug(e.target.value as SolutionSlug)}
                        className="mt-1.5 w-full rounded-2xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm font-medium text-[#030D22] outline-none transition-colors focus:border-[#0A2B6E] focus:bg-white"
                      >
                        {solutions.map((sol) => (
                          <option key={sol.slug} value={sol.slug}>
                            {sol.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ctwt-contact-message" className="block text-xs font-bold text-slate-700">
                      {content.messageLabel}
                    </label>
                    <textarea
                      id="ctwt-contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={content.messagePlaceholder}
                      className="mt-1.5 w-full rounded-2xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-[#030D22] outline-none transition-colors focus:border-[#0A2B6E] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="ctwt-pressable inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#030D22] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#0A2B6E]"
                  >
                    <Send className="h-4 w-4 text-[#18D2D9]" />
                    <span>{content.submitQuoteCta}</span>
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
