import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const { t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  const chevronClass = solutionsOpen
    ? 'h-3.5 w-3.5 rotate-180 text-[#0A2B6E] transition-transform duration-200'
    : 'h-3.5 w-3.5 transition-transform duration-200';

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-8">
        <a
          href="#home"
          className="font-display flex shrink-0 items-center gap-2.5 text-base font-bold tracking-tight text-[#030D22]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A2B6E] text-xs font-bold tracking-wider text-[#18D2D9]">
            CTW
          </span>
          <span className="hidden sm:inline">CTWilliams</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          <a
            href="#home"
            className="whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase transition-colors hover:text-[#0A2B6E]"
          >
            {t.nav.home}
          </a>

          <div
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setSolutionsOpen((prev) => !prev)}
              aria-expanded={solutionsOpen}
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase transition-colors hover:text-[#0A2B6E]"
            >
              <span>{t.nav.solutions}</span>
              <ChevronDown className={chevronClass} />
            </button>

            {solutionsOpen && (
              <div className="absolute top-full left-0 w-64 pt-3">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-slate-900/10">
                  {t.nav.solutionItems.map((item) => (
                    <a
                      key={item.key}
                      href={item.href}
                      onClick={() => setSolutionsOpen(false)}
                      className="block rounded-xl px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0A2B6E]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#promotions"
            className="whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase transition-colors hover:text-[#0A2B6E]"
          >
            {t.nav.promotions}
          </a>
          <a
            href="#catalogue"
            className="whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase transition-colors hover:text-[#0A2B6E]"
          >
            {t.nav.catalogue}
          </a>
          <a
            href="#company"
            className="whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase transition-colors hover:text-[#0A2B6E]"
          >
            {t.nav.company}
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase transition-colors hover:text-[#0A2B6E]"
          >
            {t.nav.contact}
          </a>
          <a
            href="#speak-up"
            className="whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-[#0A2B6E] uppercase transition-colors hover:text-[#1D4ED8]"
          >
            {t.nav.speakUp}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel}
            aria-expanded={mobileOpen}
            className="ctwt-pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-[#030D22] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            <a
              href="#home"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase"
            >
              {t.nav.home}
            </a>
            <div className="flex flex-col gap-1.5 border-y border-slate-100 py-2.5">
              <span className="text-xs font-semibold tracking-[0.12em] text-[#030D22] uppercase">
                {t.nav.solutions}
              </span>
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                {t.nav.solutionItems.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <a
              href="#promotions"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase"
            >
              {t.nav.promotions}
            </a>
            <a
              href="#catalogue"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase"
            >
              {t.nav.catalogue}
            </a>
            <a
              href="#company"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase"
            >
              {t.nav.company}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold tracking-[0.12em] text-[#4B5563] uppercase"
            >
              {t.nav.contact}
            </a>
            <a
              href="#speak-up"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-semibold tracking-[0.12em] text-[#0A2B6E] uppercase"
            >
              {t.nav.speakUp}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
