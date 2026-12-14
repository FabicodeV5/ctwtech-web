import { useState } from 'react';
import { ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { OFFICIAL_CONTACTS } from '../services/formDelivery';

type HubKey = 'hq' | 'mall';

interface HubDetail {
  shortLabel: string;
  badge: string;
  title: string;
  address: string;
  phone: string;
  coords: string;
  mapsUrl: string;
  summary: string;
}

interface CoverageMapCopy {
  tag: string;
  heading: string;
  routeBadge: string;
  directionsCta: string;
  hubs: Record<HubKey, HubDetail>;
}

const HQ_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Lot+4+Mandela+Avenue+Georgetown+Guyana';
const MALL_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Amazonia+Mall+Providence+East+Bank+Demerara+Guyana';

const COVERAGE_MAP_COPY: Record<string, CoverageMapCopy> = {
  en: {
    tag: 'GEORGETOWN & EAST BANK DEMERARA · GUYANA',
    heading: 'Our Two Locations',
    routeBadge: 'Mandela Ave ↔ Heroes Hwy · ~12 min',
    directionsCta: 'Open in Google Maps',
    hubs: {
      hq: {
        shortLabel: 'Georgetown HQ',
        badge: 'HEADQUARTERS · MANDELA AVENUE',
        title: 'Georgetown Headquarters',
        address: OFFICIAL_CONTACTS.hqAddress,
        phone: OFFICIAL_CONTACTS.hqPhone,
        coords: '6.7942° N, 58.1518° W',
        mapsUrl: HQ_MAPS_URL,
        summary:
          'Primary engineering dispatch, enterprise staging lab, rack assembly, and corporate technical support desk.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        badge: 'RETAIL & SERVICE HUB · PROVIDENCE',
        title: 'Amazonia Mall Operations Hub',
        address: OFFICIAL_CONTACTS.mallAddress,
        phone: OFFICIAL_CONTACTS.mallPhone,
        coords: '6.7524° N, 58.1636° W',
        mapsUrl: MALL_MAPS_URL,
        summary:
          'Commercial showroom, rapid authorized hardware pickup, and East Bank Demerara technical service point.',
      },
    },
  },
  fr: {
    tag: 'GEORGETOWN & EAST BANK DEMERARA · GUYANA',
    heading: 'Nos Deux Implantations',
    routeBadge: 'Mandela Ave ↔ Heroes Hwy · ~12 min',
    directionsCta: 'Ouvrir dans Google Maps',
    hubs: {
      hq: {
        shortLabel: 'Siège Georgetown',
        badge: 'SIÈGE SOCIAL · MANDELA AVENUE',
        title: 'Siège de Georgetown',
        address: OFFICIAL_CONTACTS.hqAddress,
        phone: OFFICIAL_CONTACTS.hqPhone,
        coords: '6.7942° N, 58.1518° W',
        mapsUrl: HQ_MAPS_URL,
        summary:
          'Centre principal d’ingénierie, laboratoire de configuration, assemblage de baies et support entreprise.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        badge: 'PÔLE COMMERCIAL · PROVIDENCE',
        title: 'Centre Amazonia Mall',
        address: OFFICIAL_CONTACTS.mallAddress,
        phone: OFFICIAL_CONTACTS.mallPhone,
        coords: '6.7524° N, 58.1636° W',
        mapsUrl: MALL_MAPS_URL,
        summary:
          'Espace commercial, retrait rapide d’équipements agréés et point de service East Bank Demerara.',
      },
    },
  },
  es: {
    tag: 'GEORGETOWN Y EAST BANK DEMERARA · GUYANA',
    heading: 'Nuestras Dos Sedes',
    routeBadge: 'Mandela Ave ↔ Heroes Hwy · ~12 min',
    directionsCta: 'Abrir en Google Maps',
    hubs: {
      hq: {
        shortLabel: 'Sede Georgetown',
        badge: 'SEDE PRINCIPAL · MANDELA AVENUE',
        title: 'Sede Principal Georgetown',
        address: OFFICIAL_CONTACTS.hqAddress,
        phone: OFFICIAL_CONTACTS.hqPhone,
        coords: '6.7942° N, 58.1518° W',
        mapsUrl: HQ_MAPS_URL,
        summary:
          'Despacho principal de ingeniería, laboratorio de pruebas, armado de racks y soporte corporativo.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        badge: 'CENTRO COMERCIAL · PROVIDENCE',
        title: 'Sede Amazonia Mall',
        address: OFFICIAL_CONTACTS.mallAddress,
        phone: OFFICIAL_CONTACTS.mallPhone,
        coords: '6.7524° N, 58.1636° W',
        mapsUrl: MALL_MAPS_URL,
        summary:
          'Sala comercial, entrega rápida de hardware autorizado y punto de atención en East Bank Demerara.',
      },
    },
  },
  pt: {
    tag: 'GEORGETOWN E EAST BANK DEMERARA · GUIANA',
    heading: 'Nossas Duas Unidades',
    routeBadge: 'Mandela Ave ↔ Heroes Hwy · ~12 min',
    directionsCta: 'Abrir no Google Maps',
    hubs: {
      hq: {
        shortLabel: 'Sede Georgetown',
        badge: 'MATRIZ · MANDELA AVENUE',
        title: 'Matriz Georgetown',
        address: OFFICIAL_CONTACTS.hqAddress,
        phone: OFFICIAL_CONTACTS.hqPhone,
        coords: '6.7942° N, 58.1518° W',
        mapsUrl: HQ_MAPS_URL,
        summary:
          'Centro principal de engenharia, laboratório de staging, montagem de racks e suporte corporativo.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        badge: 'UNIDADE COMERCIAL · PROVIDENCE',
        title: 'Unidade Amazonia Mall',
        address: OFFICIAL_CONTACTS.mallAddress,
        phone: OFFICIAL_CONTACTS.mallPhone,
        coords: '6.7524° N, 58.1636° W',
        mapsUrl: MALL_MAPS_URL,
        summary:
          'Showroom comercial, retirada ágil de equipamentos autorizados e atendimento em East Bank Demerara.',
      },
    },
  },
  zh: {
    tag: '乔治敦与东岸德梅拉拉 · 圭亚那',
    heading: '两大运营网点',
    routeBadge: 'Mandela Ave ↔ Heroes Hwy · 约 12 分钟',
    directionsCta: '在 Google 地图中打开',
    hubs: {
      hq: {
        shortLabel: '乔治敦总部',
        badge: '工程总部 · MANDELA AVENUE',
        title: '乔治敦总部',
        address: OFFICIAL_CONTACTS.hqAddress,
        phone: OFFICIAL_CONTACTS.hqPhone,
        coords: '6.7942° N, 58.1518° W',
        mapsUrl: HQ_MAPS_URL,
        summary:
          '主工程调度中心、设备预装测试实验室、机柜集成与企业级技术支持中心。',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        badge: '商业与服务中心 · PROVIDENCE',
        title: 'Amazonia Mall 门店',
        address: OFFICIAL_CONTACTS.mallAddress,
        phone: OFFICIAL_CONTACTS.mallPhone,
        coords: '6.7524° N, 58.1636° W',
        mapsUrl: MALL_MAPS_URL,
        summary:
          '商业展示厅、原厂授权硬件快速提货与东岸德梅拉拉技术服务中心。',
      },
    },
  },
};

const HUB_ORDER: readonly HubKey[] = ['hq', 'mall'] as const;

export function GuyanaCoverageMap() {
  const { locale } = useLocale();
  const copy = COVERAGE_MAP_COPY[locale] ?? COVERAGE_MAP_COPY.en;
  const [activeHub, setActiveHub] = useState<HubKey>('hq');
  const activeDetail = copy.hubs[activeHub];

  return (
    <div
      data-guyana-coverage-map="true"
      data-active-hub={activeHub}
      className="overflow-hidden rounded-md border border-slate-200 bg-[#030D22] p-4 text-white sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#18D2D9] uppercase">
            {copy.tag}
          </p>
          <p className="font-display mt-1 text-sm font-bold text-white">{copy.heading}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-sm border border-[#18D2D9]/25 bg-[#18D2D9]/10 px-2 py-1 font-mono text-[9.5px] font-semibold text-[#18D2D9]">
          <Navigation aria-hidden="true" className="h-3 w-3" />
          <span>{activeDetail.coords}</span>
        </span>
      </div>

      {/* Detailed Cartographic Vector Map: Georgetown Core, Demerara River, Mandela Ave, Heroes Hwy & Providence */}
      <div className="mt-3 overflow-hidden rounded-sm border border-white/10 bg-[#041129]">
        <svg
          viewBox="0 0 560 320"
          role="img"
          aria-label={copy.heading}
          className="block h-auto w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="ctwt-ocean-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#041838" />
              <stop offset="100%" stopColor="#030E24" />
            </linearGradient>
            <linearGradient id="ctwt-river-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#051D44" />
              <stop offset="50%" stopColor="#072759" />
              <stop offset="100%" stopColor="#041838" />
            </linearGradient>
            <linearGradient id="ctwt-land-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B1F42" />
              <stop offset="100%" stopColor="#071530" />
            </linearGradient>
            <pattern id="ctwt-urban-blocks" width="16" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M16 0H0V16"
                fill="none"
                stroke="#1E3A6E"
                strokeWidth="0.6"
                strokeOpacity="0.45"
              />
            </pattern>
            <clipPath id="ctwt-georgetown-clip">
              <path d="M158 50 C 235 46, 330 58, 430 78 L560 104 L560 320 L176 320 C 166 268, 160 218, 158 172 C 156 128, 152 86, 158 50 Z" />
            </clipPath>
          </defs>

          {/* Base Water: Atlantic Ocean */}
          <rect width="560" height="320" fill="url(#ctwt-ocean-grad)" />

          {/* Subtle Ocean Bathymetry Contours */}
          <path
            d="M180 22 C 280 20, 390 36, 560 66"
            stroke="#18D2D9"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            d="M210 34 C 310 32, 415 48, 560 80"
            stroke="#18D2D9"
            strokeOpacity="0.18"
            strokeWidth="1"
          />

          {/* West Bank Demerara (Secondary Landmass, Muted) */}
          <path
            d="M0 78 C 36 80, 74 86, 98 96 C 92 142, 86 188, 92 242 C 96 274, 102 298, 108 320 L0 320 Z"
            fill="#07132B"
            stroke="#1B3563"
            strokeWidth="1"
          />
          <path
            d="M0 218 L90 218"
            stroke="#27477D"
            strokeWidth="2"
            strokeOpacity="0.55"
          />
          <text
            x="16"
            y="168"
            fill="#47638F"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="monospace"
            letterSpacing="0.08em"
          >
            WEST BANK
          </text>
          <text
            x="16"
            y="180"
            fill="#3B537B"
            fontSize="7.5"
            fontFamily="monospace"
          >
            VREED-EN-HOOP
          </text>

          {/* Demerara River Channel */}
          <path
            d="M98 96 C 110 72, 128 54, 158 50 C 152 86, 156 128, 158 172 C 160 218, 166 268, 176 320 L108 320 C 102 298, 96 274, 92 242 C 86 188, 92 142, 98 96 Z"
            fill="url(#ctwt-river-grad)"
          />
          <path
            d="M126 62 C 122 126, 124 200, 140 318"
            stroke="#18D2D9"
            strokeOpacity="0.16"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />

          {/* Primary Landmass: Georgetown & East Bank Demerara */}
          <path
            d="M158 50 C 235 46, 330 58, 430 78 L560 104 L560 320 L176 320 C 166 268, 160 218, 158 172 C 156 128, 152 86, 158 50 Z"
            fill="url(#ctwt-land-grad)"
          />

          {/* Urban Street Grid Overlay Clipped to Georgetown / EBD */}
          <g clipPath="url(#ctwt-georgetown-clip)">
            {/* Dense Central Georgetown Grid */}
            <rect x="156" y="46" width="230" height="128" fill="url(#ctwt-urban-blocks)" />

            {/* Green Park Zones: National Park & Botanical Gardens */}
            <rect
              x="252"
              y="62"
              width="42"
              height="20"
              rx="2"
              fill="#0D3B4C"
              fillOpacity="0.65"
              stroke="#18D2D9"
              strokeOpacity="0.25"
              strokeWidth="0.8"
            />
            <rect
              x="278"
              y="108"
              width="58"
              height="26"
              rx="2"
              fill="#0D3B4C"
              fillOpacity="0.65"
              stroke="#18D2D9"
              strokeOpacity="0.25"
              strokeWidth="0.8"
            />

            {/* Secondary Georgetown Avenues (Lamaha, Regent, Brickdam, Camp, Sheriff) */}
            <g stroke="#254478" strokeWidth="1.2" strokeOpacity="0.7">
              <path d="M162 84 L390 88" />
              <path d="M160 104 L360 108" />
              <path d="M160 124 L355 128" />
              <path d="M196 52 L192 160" />
              <path d="M236 52 L234 156" />
              <path d="M342 64 L346 184" />
              <path d="M402 74 L416 196" />
            </g>

            {/* Major Coastal Corridor: Seawall / Carifesta Ave / Rupert Craig Hwy */}
            <path
              d="M162 56 C 240 53, 332 65, 432 85 L558 110"
              stroke="#3B68B0"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Major North-South Artery: Vlissengen Rd & Homestretch Ave */}
            <path
              d="M270 56 L270 134 L344 138"
              stroke="#345DA0"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Major Artery: Sheriff Street */}
            <path
              d="M344 65 L344 156 L254 156"
              stroke="#345DA0"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Major Artery: East Bank Public Road (Georgetown -> Houston -> Eccles -> Providence -> Diamond) */}
            <path
              d="M168 96 L166 154 L168 202 L176 254 L190 318"
              stroke="#4676C4"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Major Artery: Mandela Avenue (Sheriff St -> Lot 4 Mandela Ave -> East Bank) */}
            <path
              d="M344 154 L268 154 C 248 154, 232 160, 212 168 L167 174"
              stroke="#4676C4"
              strokeWidth="3.4"
              strokeLinecap="round"
            />

            {/* Major Artery: Heroes Highway (Mandela Ave -> Eccles -> Providence / Amazonia Mall) */}
            <path
              d="M264 154 C 264 188, 256 218, 240 250 L214 260 L176 256"
              stroke="#4676C4"
              strokeWidth="3.4"
              strokeLinecap="round"
            />

            {/* Providence Stadium & Commercial Block M Marker */}
            <ellipse
              cx="196"
              cy="242"
              rx="10"
              ry="7"
              fill="#0E2E5E"
              stroke="#18D2D9"
              strokeOpacity="0.35"
              strokeWidth="1"
            />

            {/* Highlighted Direct Corridor Between Both CT Williams Locations */}
            <path
              d="M264 154 C 264 188, 256 218, 240 250 L214 260"
              stroke="#18D2D9"
              strokeWidth="2.6"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
          </g>

          {/* Crisp Seawall & Riverbank Coastline Outline */}
          <path
            d="M158 50 C 235 46, 330 58, 430 78 L560 104"
            stroke="#18D2D9"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d="M158 50 C 152 86, 156 128, 158 172 C 160 218, 166 268, 176 320"
            stroke="#18D2D9"
            strokeOpacity="0.4"
            strokeWidth="1.3"
          />

          {/* Demerara Harbour Bridge Crossing */}
          <g>
            <line
              x1="88"
              y1="218"
              x2="170"
              y2="218"
              stroke="#94A3B8"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <line
              x1="92"
              y1="218"
              x2="166"
              y2="218"
              stroke="#18D2D9"
              strokeOpacity="0.6"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text
              x="176"
              y="221"
              fill="#94A3B8"
              fontSize="7.5"
              fontWeight="600"
              fontFamily="monospace"
            >
              HARBOUR BRIDGE
            </text>
          </g>

          {/* Cartographic Water & District Labels */}
          <text
            x="312"
            y="28"
            fill="#38BDF8"
            fillOpacity="0.55"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
            letterSpacing="0.22em"
          >
            ATLANTIC OCEAN
          </text>
          <text
            x="118"
            y="144"
            fill="#38BDF8"
            fillOpacity="0.5"
            fontSize="8"
            fontWeight="700"
            fontFamily="monospace"
            letterSpacing="0.14em"
            transform="rotate(-87 118 144)"
          >
            DEMERARA RIVER
          </text>

          <text x="174" y="76" fill="#94A3B8" fontSize="8" fontWeight="600" fontFamily="monospace">
            KINGSTON
          </text>
          <text x="298" y="72" fill="#94A3B8" fontSize="8" fontWeight="600" fontFamily="monospace">
            KITTY
          </text>
          <text x="394" y="96" fill="#7D96BA" fontSize="7.5" fontFamily="monospace">
            RUPERT CRAIG HWY
          </text>
          <text x="282" y="124" fill="#67C6D4" fillOpacity="0.7" fontSize="7" fontFamily="monospace">
            BOTANICAL GARDENS
          </text>
          <text x="350" y="152" fill="#7D96BA" fontSize="7.5" fontFamily="monospace">
            SHERIFF ST
          </text>
          <text x="272" y="198" fill="#7D96BA" fontSize="7.5" fontFamily="monospace">
            HEROES HWY
          </text>
          <text x="178" y="294" fill="#7D96BA" fontSize="7.5" fontFamily="monospace">
            EAST BANK PUBLIC RD
          </text>

          {/* Route Distance Callout Chip */}
          <g transform="translate(328 206)">
            <rect
              x="0"
              y="0"
              width="212"
              height="24"
              rx="3"
              fill="#030D22"
              fillOpacity="0.88"
              stroke="#18D2D9"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <circle cx="12" cy="12" r="3" fill="#18D2D9" />
            <text
              x="22"
              y="15"
              fill="#CBD5E1"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="monospace"
            >
              {copy.routeBadge}
            </text>
          </g>

          {/* Interactive Hub Pin 1: Georgetown HQ (Lot 4 Mandela Avenue) */}
          <g
            onClick={() => setActiveHub('hq')}
            className="cursor-pointer"
          >
            {activeHub === 'hq' && (
              <>
                <circle
                  cx="264"
                  cy="154"
                  r="20"
                  fill="#18D2D9"
                  fillOpacity="0.14"
                  stroke="#18D2D9"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
                <circle
                  cx="264"
                  cy="154"
                  r="11"
                  fill="#18D2D9"
                  fillOpacity="0.25"
                />
              </>
            )}
            <circle
              cx="264"
              cy="154"
              r="6"
              fill={activeHub === 'hq' ? '#18D2D9' : '#FFFFFF'}
              stroke="#030D22"
              strokeWidth="2"
            />
            <g transform="translate(278 134)">
              <rect
                x="0"
                y="0"
                width="146"
                height="32"
                rx="3"
                fill={activeHub === 'hq' ? '#0A2B6E' : '#030D22'}
                fillOpacity="0.94"
                stroke={activeHub === 'hq' ? '#18D2D9' : '#334155'}
                strokeWidth="1.2"
              />
              <text
                x="9"
                y="13"
                fill="#FFFFFF"
                fontSize="9"
                fontWeight="700"
                fontFamily="monospace"
              >
                GEORGETOWN HQ
              </text>
              <text
                x="9"
                y="24"
                fill={activeHub === 'hq' ? '#18D2D9' : '#94A3B8'}
                fontSize="7.5"
                fontFamily="monospace"
              >
                LOT 4 MANDELA AVE
              </text>
            </g>
          </g>

          {/* Interactive Hub Pin 2: Amazonia Mall (Block M Providence) */}
          <g
            onClick={() => setActiveHub('mall')}
            className="cursor-pointer"
          >
            {activeHub === 'mall' && (
              <>
                <circle
                  cx="214"
                  cy="260"
                  r="20"
                  fill="#18D2D9"
                  fillOpacity="0.14"
                  stroke="#18D2D9"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
                <circle
                  cx="214"
                  cy="260"
                  r="11"
                  fill="#18D2D9"
                  fillOpacity="0.25"
                />
              </>
            )}
            <circle
              cx="214"
              cy="260"
              r="6"
              fill={activeHub === 'mall' ? '#18D2D9' : '#FFFFFF'}
              stroke="#030D22"
              strokeWidth="2"
            />
            <g transform="translate(228 244)">
              <rect
                x="0"
                y="0"
                width="154"
                height="32"
                rx="3"
                fill={activeHub === 'mall' ? '#0A2B6E' : '#030D22'}
                fillOpacity="0.94"
                stroke={activeHub === 'mall' ? '#18D2D9' : '#334155'}
                strokeWidth="1.2"
              />
              <text
                x="9"
                y="13"
                fill="#FFFFFF"
                fontSize="9"
                fontWeight="700"
                fontFamily="monospace"
              >
                AMAZONIA MALL
              </text>
              <text
                x="9"
                y="24"
                fill={activeHub === 'mall' ? '#18D2D9' : '#94A3B8'}
                fontSize="7.5"
                fontFamily="monospace"
              >
                BLOCK M PROVIDENCE, EBD
              </text>
            </g>
          </g>

          {/* Compass Rose (Top-Left) */}
          <g transform="translate(32 30)">
            <circle cx="0" cy="0" r="14" fill="#030D22" fillOpacity="0.82" stroke="#1E3A6E" strokeWidth="1" />
            <path d="M0 -9 L3 1 L0 -1 L-3 1 Z" fill="#18D2D9" />
            <path d="M0 9 L2 1 L0 3 L-2 1 Z" fill="#475569" />
            <text x="0" y="-16" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontWeight="700" fontFamily="monospace">
              N
            </text>
          </g>

          {/* Cartographic Scale Bar (Bottom-Right) */}
          <g transform="translate(468 296)">
            <line x1="0" y1="6" x2="72" y2="6" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="0" y1="2" x2="0" y2="9" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="36" y1="4" x2="36" y2="9" stroke="#94A3B8" strokeWidth="1" />
            <line x1="72" y1="2" x2="72" y2="9" stroke="#94A3B8" strokeWidth="1.2" />
            <text x="0" y="0" fill="#94A3B8" fontSize="7.5" fontFamily="monospace">
              0
            </text>
            <text x="60" y="0" fill="#94A3B8" fontSize="7.5" fontFamily="monospace">
              2 km
            </text>
          </g>
        </svg>
      </div>

      {/* 2-Hub Selector Buttons (44px touch targets) */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {HUB_ORDER.map((hubKey) => {
          const isSelected = activeHub === hubKey;
          return (
            <button
              key={hubKey}
              type="button"
              data-coverage-hub={hubKey}
              aria-pressed={isSelected}
              onClick={() => setActiveHub(hubKey)}
              className={`ctwt-pressable inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm border px-3 py-2 text-center font-mono text-[11px] font-semibold transition-colors ${
                isSelected
                  ? 'border-[#18D2D9] bg-[#18D2D9]/15 text-[#18D2D9]'
                  : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
              }`}
            >
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              <span>{copy.hubs[hubKey].shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Location Detail Card */}
      <div className="mt-3 rounded-sm border border-white/10 bg-white/5 px-3.5 py-3">
        <p className="font-mono text-[10px] tracking-wider text-[#18D2D9] uppercase">
          {activeDetail.badge}
        </p>
        <p className="mt-0.5 text-xs font-bold text-white">{activeDetail.title}</p>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-300">{activeDetail.address}</p>
        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{activeDetail.summary}</p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
          <a
            href={`tel:${activeDetail.phone.replace(/[^+\d]/g, '')}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-white hover:text-[#18D2D9]"
          >
            <Phone aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
            <span>{activeDetail.phone}</span>
          </a>

          <a
            data-coverage-directions="true"
            href={activeDetail.mapsUrl}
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
