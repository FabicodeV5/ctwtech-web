import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { LOCALE_LABELS, SUPPORTED_LOCALES, type Locale } from '../i18n/translations';
import { useLocale } from '../i18n/LocaleContext';

interface ClipInsets {
  t: number;
  r: number;
  b: number;
  l: number;
}

type DivElementOrNull = HTMLDivElement | null;
type ButtonMap = Record<Locale, HTMLButtonElement | null>;

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();
  const containerRef = useRef<DivElementOrNull>(null);
  const pillRef = useRef<DivElementOrNull>(null);
  const buttonRefs = useRef<ButtonMap>({
    en: null,
    fr: null,
    es: null,
    pt: null,
    zh: null,
  });
  const stateRef = useRef<ClipInsets>({ t: 0, r: 0, b: 0, l: 0 });
  const initializedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    const pill = pillRef.current;
    const target = buttonRefs.current[locale];
    if (!container || !pill || !target) return;

    const width = container.offsetWidth;
    const height = container.offsetHeight;
    if (width === 0 || height === 0) return;

    const to: ClipInsets = {
      l: target.offsetLeft,
      t: target.offsetTop,
      r: Math.max(0, width - (target.offsetLeft + target.offsetWidth)),
      b: Math.max(0, height - (target.offsetTop + target.offsetHeight)),
    };

    const st = stateRef.current;
    const paint = () => {
      gsap.set(pill, {
        clipPath: `inset(${st.t}px ${st.r}px ${st.b}px ${st.l}px round 999px)`,
      });
    };

    gsap.killTweensOf(st);

    if (!initializedRef.current) {
      st.l = to.l;
      st.t = to.t;
      st.r = to.r;
      st.b = to.b;
      paint();
      initializedRef.current = true;
      return;
    }

    const fwd = to.l >= st.l;
    const lead = fwd ? 'r' : 'l';
    const trail = fwd ? 'l' : 'r';

    gsap.to(st, { [lead]: to[lead], duration: 0.32, ease: 'power3.out', onUpdate: paint });
    gsap.to(st, { [trail]: to[trail], duration: 0.5, ease: 'power3.inOut', onUpdate: paint });
    gsap.to(st, { t: to.t, b: to.b, duration: 0.4, ease: 'power3.inOut', onUpdate: paint });
  }, [locale]);

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={t.nav.languageSelectorLabel}
      className="relative inline-flex shrink-0 items-center rounded-full border border-slate-200/90 bg-slate-100/95 p-1 shadow-2xs"
    >
      <div
        ref={pillRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#0A2B6E] shadow-sm"
      />
      {SUPPORTED_LOCALES.map((code) => {
        const isActive = locale === code;
        const btnClass = isActive
          ? 'ctwt-pressable relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-3 py-1 text-[11.5px] font-semibold tracking-wider text-white transition-colors'
          : 'ctwt-pressable relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-3 py-1 text-[11.5px] font-semibold tracking-wider text-[#4B5563] transition-colors hover:text-[#030D22]';
        return (
          <button
            key={code}
            ref={(el) => {
              buttonRefs.current[code] = el;
            }}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={isActive}
            className={btnClass}
          >
            {LOCALE_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
