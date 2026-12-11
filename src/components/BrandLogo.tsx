interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'dark',
  showTagline = true,
  className = '',
}: BrandLogoProps) {
  const primaryColor = variant === 'dark' ? '#030D22' : '#FFFFFF';
  const secondaryColor = variant === 'dark' ? '#0A2B6E' : '#18D2D9';
  const taglineColor = variant === 'dark' ? '#4B5563' : '#CBD5E1';
  const wingPrimary = variant === 'dark' ? '#0A2B6E' : '#FFFFFF';
  const bodyAccent = variant === 'dark' ? '#030D22' : '#18D2D9';
  const eyeFill = variant === 'dark' ? '#FFFFFF' : '#030D22';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 56 48"
        fill="none"
        aria-hidden="true"
        className="h-10 w-11 shrink-0"
      >
        {/* Hummingbird streamlined beak, head, and sweeping tail */}
        <path
          d="M3 16.5L13.5 14.4C16.8 13.7 20.2 15.2 22 18.1L29.2 30.2L37.8 46.2C32.9 40.9 27.4 34.7 22.8 28.8C19 23.9 16.3 19.7 13.2 17.6L3 16.5Z"
          fill={bodyAccent}
        />
        {/* Layered geometric flight wings matching official CT Williams mark */}
        <path
          d="M23 17.6C28.3 10.4 36.8 6.4 47.4 6.8C40.5 10.6 35.4 15.3 31.8 20.8C37.3 16 43.6 13.7 51 14.1C43.7 17.7 38 22.1 33.6 27.1C38.3 24 43.5 22.5 49 23C42.1 26.3 36.3 30.2 31.1 34.8L23 17.6Z"
          fill={wingPrimary}
        />
        {/* Cyan accent feather highlight */}
        <path
          d="M31.8 20.8C37.3 16 43.6 13.7 51 14.1C45.2 17 40.5 20.4 36.8 24.3L31.8 20.8Z"
          fill="#18D2D9"
        />
        <circle cx="15.4" cy="16.5" r="1.35" fill={eyeFill} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          style={{ color: primaryColor }}
          className="font-display text-[15px] font-extrabold tracking-[0.04em] uppercase sm:text-base"
        >
          CT WILLIAMS
        </span>
        <span
          style={{ color: secondaryColor }}
          className="font-display mt-0.5 text-[10px] font-bold tracking-[0.16em] uppercase"
        >
          TECHNOLOGIES Inc.
        </span>
        {showTagline && (
          <span
            style={{ color: taglineColor }}
            className="mt-0.5 hidden text-[9.5px] font-medium italic sm:inline"
          >
            &ldquo;Shaping the future today&rdquo;
          </span>
        )}
      </div>
    </div>
  );
}
