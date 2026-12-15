import { useLocale } from '../i18n/LocaleContext';
import { SkeletonImage } from './Skeleton';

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
  const { t } = useLocale();
  const baseUrl = import.meta.env.BASE_URL || '/';
  const logoSrc = `${baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`}media/ctw-logo-original.webp`;

  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <div
        className={
          variant === 'light'
            ? 'inline-flex items-center rounded-sm bg-white px-3 py-1.5 shadow-2xs'
            : 'inline-flex items-center'
        }
      >
        <SkeletonImage
          src={logoSrc}
          alt="C T Williams Technologies Inc."
          loading="eager"
          decoding="async"
          skeletonVariant={variant === 'dark' ? 'light' : 'dark'}
          transparentSurface={true}
          wrapperClassName="h-10 w-[86px] sm:h-11 sm:w-[95px] shrink-0"
          className="h-full w-full object-contain object-left"
        />
      </div>
      {showTagline && (
        <span
          className={`mt-1.5 hidden text-[10px] font-medium italic sm:inline ${
            variant === 'light' ? 'text-slate-300' : 'text-[#4B5563]'
          }`}
        >
          &ldquo;{t.brandMotto}&rdquo;
        </span>
      )}
    </div>
  );
}
