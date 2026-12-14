import { useRef, useState, type PointerEvent } from 'react';
import { ExternalLink, MapPin, Minus, Navigation, Phone, Plus } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { OFFICIAL_CONTACTS } from '../services/formDelivery';
import { getVisibleTiles, latLngToWorldPx, type MapTheme } from '../utils/webMercator';

type HubKey = 'hq' | 'mall';
type ViewMode = HubKey | 'both';

interface HubLocation {
  key: HubKey;
  lat: number;
  lng: number;
  coordsLabel: string;
  mapsUrl: string;
  phone: string;
  address: string;
}

const HUB_LOCATIONS: Record<HubKey, HubLocation> = {
  hq: {
    key: 'hq',
    lat: 6.7985,
    lng: -58.148,
    coordsLabel: '6.7985° N, 58.1480° W',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Lot+4+Mandela+Avenue+Georgetown+Guyana',
    phone: OFFICIAL_CONTACTS.hqPhone,
    address: OFFICIAL_CONTACTS.hqAddress,
  },
  mall: {
    key: 'mall',
    lat: 6.7585,
    lng: -58.1755,
    coordsLabel: '6.7585° N, 58.1755° W',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Amazonia+Mall+Providence+East+Bank+Demerara+Guyana',
    phone: OFFICIAL_CONTACTS.mallPhone,
    address: OFFICIAL_CONTACTS.mallAddress,
  },
};

const OVERVIEW_CENTER = {
  lat: (HUB_LOCATIONS.hq.lat + HUB_LOCATIONS.mall.lat) / 2,
  lng: (HUB_LOCATIONS.hq.lng + HUB_LOCATIONS.mall.lng) / 2,
};

interface HubCopy {
  shortLabel: string;
  pinLabel: string;
  badge: string;
  title: string;
  summary: string;
}

interface CoverageMapCopy {
  tag: string;
  heading: string;
  bothLabel: string;
  directionsCta: string;
  darkStyleLabel: string;
  streetStyleLabel: string;
  satelliteStyleLabel: string;
  zoomInLabel: string;
  zoomOutLabel: string;
  hubs: Record<HubKey, HubCopy>;
}

const COVERAGE_MAP_COPY: Record<string, CoverageMapCopy> = {
  en: {
    tag: 'GUYANA LOCATIONS',
    heading: 'Georgetown & East Bank Map',
    bothLabel: 'Both',
    directionsCta: 'Open in Google Maps',
    darkStyleLabel: 'Dark',
    streetStyleLabel: 'Street',
    satelliteStyleLabel: 'Sat',
    zoomInLabel: 'Zoom in map',
    zoomOutLabel: 'Zoom out map',
    hubs: {
      hq: {
        shortLabel: 'Georgetown HQ',
        pinLabel: 'Georgetown HQ',
        badge: 'HEADQUARTERS · MANDELA AVENUE',
        title: 'Georgetown Headquarters',
        summary:
          'Primary engineering dispatch, enterprise staging lab, rack assembly, and corporate technical support desk.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        pinLabel: 'Amazonia Mall',
        badge: 'RETAIL & SERVICE HUB · PROVIDENCE',
        title: 'Amazonia Mall Operations Hub',
        summary:
          'Commercial showroom, rapid authorized hardware pickup, and East Bank Demerara technical service point.',
      },
    },
  },
  fr: {
    tag: 'SITES AU GUYANA',
    heading: 'Carte Georgetown & East Bank',
    bothLabel: 'Tous',
    directionsCta: 'Ouvrir dans Google Maps',
    darkStyleLabel: 'Sombre',
    streetStyleLabel: 'Plan',
    satelliteStyleLabel: 'Sat',
    zoomInLabel: 'Zoom avant',
    zoomOutLabel: 'Zoom arrière',
    hubs: {
      hq: {
        shortLabel: 'Siège Georgetown',
        pinLabel: 'Siège Georgetown',
        badge: 'SIÈGE SOCIAL · MANDELA AVENUE',
        title: 'Siège de Georgetown',
        summary:
          'Centre principal d’ingénierie, laboratoire de configuration, assemblage de baies et support entreprise.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        pinLabel: 'Amazonia Mall',
        badge: 'PÔLE COMMERCIAL · PROVIDENCE',
        title: 'Centre Amazonia Mall',
        summary:
          'Espace commercial, retrait rapide d’équipements agréés et point de service East Bank Demerara.',
      },
    },
  },
  es: {
    tag: 'SEDES EN GUYANA',
    heading: 'Mapa Georgetown y East Bank',
    bothLabel: 'Ambas',
    directionsCta: 'Abrir en Google Maps',
    darkStyleLabel: 'Oscuro',
    streetStyleLabel: 'Calles',
    satelliteStyleLabel: 'Sat',
    zoomInLabel: 'Acercar mapa',
    zoomOutLabel: 'Alejar mapa',
    hubs: {
      hq: {
        shortLabel: 'Sede Georgetown',
        pinLabel: 'Sede Georgetown',
        badge: 'SEDE PRINCIPAL · MANDELA AVENUE',
        title: 'Sede Principal Georgetown',
        summary:
          'Despacho principal de ingeniería, laboratorio de pruebas, armado de racks y soporte corporativo.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        pinLabel: 'Amazonia Mall',
        badge: 'CENTRO COMERCIAL · PROVIDENCE',
        title: 'Sede Amazonia Mall',
        summary:
          'Sala comercial, entrega rápida de hardware autorizado y punto de atención en East Bank Demerara.',
      },
    },
  },
  pt: {
    tag: 'UNIDADES NA GUIANA',
    heading: 'Mapa Georgetown e East Bank',
    bothLabel: 'Ambas',
    directionsCta: 'Abrir no Google Maps',
    darkStyleLabel: 'Escuro',
    streetStyleLabel: 'Ruas',
    satelliteStyleLabel: 'Sat',
    zoomInLabel: 'Ampliar mapa',
    zoomOutLabel: 'Reduzir mapa',
    hubs: {
      hq: {
        shortLabel: 'Sede Georgetown',
        pinLabel: 'Sede Georgetown',
        badge: 'MATRIZ · MANDELA AVENUE',
        title: 'Matriz Georgetown',
        summary:
          'Centro principal de engenharia, laboratório de staging, montagem de racks e suporte corporativo.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        pinLabel: 'Amazonia Mall',
        badge: 'UNIDADE COMERCIAL · PROVIDENCE',
        title: 'Unidade Amazonia Mall',
        summary:
          'Showroom comercial, retirada ágil de equipamentos autorizados e atendimento em East Bank Demerara.',
      },
    },
  },
  zh: {
    tag: '圭亚那网点分布',
    heading: '乔治敦与东岸实景地图',
    bothLabel: '全部',
    directionsCta: '在 Google 地图中打开',
    darkStyleLabel: '深色',
    streetStyleLabel: '街道',
    satelliteStyleLabel: '卫星',
    zoomInLabel: '放大地图',
    zoomOutLabel: '缩小地图',
    hubs: {
      hq: {
        shortLabel: '乔治敦总部',
        pinLabel: '乔治敦总部',
        badge: '工程总部 · MANDELA AVENUE',
        title: '乔治敦总部',
        summary:
          '主工程调度中心、设备预装测试实验室、机柜集成与企业级技术支持中心。',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        pinLabel: 'Amazonia Mall',
        badge: '商业与服务中心 · PROVIDENCE',
        title: 'Amazonia Mall 门店',
        summary:
          '商业展示厅、原厂授权硬件快速提货与东岸德梅拉拉技术服务中心。',
      },
    },
  },
};

const MIN_ZOOM = 12;
const MAX_ZOOM = 17;

export function GuyanaCoverageMap() {
  const { locale } = useLocale();
  const copy = COVERAGE_MAP_COPY[locale] ?? COVERAGE_MAP_COPY.en;

  const [activeHub, setActiveHub] = useState<HubKey>('hq');
  const [viewMode, setViewMode] = useState<ViewMode>('hq');
  const [zoom, setZoom] = useState<number>(15);
  const [theme, setTheme] = useState<MapTheme>('dark');
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; baseX: number; baseY: number } | null>(
    null
  );

  const focusHub = (hub: HubKey) => {
    setActiveHub(hub);
    setViewMode(hub);
    setZoom(15);
    setPanOffset({ x: 0, y: 0 });
  };

  const focusBoth = () => {
    setViewMode('both');
    setZoom(12);
    setPanOffset({ x: 0, y: 0 });
  };

  const centerCoords =
    viewMode === 'both'
      ? OVERVIEW_CENTER
      : { lat: HUB_LOCATIONS[viewMode].lat, lng: HUB_LOCATIONS[viewMode].lng };
  const centerWorldPx = latLngToWorldPx(centerCoords.lat, centerCoords.lng, zoom);
  const tiles = getVisibleTiles(centerCoords.lat, centerCoords.lng, zoom, theme, 2);

  const pinOffsets: Record<HubKey, { x: number; y: number }> = {
    hq: {
      x: Math.round(
        latLngToWorldPx(HUB_LOCATIONS.hq.lat, HUB_LOCATIONS.hq.lng, zoom).x - centerWorldPx.x
      ),
      y: Math.round(
        latLngToWorldPx(HUB_LOCATIONS.hq.lat, HUB_LOCATIONS.hq.lng, zoom).y - centerWorldPx.y
      ),
    },
    mall: {
      x: Math.round(
        latLngToWorldPx(HUB_LOCATIONS.mall.lat, HUB_LOCATIONS.mall.lng, zoom).x - centerWorldPx.x
      ),
      y: Math.round(
        latLngToWorldPx(HUB_LOCATIONS.mall.lat, HUB_LOCATIONS.mall.lng, zoom).y - centerWorldPx.y
      ),
    },
  };

  const activeLocation = HUB_LOCATIONS[activeHub];
  const activeCopy = copy.hubs[activeHub];

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      baseX: panOffset.x,
      baseY: panOffset.y,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = Math.max(
      -180,
      Math.min(180, dragRef.current.baseX + (e.clientX - dragRef.current.startX))
    );
    const dy = Math.max(
      -140,
      Math.min(140, dragRef.current.baseY + (e.clientY - dragRef.current.startY))
    );
    setPanOffset({ x: dx, y: dy });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const tileFilter =
    theme === 'dark'
      ? 'invert(96%) hue-rotate(196deg) brightness(0.86) contrast(1.12) saturate(0.6)'
      : theme === 'street'
        ? 'contrast(1.03)'
        : 'contrast(1.06) saturate(1.05)';

  const themeOptions: Array<{ key: MapTheme; label: string }> = [
    { key: 'dark', label: copy.darkStyleLabel },
    { key: 'street', label: copy.streetStyleLabel },
    { key: 'satellite', label: copy.satelliteStyleLabel },
  ];

  return (
    <div
      data-guyana-coverage-map="true"
      data-active-hub={activeHub}
      data-map-theme={theme}
      data-map-zoom={zoom}
      className="overflow-hidden rounded-md border border-slate-200 bg-[#030D22] p-4 text-white sm:p-5"
    >
      {/* Clean single-line header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#18D2D9] uppercase">
            {copy.tag}
          </p>
          <p className="font-display mt-0.5 text-sm font-bold text-white">{copy.heading}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border border-[#18D2D9]/25 bg-[#18D2D9]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#18D2D9]">
          <Navigation aria-hidden="true" className="h-3 w-3 shrink-0" />
          <span>{activeLocation.coordsLabel}</span>
        </span>
      </div>

      {/* Real-Street / Satellite Interactive Web Mercator Viewport */}
      <div
        role="region"
        aria-label={copy.heading}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative mt-3 h-[300px] w-full cursor-grab overflow-hidden rounded-sm border border-white/15 select-none active:cursor-grabbing sm:h-[320px] ${
          theme === 'street' ? 'bg-[#E5E7EB]' : 'bg-[#071429]'
        }`}
      >
        {/* Centered Slippy Tile Plane */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2"
          style={{
            transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0)`,
          }}
        >
          {tiles.map((tile) => (
            <img
              key={tile.key}
              src={tile.url}
              alt=""
              width={256}
              height={256}
              draggable={false}
              loading="lazy"
              decoding="async"
              referrerPolicy="strict-origin-when-cross-origin"
              style={{
                position: 'absolute',
                left: `${tile.left}px`,
                top: `${tile.top}px`,
                width: '256px',
                height: '256px',
                maxWidth: 'none',
                filter: tileFilter,
              }}
            />
          ))}

          {/* Subtle Navy Brand Tint for Dark Theme */}
          {theme === 'dark' && (
            <div
              aria-hidden="true"
              className="absolute -top-[640px] -left-[640px] h-[1280px] w-[1280px] bg-[#0A2B6E]/22 mix-blend-screen"
            />
          )}

          {/* Direct Corridor Line Between HQ and Amazonia Mall */}
          <svg
            aria-hidden="true"
            width="1280"
            height="1280"
            viewBox="-640 -640 1280 1280"
            className="absolute -top-[640px] -left-[640px] overflow-visible"
            fill="none"
          >
            <line
              x1={pinOffsets.hq.x}
              y1={pinOffsets.hq.y}
              x2={pinOffsets.mall.x}
              y2={pinOffsets.mall.y}
              stroke={theme === 'street' ? '#0A2B6E' : '#18D2D9'}
              strokeWidth="2.4"
              strokeDasharray="6 5"
              strokeOpacity="0.9"
            />
          </svg>
        </div>

        {/* Interactive Hub Pins Layer */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2"
          style={{
            transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0)`,
          }}
        >
          {(['hq', 'mall'] as const).map((hubKey) => {
            const isSelected = activeHub === hubKey;
            const pos = pinOffsets[hubKey];
            const label = copy.hubs[hubKey].pinLabel;
            return (
              <button
                key={hubKey}
                type="button"
                data-map-pin={hubKey}
                onClick={() => focusHub(hubKey)}
                style={{
                  position: 'absolute',
                  left: `${pos.x}px`,
                  top: `${pos.y}px`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="pointer-events-auto group flex cursor-pointer items-center gap-1.5"
              >
                <span className="relative flex h-5 w-5 items-center justify-center">
                  {isSelected && (
                    <span className="absolute inline-flex h-8 w-8 rounded-full bg-[#18D2D9]/30 ring-1 ring-[#18D2D9]/70" />
                  )}
                  <span
                    className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#030D22] shadow-md transition-transform group-hover:scale-110 ${
                      isSelected ? 'bg-[#18D2D9]' : 'bg-white'
                    }`}
                  />
                </span>
                <span
                  className={`whitespace-nowrap rounded-sm border px-2 py-0.5 font-mono text-[10px] font-bold shadow-md transition-colors ${
                    isSelected
                      ? 'border-[#18D2D9] bg-[#030D22]/95 text-[#18D2D9]'
                      : 'border-white/25 bg-[#030D22]/90 text-white group-hover:border-[#18D2D9]/60'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Floating Map Controls (Top-Right: Layer Switcher + Zoom) */}
        <div className="absolute top-2.5 right-2.5 z-10 flex flex-col items-end gap-1.5">
          <div
            role="radiogroup"
            aria-label="Map style"
            className="inline-flex overflow-hidden rounded-sm border border-white/20 bg-[#030D22]/92 shadow-md backdrop-blur-xs"
          >
            {themeOptions.map((opt) => {
              const active = theme === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  data-map-theme-btn={opt.key}
                  onClick={() => setTheme(opt.key)}
                  className={`cursor-pointer px-2.5 py-1.5 font-mono text-[10px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#18D2D9] text-[#030D22]'
                      : 'text-slate-200 hover:bg-[#0A2B6E] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col overflow-hidden rounded-sm border border-white/20 bg-[#030D22]/92 shadow-md backdrop-blur-xs">
            <button
              type="button"
              data-map-zoom-in="true"
              aria-label={copy.zoomInLabel}
              disabled={zoom >= MAX_ZOOM}
              onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + 1))}
              className="flex h-8 w-8 cursor-pointer items-center justify-center border-b border-white/15 text-white hover:bg-[#0A2B6E] hover:text-[#18D2D9] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              data-map-zoom-out="true"
              aria-label={copy.zoomOutLabel}
              disabled={zoom <= MIN_ZOOM}
              onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - 1))}
              className="flex h-8 w-8 cursor-pointer items-center justify-center text-white hover:bg-[#0A2B6E] hover:text-[#18D2D9] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Attribution Badge (Bottom-Right) */}
        <div className="pointer-events-none absolute right-2 bottom-1.5 z-10 rounded-xs bg-[#030D22]/85 px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
          {theme === 'satellite' ? 'Imagery © Esri, Maxar' : '© OpenStreetMap contributors'}
        </div>
      </div>

      {/* Location Switcher Buttons (44px touch targets) */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        <button
          type="button"
          data-coverage-hub="hq"
          aria-pressed={viewMode === 'hq'}
          onClick={() => focusHub('hq')}
          className={`ctwt-pressable inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-sm border px-2.5 py-2 text-center font-mono text-[10.5px] font-semibold transition-colors ${
            viewMode === 'hq'
              ? 'border-[#18D2D9] bg-[#18D2D9]/15 text-[#18D2D9]'
              : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
          }`}
        >
          <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{copy.hubs.hq.shortLabel}</span>
        </button>

        <button
          type="button"
          data-coverage-hub="mall"
          aria-pressed={viewMode === 'mall'}
          onClick={() => focusHub('mall')}
          className={`ctwt-pressable inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-sm border px-2.5 py-2 text-center font-mono text-[10.5px] font-semibold transition-colors ${
            viewMode === 'mall'
              ? 'border-[#18D2D9] bg-[#18D2D9]/15 text-[#18D2D9]'
              : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
          }`}
        >
          <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{copy.hubs.mall.shortLabel}</span>
        </button>

        <button
          type="button"
          data-coverage-hub="both"
          aria-pressed={viewMode === 'both'}
          onClick={focusBoth}
          className={`ctwt-pressable inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-sm border px-2.5 py-2 text-center font-mono text-[10.5px] font-semibold transition-colors ${
            viewMode === 'both'
              ? 'border-[#18D2D9] bg-[#18D2D9]/15 text-[#18D2D9]'
              : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
          }`}
        >
          <span className="truncate">{copy.bothLabel}</span>
        </button>
      </div>

      {/* Selected Location Detail Card */}
      <div className="mt-3 rounded-sm border border-white/10 bg-white/5 px-3.5 py-3">
        <p className="font-mono text-[10px] tracking-wider text-[#18D2D9] uppercase">
          {activeCopy.badge}
        </p>
        <p className="mt-0.5 text-xs font-bold text-white">{activeCopy.title}</p>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-300">{activeLocation.address}</p>
        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{activeCopy.summary}</p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
          <a
            href={`tel:${activeLocation.phone.replace(/[^+\d]/g, '')}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-white hover:text-[#18D2D9]"
          >
            <Phone aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
            <span>{activeLocation.phone}</span>
          </a>

          <a
            data-coverage-directions="true"
            href={activeLocation.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#18D2D9] hover:text-white"
          >
            <span>{copy.directionsCta}</span>
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
