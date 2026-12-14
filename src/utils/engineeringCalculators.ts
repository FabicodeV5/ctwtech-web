export type CctvCameraCount = 4 | 8 | 16 | 32 | 64;
export type CctvResolution = '1080p' | '4mp' | '4k';
export type CctvRetentionDays = 14 | 30 | 60 | 90;
export type CctvRecordingMode = 'continuous' | 'motion';

export interface CctvSizingInput {
  cameras: CctvCameraCount;
  resolution: CctvResolution;
  retentionDays: CctvRetentionDays;
  recordingMode: CctvRecordingMode;
}

export interface CctvSizingResult {
  totalBitrateMbps: number;
  storageTb: number;
  recommendedNvrChannels: CctvCameraCount;
  poeBudgetWatts: number;
}

const BITRATE_H265_MBPS: Record<CctvResolution, number> = {
  '1080p': 2.0,
  '4mp': 3.5,
  '4k': 6.0,
};

export function calculateCctvSizing(input: CctvSizingInput): CctvSizingResult {
  const dutyCycle = input.recordingMode === 'continuous' ? 1.0 : 0.55;
  const totalBitrateMbps = Number(
    (input.cameras * BITRATE_H265_MBPS[input.resolution] * dutyCycle).toFixed(1)
  );
  // 1 Mbps for 24h = 86400 / 8 / 1024 = 10.546875 GB; add 15% overhead for RAID/metadata
  const rawTb = ((totalBitrateMbps * 10.546875 * input.retentionDays) / 1024) * 1.15;
  const storageTb = Math.max(1, Number(rawTb.toFixed(1)));
  const poeBudgetWatts = Math.ceil((input.cameras * 10.5) / 10) * 10;

  return {
    totalBitrateMbps,
    storageTb,
    recommendedNvrChannels: input.cameras,
    poeBudgetWatts,
  };
}

export type WirelessMode = 'wifi' | 'radio';
export type WirelessAreaSqm = 300 | 1000 | 2500 | 6000;
export type WirelessEnvironment = 'open' | 'office' | 'concrete' | 'outdoor';

export interface WirelessCoverageInput {
  mode: WirelessMode;
  areaSqm: WirelessAreaSqm;
  environment: WirelessEnvironment;
}

export interface WifiCoverageResult {
  recommendedAps: number;
  poeSwitchPorts: 8 | 16 | 24 | 48;
  concurrentClients: number;
  recommendedStandard: 'Wi-Fi 6 / 6E Indoor' | 'Wi-Fi 6 High-Density' | 'IP67 Outdoor Mesh';
}

export interface RadioCoverageResult {
  recommendedBand: 'UHF (400–470 MHz)' | 'VHF (136–174 MHz)';
  repeaterArchitecture: 'simplex' | 'single-repeater' | 'ip-linked';
  effectiveRangeKm: string;
  recommendedTalkgroups: 2 | 4 | 8;
}

const WIFI_SQM_PER_AP: Record<WirelessEnvironment, number> = {
  open: 260,
  office: 150,
  concrete: 95,
  outdoor: 450,
};

export function calculateWifiCoverage(
  areaSqm: WirelessAreaSqm,
  environment: WirelessEnvironment
): WifiCoverageResult {
  const rawAps = Math.ceil(areaSqm / WIFI_SQM_PER_AP[environment]);
  const recommendedAps = Math.max(1, rawAps);
  const neededPorts = recommendedAps + 2;
  const poeSwitchPorts: 8 | 16 | 24 | 48 =
    neededPorts <= 8 ? 8 : neededPorts <= 16 ? 16 : neededPorts <= 24 ? 24 : 48;

  const recommendedStandard =
    environment === 'outdoor'
      ? 'IP67 Outdoor Mesh'
      : environment === 'concrete' || areaSqm >= 2500
        ? 'Wi-Fi 6 High-Density'
        : 'Wi-Fi 6 / 6E Indoor';

  return {
    recommendedAps,
    poeSwitchPorts,
    concurrentClients: recommendedAps * 80,
    recommendedStandard,
  };
}

export function calculateRadioCoverage(
  areaSqm: WirelessAreaSqm,
  environment: WirelessEnvironment
): RadioCoverageResult {
  const isOutdoor = environment === 'outdoor' || environment === 'open';
  const recommendedBand = isOutdoor ? 'VHF (136–174 MHz)' : 'UHF (400–470 MHz)';

  if (areaSqm >= 6000) {
    return {
      recommendedBand,
      repeaterArchitecture: 'ip-linked',
      effectiveRangeKm: isOutdoor ? '15–25+ km' : '8–15 km',
      recommendedTalkgroups: 8,
    };
  }

  if (areaSqm >= 2500 || environment === 'concrete') {
    return {
      recommendedBand,
      repeaterArchitecture: 'single-repeater',
      effectiveRangeKm: isOutdoor ? '8–14 km' : '4–8 km',
      recommendedTalkgroups: 4,
    };
  }

  return {
    recommendedBand,
    repeaterArchitecture: 'simplex',
    effectiveRangeKm: isOutdoor ? '3–5 km' : '1.5–3 km',
    recommendedTalkgroups: 2,
  };
}
