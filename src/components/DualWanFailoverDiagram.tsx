import { useState } from 'react';
import { Activity, RefreshCw, ShieldAlert } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

interface DualWanCopy {
  tag: string;
  heading: string;
  subheading: string;
  simulateCutCta: string;
  restoreFiberCta: string;
  fiberLabel: string;
  starlinkLabel: string;
  routerLabel: string;
  lanLabel: string;
  statusNormal: string;
  statusFailover: string;
  activePathLabel: string;
  activePathFiber: string;
  activePathStarlink: string;
  switchoverLabel: string;
  uptimeLabel: string;
  uptimeValue: string;
}

const DUAL_WAN_COPY: Record<string, DualWanCopy> = {
  en: {
    tag: 'INTERACTIVE ARCHITECTURE · DUAL-WAN CONTINUITY',
    heading: 'Automatic Fiber ↔ Starlink Enterprise Failover',
    subheading: 'Test how our SD-WAN routing architecture detects a terrestrial fiber outage and reroutes mission-critical traffic to LEO satellite links without dropping operations.',
    simulateCutCta: 'Simulate Fiber Outage',
    restoreFiberCta: 'Restore Primary Fiber',
    fiberLabel: 'Primary Fiber ISP',
    starlinkLabel: 'Starlink Enterprise LEO',
    routerLabel: 'SD-WAN Failover Core',
    lanLabel: 'Site LAN & Operations',
    statusNormal: 'PRIMARY FIBER ACTIVE · LEO HOT STANDBY',
    statusFailover: 'FIBER CUT DETECTED · STARLINK LEO CARRYING 100% LOAD',
    activePathLabel: 'Active Uplink',
    activePathFiber: 'Terrestrial Fiber',
    activePathStarlink: 'Starlink Enterprise LEO',
    switchoverLabel: 'Switchover Time',
    uptimeLabel: 'Site Operations',
    uptimeValue: '100% ONLINE',
  },
  fr: {
    tag: 'ARCHITECTURE INTERACTIVE · CONTINUITÉ DUAL-WAN',
    heading: 'Basculement Automatique Fibre ↔ Starlink Entreprise',
    subheading: 'Simulez une coupure de fibre terrestre pour visualiser la bascule instantanée du trafic critique vers la liaison satellite LEO sans interruption.',
    simulateCutCta: 'Simuler une Coupure Fibre',
    restoreFiberCta: 'Rétablir la Fibre Principale',
    fiberLabel: 'Fibre Primaire',
    starlinkLabel: 'Starlink Entreprise LEO',
    routerLabel: 'Cœur SD-WAN Failover',
    lanLabel: 'Réseau LAN & Opérations',
    statusNormal: 'FIBRE ACTIVE · LEO EN VEILLE CHAUDE',
    statusFailover: 'COUPURE FIBRE · STARLINK LEO ASSURE 100% DU TRAFIC',
    activePathLabel: 'Lien Actif',
    activePathFiber: 'Fibre Terrestre',
    activePathStarlink: 'Starlink Entreprise LEO',
    switchoverLabel: 'Temps de Bascule',
    uptimeLabel: 'État du Site',
    uptimeValue: '100% EN LIGNE',
  },
  es: {
    tag: 'ARQUITECTURA INTERACTIVA · CONTINUIDAD DUAL-WAN',
    heading: 'Conmutación Automática Fibra ↔ Starlink Empresarial',
    subheading: 'Simula una caída del enlace terrestre de fibra para comprobar cómo el núcleo SD-WAN redirige el tráfico crítico a Starlink LEO sin detener la operación.',
    simulateCutCta: 'Simular Corte de Fibra',
    restoreFiberCta: 'Restaurar Fibra Principal',
    fiberLabel: 'Fibra Terrestre Principal',
    starlinkLabel: 'Starlink Empresarial LEO',
    routerLabel: 'Núcleo SD-WAN Failover',
    lanLabel: 'Red LAN y Operaciones',
    statusNormal: 'FIBRA ACTIVA · STARLINK EN RESPALDO ACTIVO',
    statusFailover: 'CORTE DE FIBRA · STARLINK LEO ASUME EL 100% DEL TRÁFICO',
    activePathLabel: 'Enlace Activo',
    activePathFiber: 'Fibra Terrestre',
    activePathStarlink: 'Starlink Empresarial LEO',
    switchoverLabel: 'Conmutación',
    uptimeLabel: 'Operación del Sitio',
    uptimeValue: '100% EN LÍNEA',
  },
  pt: {
    tag: 'ARQUITETURA INTERATIVA · CONTINUIDADE DUAL-WAN',
    heading: 'Failover Automático Fibra ↔ Starlink Corporativo',
    subheading: 'Simule uma queda na fibra terrestre e veja o núcleo SD-WAN redirecionar o tráfego crítico para o link LEO sem derrubar a operação.',
    simulateCutCta: 'Simular Queda de Fibra',
    restoreFiberCta: 'Restaurar Fibra Principal',
    fiberLabel: 'Fibra Terrestre Principal',
    starlinkLabel: 'Starlink Corporativo LEO',
    routerLabel: 'Núcleo SD-WAN Failover',
    lanLabel: 'Rede LAN e Operações',
    statusNormal: 'FIBRA ATIVA · LEO EM STANDBY ATIVO',
    statusFailover: 'QUEDA DE FIBRA · STARLINK LEO ASSUME 100% DA CARGA',
    activePathLabel: 'Link Ativo',
    activePathFiber: 'Fibra Terrestre',
    activePathStarlink: 'Starlink Corporativo LEO',
    switchoverLabel: 'Comutação',
    uptimeLabel: 'Operação do Local',
    uptimeValue: '100% ONLINE',
  },
  zh: {
    tag: '交互式架构演示 · 双 WAN 连续性',
    heading: '光纤 ↔ Starlink 企业卫星自动热备切换',
    subheading: '一键模拟地面光纤中断，实时查看 SD-WAN 核心如何自动将关键业务流量切换至 LEO 卫星链路，保障现场持续在线。',
    simulateCutCta: '模拟地面光纤中断',
    restoreFiberCta: '恢复主光纤链路',
    fiberLabel: '主用地面光纤',
    starlinkLabel: 'Starlink 企业 LEO',
    routerLabel: 'SD-WAN 故障切换核心',
    lanLabel: '现场局域网与业务',
    statusNormal: '主光纤运行中 · LEO 热备就绪',
    statusFailover: '检测到光纤中断 · STARLINK LEO 承载 100% 流量',
    activePathLabel: '当前活跃链路',
    activePathFiber: '地面光纤',
    activePathStarlink: 'Starlink 企业 LEO',
    switchoverLabel: '切换时延',
    uptimeLabel: '业务状态',
    uptimeValue: '100% 在线',
  },
};

export function DualWanFailoverDiagram() {
  const { locale } = useLocale();
  const copy = DUAL_WAN_COPY[locale] ?? DUAL_WAN_COPY.en;
  const [fiberOutage, setFiberOutage] = useState(false);

  const stateAttr = fiberOutage ? 'starlink-failover' : 'fiber-primary';

  return (
    <section
      data-dualwan-simulator="true"
      data-failover-state={stateAttr}
      className="border-t border-slate-200 bg-slate-50/70 py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="overflow-hidden rounded-md border border-slate-200 bg-[#030D22] p-6 text-white sm:p-8">
          <div className="flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#18D2D9] uppercase">
                {copy.tag}
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {copy.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {copy.subheading}
              </p>
            </div>

            <button
              type="button"
              data-dualwan-toggle="true"
              aria-pressed={fiberOutage}
              onClick={() => setFiberOutage((prev) => !prev)}
              className={`ctwt-pressable inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm border px-5 py-2.5 text-xs font-semibold transition-colors ${
                fiberOutage
                  ? 'border-[#18D2D9] bg-[#18D2D9] text-[#030D22] hover:bg-white'
                  : 'border-amber-400/60 bg-amber-500/15 text-amber-200 hover:border-amber-300 hover:bg-amber-500/25'
              }`}
            >
              {fiberOutage ? (
                <RefreshCw className="h-4 w-4" />
              ) : (
                <ShieldAlert className="h-4 w-4" />
              )}
              <span>{fiberOutage ? copy.restoreFiberCta : copy.simulateCutCta}</span>
            </button>
          </div>

          {/* Pure CSP-safe Architectural SVG Topology */}
          <div className="mt-6 rounded-sm border border-white/10 bg-[#04122E] p-4 sm:p-6">
            <svg
              viewBox="0 0 640 220"
              role="img"
              aria-label={copy.heading}
              className="h-auto w-full"
              fill="none"
            >
              {/* Fiber Path (Top Left -> Center Router) */}
              <path
                d="M170 62 C 225 62, 235 110, 275 110"
                stroke={fiberOutage ? '#EF4444' : '#18D2D9'}
                strokeWidth={fiberOutage ? '2' : '3'}
                strokeDasharray={fiberOutage ? '6 6' : undefined}
                strokeOpacity={fiberOutage ? '0.65' : '1'}
              />
              {fiberOutage && (
                <g transform="translate(216 68)">
                  <circle cx="0" cy="0" r="10" fill="#7F1D1D" stroke="#EF4444" strokeWidth="1.5" />
                  <path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke="#FCA5A5" strokeWidth="1.8" strokeLinecap="round" />
                </g>
              )}

              {/* Starlink LEO Path (Bottom Left -> Center Router) */}
              <path
                d="M170 158 C 225 158, 235 110, 275 110"
                stroke={fiberOutage ? '#18D2D9' : '#64748B'}
                strokeWidth={fiberOutage ? '3.5' : '2'}
                strokeDasharray={fiberOutage ? undefined : '5 5'}
                strokeOpacity={fiberOutage ? '1' : '0.55'}
              />

              {/* Router -> Site Core LAN (Always Active) */}
              <path
                d="M405 110 L470 110"
                stroke="#18D2D9"
                strokeWidth="3.5"
              />
              <circle cx="438" cy="110" r="4" fill="#18D2D9" />

              {/* Node 1: Primary Fiber ISP */}
              <rect
                x="16"
                y="32"
                width="154"
                height="60"
                rx="4"
                fill={fiberOutage ? '#1F1220' : '#0A2B6E'}
                stroke={fiberOutage ? '#EF4444' : '#18D2D9'}
                strokeWidth="1.5"
              />
              <circle cx="32" cy="52" r="4" fill={fiberOutage ? '#EF4444' : '#18D2D9'} />
              <text x="44" y="56" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
                WAN 1 · FIBER
              </text>
              <text x="28" y="76" fill={fiberOutage ? '#FCA5A5' : '#CBD5E1'} fontSize="10" fontFamily="sans-serif">
                {copy.fiberLabel}
              </text>

              {/* Node 2: Starlink Enterprise LEO */}
              <rect
                x="16"
                y="128"
                width="154"
                height="60"
                rx="4"
                fill={fiberOutage ? '#0A2B6E' : '#0B1933'}
                stroke={fiberOutage ? '#18D2D9' : '#475569'}
                strokeWidth={fiberOutage ? '2' : '1.5'}
              />
              <circle cx="32" cy="148" r="4" fill={fiberOutage ? '#18D2D9' : '#94A3B8'} />
              <text x="44" y="152" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
                WAN 2 · LEO
              </text>
              <text x="28" y="172" fill={fiberOutage ? '#E2E8F0' : '#94A3B8'} fontSize="10" fontFamily="sans-serif">
                {copy.starlinkLabel}
              </text>

              {/* Node 3: SD-WAN Failover Core */}
              <rect
                x="275"
                y="74"
                width="130"
                height="72"
                rx="4"
                fill="#071C42"
                stroke="#18D2D9"
                strokeWidth="1.8"
              />
              <text x="340" y="102" textAnchor="middle" fill="#18D2D9" fontSize="11" fontWeight="700" fontFamily="monospace">
                BGP / SD-WAN
              </text>
              <text x="340" y="122" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="sans-serif">
                {copy.routerLabel}
              </text>

              {/* Node 4: Site Core LAN & Operations */}
              <rect
                x="470"
                y="74"
                width="154"
                height="72"
                rx="4"
                fill="#0A2B6E"
                stroke="#18D2D9"
                strokeWidth="1.8"
              />
              <circle cx="486" cy="96" r="4.5" fill="#22C55E" />
              <text x="498" y="100" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
                {copy.uptimeValue}
              </text>
              <text x="482" y="122" fill="#CBD5E1" fontSize="10" fontFamily="sans-serif">
                {copy.lanLabel}
              </text>
            </svg>
          </div>

          {/* Live Telemetry Readout */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-sm border border-white/10 bg-white/5 px-4 py-3">
              <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                {copy.activePathLabel}
              </p>
              <p className="mt-1 font-mono text-xs font-bold text-[#18D2D9]">
                {fiberOutage ? copy.activePathStarlink : copy.activePathFiber}
              </p>
            </div>
            <div className="rounded-sm border border-white/10 bg-white/5 px-4 py-3">
              <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                {copy.switchoverLabel}
              </p>
              <p className="mt-1 font-mono text-xs font-bold text-white">&lt; 300 ms</p>
            </div>
            <div className="rounded-sm border border-white/10 bg-white/5 px-4 py-3">
              <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                {copy.uptimeLabel}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-400">
                <Activity className="h-3.5 w-3.5" />
                <span>{fiberOutage ? copy.statusFailover : copy.statusNormal}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
