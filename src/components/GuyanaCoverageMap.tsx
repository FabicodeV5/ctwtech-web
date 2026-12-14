import { useState } from 'react';
import { Radio } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

type HubKey = 'hq' | 'mall' | 'interior';

interface HubDetail {
  shortLabel: string;
  title: string;
  region: string;
  summary: string;
}

interface CoverageMapCopy {
  tag: string;
  heading: string;
  hubs: Record<HubKey, HubDetail>;
}

const COVERAGE_MAP_COPY: Record<string, CoverageMapCopy> = {
  en: {
    tag: 'OPERATIONAL FOOTPRINT · GUYANA',
    heading: 'Engineering Hubs & Field Coverage',
    hubs: {
      hq: {
        shortLabel: 'Georgetown HQ',
        title: 'Georgetown Headquarters (Mandela Ave)',
        region: 'Demerara Coastal Core',
        summary: 'Primary engineering dispatch, enterprise staging lab, rack assembly, and corporate support desk.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        title: 'Amazonia Mall Operations Hub (East Bank)',
        region: 'East Bank Demerara Corridor',
        summary: 'Commercial showroom, rapid retail hardware fulfillment, and East Bank technical service point.',
      },
      interior: {
        shortLabel: 'Interior & Offshore',
        title: 'Interior Mining, Port & Offshore Corridors',
        region: 'Nationwide & Coastal LEO Reach',
        summary: 'Turnkey Starlink Enterprise, solar/off-grid CCTV, and ruggedized communications for remote sites.',
      },
    },
  },
  fr: {
    tag: 'PRÉSENCE OPÉRATIONNELLE · GUYANA',
    heading: 'Centres d’Ingénierie & Couverture Terrain',
    hubs: {
      hq: {
        shortLabel: 'Siège Georgetown',
        title: 'Siège de Georgetown (Mandela Ave)',
        region: 'Cœur Côtier Demerara',
        summary: 'Centre principal d’ingénierie, laboratoire de configuration, assemblage de baies et support entreprise.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        title: 'Pôle Amazonia Mall (East Bank)',
        region: 'Corridor East Bank Demerara',
        summary: 'Espace commercial, retrait rapide d’équipements et point de service technique East Bank.',
      },
      interior: {
        shortLabel: 'Intérieur & Offshore',
        title: 'Corridors Miniers, Portuaires & Offshore',
        region: 'Couverture Nationale & LEO',
        summary: 'Déploiements Starlink Entreprise, vidéosurveillance autonome et liaisons critiques en zones isolées.',
      },
    },
  },
  es: {
    tag: 'DESPLIEGUE OPERATIVO · GUYANA',
    heading: 'Cobertura Operativa y Sedes',
    hubs: {
      hq: {
        shortLabel: 'Sede Georgetown',
        title: 'Sede Principal Georgetown (Mandela Ave)',
        region: 'Núcleo Costero Demerara',
        summary: 'Despacho principal de ingeniería, laboratorio de pruebas, armado de racks y mesa de soporte corporativo.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        title: 'Centro Amazonia Mall (East Bank)',
        region: 'Corredor East Bank Demerara',
        summary: 'Sala comercial, entrega rápida de hardware autorizado y punto de atención técnica en East Bank.',
      },
      interior: {
        shortLabel: 'Interior y Offshore',
        title: 'Corredores Mineros, Portuarios y Offshore',
        region: 'Alcance Nacional y LEO Costero',
        summary: 'Instalaciones llave en mano de Starlink Empresarial, CCTV autónomo y comunicaciones en sitios remotos.',
      },
    },
  },
  pt: {
    tag: 'PRESENÇA OPERACIONAL · GUIANA',
    heading: 'Bases de Engenharia e Cobertura de Campo',
    hubs: {
      hq: {
        shortLabel: 'Sede Georgetown',
        title: 'Matriz Georgetown (Mandela Ave)',
        region: 'Núcleo Costeiro Demerara',
        summary: 'Centro principal de engenharia, laboratório de staging, montagem de racks e suporte corporativo.',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        title: 'Unidade Amazonia Mall (East Bank)',
        region: 'Corredor East Bank Demerara',
        summary: 'Showroom comercial, retirada ágil de equipamentos autorizados e ponto técnico na região East Bank.',
      },
      interior: {
        shortLabel: 'Interior e Offshore',
        title: 'Corredores de Mineração, Portos e Offshore',
        region: 'Alcance Nacional e LEO Costeiro',
        summary: 'Implantação completa de Starlink Corporativo, CFTV autônomo e links críticos para áreas remotas.',
      },
    },
  },
  zh: {
    tag: '圭亚那业务覆盖 · 工程网点',
    heading: '运营总部与现场服务覆盖',
    hubs: {
      hq: {
        shortLabel: '乔治敦总部',
        title: '乔治敦总部（Mandela Ave）',
        region: '德梅拉拉沿海核心区',
        summary: '主工程调度中心、设备预装测试实验室、机柜集成与企业级技术支持中心。',
      },
      mall: {
        shortLabel: 'Amazonia Mall',
        title: 'Amazonia Mall 服务中心（East Bank）',
        region: '东岸德梅拉拉走廊',
        summary: '商业展示与原厂设备快速交付中心，覆盖东岸商业及工业园区现场响应。',
      },
      interior: {
        shortLabel: '内陆与离岸覆盖',
        title: '内陆矿区、港口与离岸走廊',
        region: '全国及近海 LEO 卫星覆盖',
        summary: '面向偏远矿区与海事平台的 Starlink 企业通信、离网安防与高可靠通信交付。',
      },
    },
  },
};

const HUB_ORDER: readonly HubKey[] = ['hq', 'mall', 'interior'] as const;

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
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#18D2D9] uppercase">
            {copy.tag}
          </p>
          <p className="font-display mt-1 text-sm font-bold text-white">{copy.heading}</p>
        </div>
        <Radio aria-hidden="true" className="h-4 w-4 shrink-0 text-[#18D2D9]" />
      </div>

      {/* Pure CSP-Safe Architectural Vector Map */}
      <div className="mt-3 rounded-sm border border-white/10 bg-[#04122E] p-2">
        <svg
          viewBox="0 0 420 200"
          role="img"
          aria-label={copy.heading}
          className="h-auto w-full"
          fill="none"
        >
          {/* Subtle architectural grid */}
          <path d="M0 50 H420 M0 100 H420 M0 150 H420 M105 0 V200 M210 0 V200 M315 0 V200" stroke="#18D2D9" strokeOpacity="0.08" strokeWidth="1" />

          {/* Stylized Atlantic Coastline & Demerara Corridor */}
          <path
            d="M36 42 C 110 38, 195 58, 285 92 C 335 110, 375 130, 405 148 L405 196 L36 196 Z"
            fill="#0A2B6E"
            fillOpacity="0.38"
            stroke="#18D2D9"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          {/* Demerara River corridor */}
          <path
            d="M236 74 C 232 104, 224 134, 214 176"
            stroke="#18D2D9"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          {/* Offshore LEO Satellite Coverage Arc */}
          <path
            d="M150 28 C 235 10, 325 26, 386 78"
            stroke="#18D2D9"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />

          {/* Connecting dispatch arcs from Georgetown HQ */}
          <path
            d="M238 78 L224 114"
            stroke="#18D2D9"
            strokeWidth={activeHub === 'mall' ? '2.2' : '1.2'}
            strokeOpacity={activeHub === 'mall' ? '1' : '0.5'}
          />
          <path
            d="M238 78 Q 165 105, 118 144"
            stroke="#18D2D9"
            strokeWidth={activeHub === 'interior' ? '2.2' : '1.2'}
            strokeDasharray="4 4"
            strokeOpacity={activeHub === 'interior' ? '1' : '0.5'}
          />

          {/* Pin 1: Georgetown HQ */}
          <g>
            {activeHub === 'hq' && (
              <circle cx="238" cy="78" r="14" fill="#18D2D9" fillOpacity="0.2" stroke="#18D2D9" strokeWidth="1.2" />
            )}
            <circle cx="238" cy="78" r="5" fill={activeHub === 'hq' ? '#18D2D9' : '#FFFFFF'} />
            <text x="250" y="75" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="monospace">
              GEORGETOWN HQ
            </text>
          </g>

          {/* Pin 2: Amazonia Mall */}
          <g>
            {activeHub === 'mall' && (
              <circle cx="224" cy="114" r="14" fill="#18D2D9" fillOpacity="0.2" stroke="#18D2D9" strokeWidth="1.2" />
            )}
            <circle cx="224" cy="114" r="5" fill={activeHub === 'mall' ? '#18D2D9' : '#CBD5E1'} />
            <text x="236" y="120" fill="#CBD5E1" fontSize="9.5" fontWeight="600" fontFamily="monospace">
              AMAZONIA MALL
            </text>
          </g>

          {/* Pin 3: Interior & Offshore Corridors */}
          <g>
            {activeHub === 'interior' && (
              <circle cx="118" cy="144" r="16" fill="#18D2D9" fillOpacity="0.2" stroke="#18D2D9" strokeWidth="1.2" />
            )}
            <circle cx="118" cy="144" r="5" fill={activeHub === 'interior' ? '#18D2D9' : '#94A3B8'} />
            <text x="52" y="168" fill="#CBD5E1" fontSize="9" fontWeight="600" fontFamily="monospace">
              INTERIOR / MINING LEO
            </text>
          </g>
        </svg>
      </div>

      {/* Hub Selector Buttons (44px touch targets) */}
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {HUB_ORDER.map((hubKey) => {
          const isSelected = activeHub === hubKey;
          return (
            <button
              key={hubKey}
              type="button"
              data-coverage-hub={hubKey}
              aria-pressed={isSelected}
              onClick={() => setActiveHub(hubKey)}
              className={`ctwt-pressable min-h-[44px] cursor-pointer rounded-sm border px-2 py-2 text-center font-mono text-[10px] font-semibold transition-colors ${
                isSelected
                  ? 'border-[#18D2D9] bg-[#18D2D9]/15 text-[#18D2D9]'
                  : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
              }`}
            >
              {copy.hubs[hubKey].shortLabel}
            </button>
          );
        })}
      </div>

      {/* Selected Hub Operational Readout */}
      <div className="mt-3 rounded-sm border border-white/10 bg-white/5 px-3.5 py-3">
        <p className="font-mono text-[10px] tracking-wider text-[#18D2D9] uppercase">
          {activeDetail.region}
        </p>
        <p className="mt-0.5 text-xs font-bold text-white">{activeDetail.title}</p>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-300">{activeDetail.summary}</p>
      </div>
    </div>
  );
}
