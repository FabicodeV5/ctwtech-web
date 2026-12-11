import { useRef, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import { isOverProtectedMedia } from './CursorGlow';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  enableTilt?: boolean;
}

type DivOrNull = HTMLDivElement | null;

export function SpotlightCard({
  children,
  className = '',
  enableTilt = true,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<DivOrNull>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;

    if (isOverProtectedMedia(event.target)) {
      el.style.setProperty('--spot-opacity', '0');
      return;
    }

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
    el.style.setProperty('--spot-opacity', '1');

    if (enableTilt && rect.width > 0 && rect.height > 0) {
      const rotateY = (x / rect.width - 0.5) * 4.5;
      const rotateX = (0.5 - y / rect.height) * 4.5;
      el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    el.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`ctwt-spotlight-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
