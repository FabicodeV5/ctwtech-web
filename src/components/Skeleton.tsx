import { useCallback, useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { useLocale } from '../i18n/LocaleContext';

interface SkeletonBlockProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function SkeletonBlock({
  variant = 'light',
  className = '',
}: SkeletonBlockProps) {
  const toneClass = variant === 'dark' ? 'ctwt-skeleton-dark' : 'ctwt-skeleton-light';
  return (
    <div
      aria-hidden="true"
      data-skeleton-block="true"
      className={`${toneClass} ${className}`}
    />
  );
}

interface SkeletonImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  skeletonVariant?: 'light' | 'dark';
  transparentSurface?: boolean;
  onImageError?: () => void;
}

type ImgOrNull = HTMLImageElement | null;

export function SkeletonImage({
  src,
  alt = '',
  className = '',
  wrapperClassName = '',
  skeletonVariant = 'dark',
  transparentSurface = false,
  onLoad,
  onError,
  onImageError,
  ...rest
}: SkeletonImageProps) {
  const { t } = useLocale();
  const imgRef = useRef<ImgOrNull>(null);
  const decodeSeqRef = useRef(0);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const revealWhenDecoded = useCallback(
    (targetSrc: string | undefined, img: HTMLImageElement | null) => {
      if (!targetSrc) return;
      const seq = ++decodeSeqRef.current;
      const markReady = () => {
        if (decodeSeqRef.current === seq) {
          setLoadedSrc(targetSrc);
        }
      };

      if (img && typeof img.decode === 'function') {
        img.decode().then(markReady, markReady);
      } else {
        markReady();
      }
    },
    []
  );

  useEffect(() => {
    decodeSeqRef.current += 1;
    const img = imgRef.current;
    if (src && img && img.complete && img.naturalWidth > 0) {
      revealWhenDecoded(src, img);
    }
  }, [src, revealWhenDecoded]);

  const loaded = Boolean(src) && loadedSrc === src;
  const failed = Boolean(src) && failedSrc === src;
  const showSkeleton = !loaded && !failed;
  const isDecorative = rest['aria-hidden'] === true || rest['aria-hidden'] === 'true';

  const toneClass =
    skeletonVariant === 'dark' ? 'ctwt-skeleton-dark' : 'ctwt-skeleton-light';
  const surfaceClass = transparentSurface
    ? 'bg-transparent'
    : skeletonVariant === 'dark'
      ? 'bg-[#071429]'
      : 'bg-slate-100';

  return (
    <div
      data-no-cursor-aura="true"
      data-image-loaded={loaded ? 'true' : 'false'}
      className={`relative overflow-hidden ${surfaceClass} ${wrapperClassName}`}
    >
      {showSkeleton && (
        <div
          role={isDecorative ? undefined : 'status'}
          aria-hidden={isDecorative ? 'true' : undefined}
          aria-label={isDecorative ? undefined : t.loadingStatus}
          data-image-skeleton="true"
          className={`${toneClass} pointer-events-none absolute inset-0 z-10`}
        >
          {!isDecorative && <span className="sr-only">{t.loadingStatus}</span>}
        </div>
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={(e) => {
          revealWhenDecoded(src, e.currentTarget);
          onLoad?.(e);
        }}
        onError={(e) => {
          if (src) setFailedSrc(src);
          onError?.(e);
          onImageError?.();
        }}
        className={`${className} transition-[opacity,transform] duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </div>
  );
}

export function SolutionDetailSkeleton() {
  const { t } = useLocale();

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={t.loadingStatus}
      data-detail-skeleton="true"
      className="bg-white"
    >
      <span className="sr-only">{t.loadingStatus}</span>

      <div className="ctwt-hero-backdrop py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SkeletonBlock variant="dark" className="h-9 w-36 rounded-full" />

          <div className="mt-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <SkeletonBlock variant="dark" className="h-14 w-14 rounded-2xl" />
              <SkeletonBlock variant="dark" className="h-12 w-4/5 rounded-2xl" />
              <SkeletonBlock variant="dark" className="h-5 w-full max-w-2xl rounded-xl" />
              <SkeletonBlock variant="dark" className="h-5 w-3/4 max-w-xl rounded-xl" />
              <div className="flex gap-4 pt-3">
                <SkeletonBlock variant="dark" className="h-12 w-52 rounded-full" />
                <SkeletonBlock variant="dark" className="h-12 w-48 rounded-full" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 lg:col-span-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <SkeletonBlock
                  key={idx}
                  variant="dark"
                  className="h-24 w-full rounded-2xl border border-white/10"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <SkeletonBlock className="h-9 w-2/3 rounded-2xl" />
          <SkeletonBlock className="h-5 w-full rounded-xl" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white"
            >
              <SkeletonBlock variant="dark" className="aspect-video w-full" />
              <div className="space-y-4 p-6 sm:p-8">
                <div className="flex gap-2">
                  <SkeletonBlock className="h-6 w-28 rounded-full" />
                  <SkeletonBlock className="h-6 w-32 rounded-full" />
                </div>
                <SkeletonBlock className="h-7 w-2/3 rounded-xl" />
                <SkeletonBlock className="h-4 w-full rounded-lg" />
                <div className="space-y-2.5 pt-3">
                  <SkeletonBlock className="h-10 w-full rounded-xl" />
                  <SkeletonBlock className="h-10 w-full rounded-xl" />
                  <SkeletonBlock className="h-10 w-full rounded-xl" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
