import type { HTMLAttributes, ReactNode } from 'react';

export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  /** @deprecated Kept for backwards compatibility; 3D tilt is intentionally disabled. */
  enableTilt?: boolean;
  /** @deprecated Kept for backwards compatibility; cursor spotlight glow is intentionally disabled. */
  spotlightColor?: string;
  interactive?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  enableTilt: _enableTilt,
  spotlightColor: _spotlightColor,
  interactive = false,
  ...rest
}: SpotlightCardProps) {
  const interactiveClasses = interactive
    ? 'transition-colors duration-150 hover:border-[#0A2B6E]'
    : 'transition-colors duration-150';

  return (
    <div
      data-surface-card="true"
      className={`ctwt-surface-card relative ${interactiveClasses} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
