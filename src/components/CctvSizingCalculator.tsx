import { useState } from 'react';
import { Camera, HardDrive, MessageCircle, ShieldCheck, Zap } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { buildWhatsAppUrl } from '../services/formDelivery';
import {
  calculateCctvSizing,
  type CctvCameraCount,
  type CctvRecordingMode,
  type CctvResolution,
  type CctvRetentionDays,
} from '../utils/engineeringCalculators';

const CAMERA_OPTIONS: readonly CctvCameraCount[] = [4, 8, 16, 32, 64] as const;
const RESOLUTION_OPTIONS: readonly CctvResolution[] = ['1080p', '4mp', '4k'] as const;
const RETENTION_OPTIONS: readonly CctvRetentionDays[] = [14, 30, 60, 90] as const;

interface CctvCalcCopy {
  tag: string;
  heading: string;
  subheading: string;
  camerasLabel: string;
  resolutionLabel: string;
  retentionLabel: string;
  modeLabel: string;
  continuousLabel: string;
  motionLabel: string;
  daysSuffix: string;
  outStorage: string;
  outNvr: string;
  outBitrate: string;
  outPoe: string;
  nvrSuffix: string;
  ctaWhatsapp: string;
  waPrefix: string;
}

const COPY: Record<string, CctvCalcCopy> = {
  en: {
    tag: 'INTERACTIVE ENGINEERING TOOL',
    heading: 'CCTV Storage & NVR Sizing Calculator',
    subheading:
      'Estimate H.265+ surveillance storage (with 15% RAID/metadata buffer), NVR channel class, and PoE switch budget for your site.',
    camerasLabel: 'Camera Channels',
    resolutionLabel: 'Sensor Resolution',
    retentionLabel: 'Archive Retention',
    modeLabel: 'Recording Profile',
    continuousLabel: '24/7 Continuous',
    motionLabel: 'Smart Motion (AI)',
    daysSuffix: 'd',
    outStorage: 'Recommended Storage',
    outNvr: 'NVR Architecture',
    outBitrate: 'Ingress Bitrate',
    outPoe: 'PoE Power Budget',
    nvrSuffix: 'CH Enterprise NVR',
    ctaWhatsapp: 'Send CCTV Sizing via WhatsApp',
    waPrefix: 'Hello CT Williams Technologies, please quote this CCTV architecture:',
  },
  es: {
    tag: 'HERRAMIENTA DE INGENIERÍA',
    heading: 'Calculadora de Almacenamiento CCTV y NVR',
    subheading:
      'Estima el almacenamiento H.265+ (con 15% de margen RAID/metadatos), capacidad de NVR y presupuesto eléctrico PoE para tu proyecto.',
    camerasLabel: 'Cámaras IP',
    resolutionLabel: 'Resolución',
    retentionLabel: 'Días de Retención',
    modeLabel: 'Perfil de Grabación',
    continuousLabel: 'Continuo 24/7',
    motionLabel: 'Movimiento IA',
    daysSuffix: 'd',
    outStorage: 'Almacenamiento Sugerido',
    outNvr: 'Clase de NVR',
    outBitrate: 'Ancho de Banda',
    outPoe: 'Presupuesto PoE',
    nvrSuffix: 'CH NVR Empresarial',
    ctaWhatsapp: 'Enviar Dimensionamiento por WhatsApp',
    waPrefix: 'Hola CT Williams Technologies, solicito cotización para esta arquitectura CCTV:',
  },
  fr: {
    tag: 'OUTIL D’INGÉNIERIE INTERACTIF',
    heading: 'Calculateur de Stockage CCTV & NVR',
    subheading:
      'Estimez le stockage H.265+ (marge RAID/métadonnées +15 %), la classe NVR et le budget électrique PoE pour votre site.',
    camerasLabel: 'Caméras IP',
    resolutionLabel: 'Résolution',
    retentionLabel: 'Rétention',
    modeLabel: 'Mode d’Enregistrement',
    continuousLabel: 'Continu 24/7',
    motionLabel: 'Détection IA',
    daysSuffix: 'j',
    outStorage: 'Stockage Recommandé',
    outNvr: 'Architecture NVR',
    outBitrate: 'Débit Entrant',
    outPoe: 'Budget PoE',
    nvrSuffix: 'CH NVR Entreprise',
    ctaWhatsapp: 'Envoyer ce dimensionnement sur WhatsApp',
    waPrefix: 'Bonjour CT Williams Technologies, merci de chiffrer cette architecture CCTV :',
  },
  pt: {
    tag: 'FERRAMENTA DE ENGENHARIA',
    heading: 'Calculadora de Armazenamento CFTV & NVR',
    subheading:
      'Estime o armazenamento H.265+ (com margem de 15% para RAID/metadados), classe do NVR e orçamento PoE para sua operação.',
    camerasLabel: 'Câmeras IP',
    resolutionLabel: 'Resolução',
    retentionLabel: 'Retenção',
    modeLabel: 'Perfil de Gravação',
    continuousLabel: 'Contínuo 24/7',
    motionLabel: 'Movimento IA',
    daysSuffix: 'd',
    outStorage: 'Armazenamento Sugerido',
    outNvr: 'Classe do NVR',
    outBitrate: 'Taxa de Bits',
    outPoe: 'Orçamento PoE',
    nvrSuffix: 'CH NVR Corporativo',
    ctaWhatsapp: 'Enviar Dimensionamento no WhatsApp',
    waPrefix: 'Olá CT Williams Technologies, gostaria de orçamento para esta arquitetura CFTV:',
  },
  zh: {
    tag: '工程互动选型工具',
    heading: 'CCTV 录像存储与 NVR 容量计算器',
    subheading:
      '基于 H.265+ 编码（含 15% RAID 与元数据冗余），快速估算监控硬盘容量、NVR 通道规格与 PoE 供电预算。',
    camerasLabel: '摄像机路数',
    resolutionLabel: '画质分辨率',
    retentionLabel: '录像保存天数',
    modeLabel: '录像模式',
    continuousLabel: '24/7 全天连续',
    motionLabel: 'AI 智能移动侦测',
    daysSuffix: '天',
    outStorage: '建议存储容量',
    outNvr: '推荐 NVR 规格',
    outBitrate: '总接入码率',
    outPoe: 'PoE 供电预算',
    nvrSuffix: '路企业级 NVR',
    ctaWhatsapp: '通过 WhatsApp 发送选型清单',
    waPrefix: '您好 CT Williams Technologies，请为以下 CCTV 监控配置报价：',
  },
};

export function CctvSizingCalculator() {
  const { locale } = useLocale();
  const copy = COPY[locale] ?? COPY.en;

  const [cameras, setCameras] = useState<CctvCameraCount>(16);
  const [resolution, setResolution] = useState<CctvResolution>('4mp');
  const [retentionDays, setRetentionDays] = useState<CctvRetentionDays>(30);
  const [recordingMode, setRecordingMode] = useState<CctvRecordingMode>('continuous');

  const result = calculateCctvSizing({ cameras, resolution, retentionDays, recordingMode });

  const waMessage = `${copy.waPrefix} ${cameras}x ${resolution.toUpperCase()}, ${retentionDays}${copy.daysSuffix} (${
    recordingMode === 'continuous' ? copy.continuousLabel : copy.motionLabel
  }) -> ${result.storageTb} TB / ${result.recommendedNvrChannels}CH NVR / ${result.poeBudgetWatts}W PoE.`;

  return (
    <section
      data-cctv-calculator="true"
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
                {copy.heading}
              </h2>
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                {copy.subheading}
              </p>
            </div>
            <a
              data-cctv-wa-cta="true"
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="ctwt-pressable inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-sm border border-[#18D2D9] bg-[#18D2D9]/15 px-4 py-2.5 font-mono text-xs font-semibold text-[#18D2D9] transition-colors hover:bg-[#18D2D9] hover:text-[#030D22]"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              <span>{copy.ctaWhatsapp}</span>
            </a>
          </div>

          {/* Interactive Controls */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-wider text-slate-300 uppercase">
                {copy.camerasLabel}
              </p>
              <div className="mt-2 grid grid-cols-5 gap-1.5">
                {CAMERA_OPTIONS.map((count) => (
                  <button
                    key={count}
                    type="button"
                    data-cctv-cameras={count}
                    aria-pressed={cameras === count}
                    onClick={() => setCameras(count)}
                    className={`ctwt-pressable min-h-[44px] cursor-pointer rounded-sm border font-mono text-xs font-bold transition-colors ${
                      cameras === count
                        ? 'border-[#18D2D9] bg-[#18D2D9]/20 text-[#18D2D9]'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-wider text-slate-300 uppercase">
                {copy.resolutionLabel}
              </p>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {RESOLUTION_OPTIONS.map((res) => (
                  <button
                    key={res}
                    type="button"
                    data-cctv-resolution={res}
                    aria-pressed={resolution === res}
                    onClick={() => setResolution(res)}
                    className={`ctwt-pressable min-h-[44px] cursor-pointer rounded-sm border font-mono text-xs font-bold uppercase transition-colors ${
                      resolution === res
                        ? 'border-[#18D2D9] bg-[#18D2D9]/20 text-[#18D2D9]'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {res}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-wider text-slate-300 uppercase">
                {copy.retentionLabel}
              </p>
              <div className="mt-2 grid grid-cols-4 gap-1.5">
                {RETENTION_OPTIONS.map((days) => (
                  <button
                    key={days}
                    type="button"
                    data-cctv-retention={days}
                    aria-pressed={retentionDays === days}
                    onClick={() => setRetentionDays(days)}
                    className={`ctwt-pressable min-h-[44px] cursor-pointer rounded-sm border font-mono text-xs font-bold transition-colors ${
                      retentionDays === days
                        ? 'border-[#18D2D9] bg-[#18D2D9]/20 text-[#18D2D9]'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {days}
                    {copy.daysSuffix}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-wider text-slate-300 uppercase">
                {copy.modeLabel}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  data-cctv-mode="continuous"
                  aria-pressed={recordingMode === 'continuous'}
                  onClick={() => setRecordingMode('continuous')}
                  className={`ctwt-pressable min-h-[44px] cursor-pointer rounded-sm border px-2 font-mono text-[11px] font-semibold transition-colors ${
                    recordingMode === 'continuous'
                      ? 'border-[#18D2D9] bg-[#18D2D9]/20 text-[#18D2D9]'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {copy.continuousLabel}
                </button>
                <button
                  type="button"
                  data-cctv-mode="motion"
                  aria-pressed={recordingMode === 'motion'}
                  onClick={() => setRecordingMode('motion')}
                  className={`ctwt-pressable min-h-[44px] cursor-pointer rounded-sm border px-2 font-mono text-[11px] font-semibold transition-colors ${
                    recordingMode === 'motion'
                      ? 'border-[#18D2D9] bg-[#18D2D9]/20 text-[#18D2D9]'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {copy.motionLabel}
                </button>
              </div>
            </div>
          </div>

          {/* Live Readout Cards */}
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-sm border border-[#18D2D9]/35 bg-[#0A2B6E]/35 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#18D2D9] uppercase">
                <HardDrive aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{copy.outStorage}</span>
              </div>
              <p data-cctv-output-tb="true" className="font-display mt-2 text-2xl font-extrabold text-white">
                {result.storageTb} TB
              </p>
            </div>

            <div className="rounded-sm border border-white/15 bg-white/5 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 uppercase">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
                <span>{copy.outNvr}</span>
              </div>
              <p data-cctv-output-nvr="true" className="font-display mt-2 text-lg font-bold text-white">
                {result.recommendedNvrChannels} {copy.nvrSuffix}
              </p>
            </div>

            <div className="rounded-sm border border-white/15 bg-white/5 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 uppercase">
                <Camera aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
                <span>{copy.outBitrate}</span>
              </div>
              <p className="font-display mt-2 text-xl font-bold text-white">
                {result.totalBitrateMbps} Mbps
              </p>
            </div>

            <div className="rounded-sm border border-white/15 bg-white/5 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 uppercase">
                <Zap aria-hidden="true" className="h-3.5 w-3.5 text-[#18D2D9]" />
                <span>{copy.outPoe}</span>
              </div>
              <p className="font-display mt-2 text-xl font-bold text-white">
                {result.poeBudgetWatts} W
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
