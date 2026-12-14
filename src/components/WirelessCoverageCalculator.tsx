import { useState } from 'react';
import { MessageCircle, Radio, Router, Signal, Users, Wifi } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { buildWhatsAppUrl } from '../services/formDelivery';
import {
  calculateRadioCoverage,
  calculateWifiCoverage,
  type WirelessAreaSqm,
  type WirelessEnvironment,
  type WirelessMode,
} from '../utils/engineeringCalculators';

const AREA_OPTIONS: readonly WirelessAreaSqm[] = [300, 1000, 2500, 6000] as const;
const ENV_OPTIONS: readonly WirelessEnvironment[] = ['open', 'office', 'concrete', 'outdoor'] as const;

interface WirelessCopy {
  tag: string;
  wifiHeading: string;
  wifiSubheading: string;
  radioHeading: string;
  radioSubheading: string;
  areaLabel: string;
  envLabel: string;
  envs: Record<WirelessEnvironment, string>;
  wifiAps: string;
  wifiSwitch: string;
  wifiClients: string;
  wifiStandard: string;
  radioBand: string;
  radioArch: string;
  radioRange: string;
  radioGroups: string;
  archLabels: Record<'simplex' | 'single-repeater' | 'ip-linked', string>;
  ctaWifi: string;
  ctaRadio: string;
  waWifiPrefix: string;
  waRadioPrefix: string;
}

const COPY: Record<string, WirelessCopy> = {
  en: {
    tag: 'RF & COVERAGE ENGINEERING ESTIMATOR',
    wifiHeading: 'Enterprise Wi-Fi Access Point & PoE Estimator',
    wifiSubheading:
      'Model floor footprint and structural attenuation to size managed access points, PoE+ switching, and concurrent client headroom.',
    radioHeading: 'Two-Way Digital Radio & Repeater Coverage Planner',
    radioSubheading:
      'Select operational footprint and terrain density to recommend VHF vs. UHF spectrum and DMR repeater architecture.',
    areaLabel: 'Site Footprint (m²)',
    envLabel: 'Structural / Terrain Profile',
    envs: {
      open: 'Open / Warehouse',
      office: 'Multi-Room Office',
      concrete: 'Dense Concrete / Steel',
      outdoor: 'Outdoor / Yard / Port',
    },
    wifiAps: 'Managed Access Points',
    wifiSwitch: 'PoE+ Switch Class',
    wifiClients: 'Client Capacity',
    wifiStandard: 'Recommended Tier',
    radioBand: 'Recommended Band',
    radioArch: 'Repeater Topology',
    radioRange: 'Estimated Range',
    radioGroups: 'Digital Talkgroups',
    archLabels: {
      simplex: 'Direct Digital Simplex',
      'single-repeater': '1× DMR Tier II Repeater',
      'ip-linked': 'IP-Linked Multi-Site Repeaters',
    },
    ctaWifi: 'Send Wi-Fi Plan via WhatsApp',
    ctaRadio: 'Send Radio Plan via WhatsApp',
    waWifiPrefix: 'Hello CT Williams Technologies, please quote this Enterprise Wi-Fi sizing:',
    waRadioPrefix: 'Hello CT Williams Technologies, please quote this Two-Way Radio architecture:',
  },
  es: {
    tag: 'ESTIMADOR DE COBERTURA RF',
    wifiHeading: 'Calculadora de Puntos de Acceso Wi-Fi y PoE+',
    wifiSubheading:
      'Calcula puntos de acceso gestionados, switch PoE+ y capacidad de usuarios concurrentes según el área y tipo de construcción.',
    radioHeading: 'Planificador de Cobertura Radio Digital y Repetidores',
    radioSubheading:
      'Define el tamaño del sitio y el entorno para recomendar banda VHF/UHF y topología de repetidor DMR.',
    areaLabel: 'Superficie del Sitio (m²)',
    envLabel: 'Entorno / Estructura',
    envs: {
      open: 'Abierto / Bodega',
      office: 'Oficinas Divididas',
      concrete: 'Concreto / Acero Denso',
      outdoor: 'Exterior / Patio / Puerto',
    },
    wifiAps: 'Puntos de Acceso (APs)',
    wifiSwitch: 'Switch PoE+ Sugerido',
    wifiClients: 'Dispositivos Concurrentes',
    wifiStandard: 'Estándar Recomendado',
    radioBand: 'Banda Recomendada',
    radioArch: 'Arquitectura Repetidor',
    radioRange: 'Alcance Estimado',
    radioGroups: 'Grupos Digitales',
    archLabels: {
      simplex: 'Digital Directo (Simplex)',
      'single-repeater': '1× Repetidor DMR Tier II',
      'ip-linked': 'Repetidores Enlazados por IP',
    },
    ctaWifi: 'Enviar Plan Wi-Fi por WhatsApp',
    ctaRadio: 'Enviar Plan Radio por WhatsApp',
    waWifiPrefix: 'Hola CT Williams Technologies, solicito cotización para este plan Wi-Fi:',
    waRadioPrefix: 'Hola CT Williams Technologies, solicito cotización para este sistema de Radio:',
  },
  fr: {
    tag: 'ESTIMATEUR COUVERTURE RF',
    wifiHeading: 'Estimateur Wi-Fi Entreprise & Switch PoE+',
    wifiSubheading:
      'Dimensionnez le nombre de bornes Wi-Fi, le switch PoE+ et la capacité clients selon la surface et les matériaux.',
    radioHeading: 'Planificateur Radio Numérique & Répéteur DMR',
    radioSubheading:
      'Choisissez la surface et la densité du site pour recommander la bande VHF/UHF et la topologie de répéteur.',
    areaLabel: 'Surface du Site (m²)',
    envLabel: 'Structure / Terrain',
    envs: {
      open: 'Ouvert / Entrepôt',
      office: 'Bureaux Cloisonnés',
      concrete: 'Béton / Acier Dense',
      outdoor: 'Extérieur / Port',
    },
    wifiAps: 'Bornes Wi-Fi Requises',
    wifiSwitch: 'Switch PoE+ Recommandé',
    wifiClients: 'Capacité Clients',
    wifiStandard: 'Gamme Conseillée',
    radioBand: 'Bande Recommandée',
    radioArch: 'Topologie Répéteur',
    radioRange: 'Portée Estimée',
    radioGroups: 'Groupes de Travail',
    archLabels: {
      simplex: 'Direct Numérique (Simplex)',
      'single-repeater': '1× Répéteur DMR Tier II',
      'ip-linked': 'Répéteurs Interconnectés IP',
    },
    ctaWifi: 'Envoyer ce plan Wi-Fi sur WhatsApp',
    ctaRadio: 'Envoyer ce plan Radio sur WhatsApp',
    waWifiPrefix: 'Bonjour CT Williams Technologies, merci de chiffrer ce déploiement Wi-Fi :',
    waRadioPrefix: 'Bonjour CT Williams Technologies, merci de chiffrer ce système Radio :',
  },
  pt: {
    tag: 'ESTIMADOR DE COBERTURA RF',
    wifiHeading: 'Calculadora de Access Points Wi-Fi & PoE+',
    wifiSubheading:
      'Dimensione pontos de acesso corporativos, switch PoE+ e capacidade simultânea conforme área e obstáculos.',
    radioHeading: 'Planejador de Rádio Digital e Repetidora DMR',
    radioSubheading:
      'Selecione o porte do local e o ambiente para definir espectro VHF/UHF e arquitetura de repetidora.',
    areaLabel: 'Área do Local (m²)',
    envLabel: 'Estrutura / Terreno',
    envs: {
      open: 'Galpão / Aberto',
      office: 'Escritórios Divididos',
      concrete: 'Concreto / Aço Denso',
      outdoor: 'Externo / Pátio / Porto',
    },
    wifiAps: 'Access Points (APs)',
    wifiSwitch: 'Switch PoE+ Sugerido',
    wifiClients: 'Clientes Simultâneos',
    wifiStandard: 'Padrão Recomendado',
    radioBand: 'Faixa Recomendada',
    radioArch: 'Topologia Repetidora',
    radioRange: 'Alcance Estimado',
    radioGroups: 'Grupos Digitais',
    archLabels: {
      simplex: 'Digital Direto (Simplex)',
      'single-repeater': '1× Repetidora DMR Tier II',
      'ip-linked': 'Repetidoras Conectadas via IP',
    },
    ctaWifi: 'Enviar Plano Wi-Fi no WhatsApp',
    ctaRadio: 'Enviar Plano Rádio no WhatsApp',
    waWifiPrefix: 'Olá CT Williams Technologies, gostaria de orçamento para este plano Wi-Fi:',
    waRadioPrefix: 'Olá CT Williams Technologies, gostaria de orçamento para este sistema de Rádio:',
  },
  zh: {
    tag: '射频覆盖工程估算工具',
    wifiHeading: '企业 Wi-Fi 无线 AP 与 PoE+ 覆盖估算器',
    wifiSubheading:
      '根据场地面积与墙体衰减特性，快速估算所需企业级无线 AP 数量、PoE+ 交换机端口与并发终端容量。',
    radioHeading: '数字对讲与中继台覆盖规划器',
    radioSubheading:
      '根据作业区域规模与建筑地形，自动推荐 VHF/UHF 频段及 DMR 中继组网架构。',
    areaLabel: '场地覆盖面积 (m²)',
    envLabel: '建筑结构 / 地形环境',
    envs: {
      open: '开阔仓储 / 厂房',
      office: '多层隔断办公区',
      concrete: '高密度混凝土 / 钢结构',
      outdoor: '室外园区 / 码头港口',
    },
    wifiAps: '建议部署 AP 数量',
    wifiSwitch: '推荐 PoE+ 交换机',
    wifiClients: '并发终端容量',
    wifiStandard: '推荐无线规格',
    radioBand: '推荐工作频段',
    radioArch: '中继组网架构',
    radioRange: '预估通信距离',
    radioGroups: '建议数字通话组',
    archLabels: {
      simplex: '数字直通模式 (Simplex)',
      'single-repeater': '1× DMR Tier II 单中继台',
      'ip-linked': 'IP 互联多基站中继',
    },
    ctaWifi: '通过 WhatsApp 发送 Wi-Fi 方案',
    ctaRadio: '通过 WhatsApp 发送对讲方案',
    waWifiPrefix: '您好 CT Williams Technologies，请为以下企业 Wi-Fi 覆盖方案报价：',
    waRadioPrefix: '您好 CT Williams Technologies，请为以下数字无线电对讲方案报价：',
  },
};

export function WirelessCoverageCalculator({ mode }: { mode: WirelessMode }) {
  const { locale } = useLocale();
  const copy = COPY[locale] ?? COPY.en;

  const [areaSqm, setAreaSqm] = useState<WirelessAreaSqm>(1000);
  const [environment, setEnvironment] = useState<WirelessEnvironment>('office');

  const wifiResult = calculateWifiCoverage(areaSqm, environment);
  const radioResult = calculateRadioCoverage(areaSqm, environment);

  const waMessage =
    mode === 'wifi'
      ? `${copy.waWifiPrefix} ${areaSqm}m² (${copy.envs[environment]}) -> ${wifiResult.recommendedAps} APs, ${wifiResult.poeSwitchPorts}-Port PoE+ Switch (${wifiResult.recommendedStandard}).`
      : `${copy.waRadioPrefix} ${areaSqm}m² (${copy.envs[environment]}) -> ${radioResult.recommendedBand}, ${copy.archLabels[radioResult.repeaterArchitecture]}, ${radioResult.effectiveRangeKm}.`;

  return (
    <section
      data-wireless-calculator="true"
      data-calculator-mode={mode}
      className="border-t border-slate-200 bg-slate-50 py-12 print:break-inside-avoid"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="overflow-hidden rounded-md border border-slate-200 bg-[#030D22] p-5 text-white sm:p-7">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#18D2D9] uppercase">
                {copy.tag}
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-white sm:text-2xl">
                {mode === 'wifi' ? copy.wifiHeading : copy.radioHeading}
              </h2>
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                {mode === 'wifi' ? copy.wifiSubheading : copy.radioSubheading}
              </p>
            </div>
            <a
              data-wireless-wa-cta="true"
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="ctwt-pressable inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-sm border border-[#18D2D9] bg-[#18D2D9]/15 px-4 py-2.5 font-mono text-xs font-semibold text-[#18D2D9] transition-colors hover:bg-[#18D2D9] hover:text-[#030D22]"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              <span>{mode === 'wifi' ? copy.ctaWifi : copy.ctaRadio}</span>
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-wider text-slate-300 uppercase">
                {copy.areaLabel}
              </p>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {AREA_OPTIONS.map((sqm) => (
                  <button
                    key={sqm}
                    type="button"
                    data-wireless-area={sqm}
                    aria-pressed={areaSqm === sqm}
                    onClick={() => setAreaSqm(sqm)}
                    className={`ctwt-pressable min-h-[44px] cursor-pointer rounded-sm border font-mono text-xs font-bold transition-colors ${
                      areaSqm === sqm
                        ? 'border-[#18D2D9] bg-[#18D2D9]/20 text-[#18D2D9]'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {sqm.toLocaleString()} m²
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-wider text-slate-300 uppercase">
                {copy.envLabel}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {ENV_OPTIONS.map((env) => (
                  <button
                    key={env}
                    type="button"
                    data-wireless-env={env}
                    aria-pressed={environment === env}
                    onClick={() => setEnvironment(env)}
                    className={`ctwt-pressable min-h-[44px] cursor-pointer rounded-sm border px-2 font-mono text-[10.5px] font-semibold transition-colors ${
                      environment === env
                        ? 'border-[#18D2D9] bg-[#18D2D9]/20 text-[#18D2D9]'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {copy.envs[env]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {mode === 'wifi' ? (
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-sm border border-[#18D2D9]/35 bg-[#0A2B6E]/35 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#18D2D9] uppercase">
                  <Wifi aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{copy.wifiAps}</span>
                </div>
                <p data-wifi-output-aps="true" className="font-display mt-2 text-2xl font-extrabold text-white">
                  {wifiResult.recommendedAps} APs
                </p>
              </div>

              <div className="rounded-sm border border-white/15 bg-white/5 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 uppercase">
                  <Router aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
                  <span>{copy.wifiSwitch}</span>
                </div>
                <p className="font-display mt-2 text-xl font-bold text-white">
                  {wifiResult.poeSwitchPorts}-Port PoE+
                </p>
              </div>

              <div className="rounded-sm border border-white/15 bg-white/5 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 uppercase">
                  <Users aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
                  <span>{copy.wifiClients}</span>
                </div>
                <p className="font-display mt-2 text-xl font-bold text-white">
                  ~{wifiResult.concurrentClients}
                </p>
              </div>

              <div className="rounded-sm border border-white/15 bg-white/5 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 uppercase">
                  <Signal aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
                  <span>{copy.wifiStandard}</span>
                </div>
                <p className="font-display mt-2 text-base font-bold text-white">
                  {wifiResult.recommendedStandard}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-sm border border-[#18D2D9]/35 bg-[#0A2B6E]/35 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#18D2D9] uppercase">
                  <Radio aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{copy.radioBand}</span>
                </div>
                <p data-radio-output-band="true" className="font-display mt-2 text-lg font-extrabold text-white">
                  {radioResult.recommendedBand}
                </p>
              </div>

              <div className="rounded-sm border border-white/15 bg-white/5 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 uppercase">
                  <Signal aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
                  <span>{copy.radioArch}</span>
                </div>
                <p data-radio-output-arch="true" className="font-display mt-2 text-base font-bold text-white">
                  {copy.archLabels[radioResult.repeaterArchitecture]}
                </p>
              </div>

              <div className="rounded-sm border border-white/15 bg-white/5 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 uppercase">
                  <Radio aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
                  <span>{copy.radioRange}</span>
                </div>
                <p className="font-display mt-2 text-xl font-bold text-white">
                  {radioResult.effectiveRangeKm}
                </p>
              </div>

              <div className="rounded-sm border border-white/15 bg-white/5 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 uppercase">
                  <Users aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
                  <span>{copy.radioGroups}</span>
                </div>
                <p className="font-display mt-2 text-xl font-bold text-white">
                  {radioResult.recommendedTalkgroups} Channels
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
