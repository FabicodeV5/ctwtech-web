import { type ReactNode } from 'react';
import { ShieldAlert, ExternalLink } from 'lucide-react';

export function isEmbeddedInFrame(
  win: { readonly self: unknown; readonly top: unknown } | undefined = typeof window !== 'undefined' ? window : undefined
): boolean {
  if (!win) return false;
  try {
    return win.self !== win.top;
  } catch {
    // Cross-origin access to window.top throws SecurityError only when framed
    return true;
  }
}

export function buildSafeTopUrl(
  loc: Pick<Location, 'protocol' | 'origin' | 'pathname'> | undefined = typeof window !== 'undefined'
    ? window.location
    : undefined
): string {
  if (!loc || (loc.protocol !== 'https:' && loc.protocol !== 'http:')) {
    return 'https://www.ctwtech.com/';
  }
  if (!loc.origin || loc.origin === 'null') {
    return 'https://www.ctwtech.com/';
  }
  const cleanPath = loc.pathname.startsWith('/') ? loc.pathname : '/';
  return `${loc.origin}${cleanPath}`;
}

interface FrameGuardProps {
  children: ReactNode;
  isFramedOverride?: boolean;
}

export function FrameGuard({ children, isFramedOverride }: FrameGuardProps) {
  const framed = isFramedOverride ?? isEmbeddedInFrame();

  if (!framed) {
    return <>{children}</>;
  }

  const safeTopUrl = buildSafeTopUrl();

  return (
    <div
      data-frame-blocked="true"
      role="alert"
      className="flex min-h-screen items-center justify-center bg-[#030D22] p-6 text-white"
    >
      <div className="max-w-md rounded-md border border-[#18D2D9]/40 bg-[#0A2B6E]/35 p-6 text-center shadow-xl">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-sm border border-[#18D2D9]/40 bg-[#18D2D9]/15 text-[#18D2D9]">
          <ShieldAlert aria-hidden="true" className="h-6 w-6" />
        </div>
        <h1 className="font-display mt-4 text-lg font-bold text-white">
          Embedded Framing Blocked
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-slate-300">
          For your security, C T Williams Technologies Inc. does not allow this site to run inside
          third-party frames. Open the official site directly in a full browser tab.
        </p>
        <a
          href={safeTopUrl}
          target="_top"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#18D2D9] bg-[#18D2D9] px-4 py-2 font-mono text-xs font-bold text-[#030D22] transition-opacity hover:opacity-90"
        >
          <span>Open Official Site</span>
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
