import { useEffect, useRef } from 'react';
import gsap from 'gsap';

type DivOrNull = HTMLDivElement | null;

export function CursorGlow() {
  const auraRef = useRef<DivOrNull>(null);
  const coreRef = useRef<DivOrNull>(null);

  useEffect(() => {
    const aura = auraRef.current;
    const core = coreRef.current;
    if (!aura || !core) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const xAura = gsap.quickTo(aura, 'x', { duration: 0.55, ease: 'power3.out' });
    const yAura = gsap.quickTo(aura, 'y', { duration: 0.55, ease: 'power3.out' });
    const xCore = gsap.quickTo(core, 'x', { duration: 0.16, ease: 'power3.out' });
    const yCore = gsap.quickTo(core, 'y', { duration: 0.16, ease: 'power3.out' });

    let visible = false;

    const handleMove = (event: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([aura, core], { opacity: 1, duration: 0.35, ease: 'power2.out' });
      }
      xAura(event.clientX);
      yAura(event.clientY);
      xCore(event.clientX);
      yCore(event.clientY);
    };

    const handleLeave = () => {
      visible = false;
      gsap.to([aura, core], { opacity: 0, duration: 0.35, ease: 'power2.out' });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      data-cursor-aura="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      <div
        ref={auraRef}
        className="pointer-events-none fixed top-0 left-0 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(24,210,217,0.18) 0%, rgba(29,78,216,0.12) 42%, rgba(3,13,34,0) 72%)',
        }}
      />
      <div
        ref={coreRef}
        className="pointer-events-none fixed top-0 left-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#18D2D9]/60 bg-[#18D2D9]/15 opacity-0 shadow-[0_0_20px_rgba(24,210,217,0.55)] backdrop-blur-[1px]"
      />
    </div>
  );
}
