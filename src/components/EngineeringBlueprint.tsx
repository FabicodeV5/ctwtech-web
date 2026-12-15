import { useState, type ReactNode } from 'react';
import { SkeletonImage } from './Skeleton';
import { SolutionGlyph } from './SolutionGlyph';
import type { SolutionSlug } from '../data/solutionRoutes';
import { withBaseUrl } from '../utils/assetUrl';

const DEFAULT_CODE_BY_SLUG: Record<SolutionSlug, string> = {
  starlink: 'STD-GEN3',
  cctv: 'IPC-4K-AI',
  networking: 'SDWAN-NGFW',
  'air-conditioning': 'INV-SPLIT',
  'automatic-doors': 'SLIDE-HD2',
  'access-control': 'BIO-FACE-X',
  pbx: 'VOIP-EXEC',
  wifi: 'AP-WIFI7',
  'time-attendance': 'TA-FACE-PRO',
  radio: 'PTT-DMR68',
};

export function getDefaultVisualCodeForSlug(slug: SolutionSlug): string {
  return DEFAULT_CODE_BY_SLUG[slug];
}

export function getSolutionHeroImageSrc(slug: SolutionSlug): string {
  return withBaseUrl(`/media/heroes/${slug}.webp`);
}

function renderMotif(code: string): ReactNode {
  switch (code) {
    // --- STARLINK ---
    case 'STD-GEN3':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <path d="M90 84 Q 300 18 510 84" stroke="#FFFFFF" strokeOpacity="0.28" strokeDasharray="5 5" />
          <circle cx="300" cy="51" r="6" fill="#18D2D9" />
          <path d="M282 51 H254 M318 51 H346" strokeWidth="2" />
          <path d="M300 59 L250 176 M300 59 L350 176 M300 59 L300 172" strokeOpacity="0.45" strokeDasharray="3 4" />
          <polygon points="220,180 380,162 362,232 202,250" fill="#071A42" stroke="#18D2D9" strokeWidth="2" />
          <path d="M270 242 L255 278 H335 L318 237" stroke="#FFFFFF" strokeOpacity="0.65" />
        </g>
      );
    case 'MINI-DC':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="215" y="112" width="170" height="116" rx="8" fill="#071A42" strokeWidth="2" />
          <rect x="231" y="126" width="138" height="88" rx="4" stroke="#FFFFFF" strokeOpacity="0.25" />
          <path d="M260 92 A 52 52 0 0 1 340 92" strokeOpacity="0.8" />
          <path d="M240 74 A 82 82 0 0 1 360 74" strokeOpacity="0.45" />
          <path d="M300 228 V266 H356" stroke="#FFFFFF" strokeOpacity="0.6" />
          <circle cx="364" cy="266" r="5" fill="#18D2D9" />
        </g>
      );
    case 'PERF-GEN3':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <path d="M70 74 Q 300 12 530 74" stroke="#FFFFFF" strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="195" cy="52" r="5" fill="#18D2D9" />
          <circle cx="405" cy="52" r="5" fill="#18D2D9" />
          <path d="M195 58 L275 186 M405 58 L325 186" strokeOpacity="0.55" />
          <polygon points="185,190 415,190 395,244 205,244" fill="#071A42" strokeWidth="2.2" />
          <line x1="215" y1="217" x2="385" y2="217" stroke="#FFFFFF" strokeOpacity="0.3" />
          <rect x="275" y="244" width="50" height="22" fill="#0A2B6E" />
        </g>
      );
    case 'MAR-FLEET':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <path d="M75 252 Q 150 236 225 252 T 375 252 T 525 252" stroke="#18D2D9" strokeOpacity="0.7" />
          <polygon points="150,236 450,236 420,210 180,210" fill="#071A42" stroke="#FFFFFF" strokeOpacity="0.45" />
          <polygon points="215,194 285,180 278,208 208,208" fill="#0A2B6E" stroke="#18D2D9" />
          <polygon points="315,180 385,194 392,208 322,208" fill="#0A2B6E" stroke="#18D2D9" />
          <path d="M248 182 L190 66 M352 182 L410 66" strokeDasharray="4 4" strokeOpacity="0.6" />
          <circle cx="190" cy="62" r="5" fill="#18D2D9" />
          <circle cx="410" cy="62" r="5" fill="#18D2D9" />
        </g>
      );

    // --- CCTV ---
    case 'IPC-4K-AI':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <polygon points="248,148 525,74 525,246 248,172" fill="#18D2D9" fillOpacity="0.08" strokeOpacity="0.45" />
          <rect x="115" y="130" width="132" height="60" rx="10" fill="#071A42" strokeWidth="2" />
          <circle cx="222" cy="160" r="16" stroke="#FFFFFF" strokeOpacity="0.7" />
          <circle cx="222" cy="160" r="7" fill="#18D2D9" />
          <path d="M115 160 H84 V216 H132" stroke="#FFFFFF" strokeOpacity="0.55" />
          <rect x="372" y="114" width="66" height="92" strokeDasharray="6 4" strokeWidth="1.8" />
          <circle cx="405" cy="144" r="11" stroke="#FFFFFF" strokeOpacity="0.6" />
        </g>
      );
    case 'PTZ-32X-IR':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <path d="M260 66 H340 V96 H260 Z" fill="#071A42" />
          <path d="M238 96 H362 V146 C362 190 238 190 238 146 Z" fill="#071A42" strokeWidth="2" />
          <circle cx="300" cy="142" r="24" stroke="#FFFFFF" strokeOpacity="0.65" />
          <circle cx="300" cy="142" r="10" fill="#18D2D9" />
          <ellipse cx="300" cy="222" rx="145" ry="30" strokeDasharray="5 5" strokeOpacity="0.6" />
          <path d="M300 166 L470 256 M300 166 L130 256" strokeOpacity="0.35" />
        </g>
      );
    case 'ANPR-GATE':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <path d="M120 264 L220 108 H380 L480 264" stroke="#FFFFFF" strokeOpacity="0.28" />
          <line x1="300" y1="116" x2="300" y2="260" stroke="#FFFFFF" strokeOpacity="0.25" strokeDasharray="8 8" />
          <rect x="226" y="168" width="148" height="58" rx="8" fill="#071A42" strokeWidth="1.8" />
          <rect x="262" y="196" width="76" height="20" fill="#18D2D9" fillOpacity="0.2" stroke="#18D2D9" strokeWidth="2" />
          <line x1="272" y1="206" x2="328" y2="206" stroke="#FFFFFF" strokeWidth="2.2" />
          <circle cx="148" cy="92" r="12" fill="#071A42" strokeWidth="2" />
          <path d="M160 98 L262 196" strokeDasharray="4 4" />
        </g>
      );
    case 'NVR-RAID64':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="104" y="114" width="392" height="92" rx="6" fill="#071A42" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((slot) => (
            <rect
              key={slot}
              x={124 + slot * 44}
              y={132}
              width={34}
              height={56}
              rx={2}
              fill="#030D22"
              stroke="#18D2D9"
              strokeOpacity="0.7"
            />
          ))}
          <path d="M150 236 H450" stroke="#FFFFFF" strokeOpacity="0.4" />
          <circle cx="200" cy="236" r="5" fill="#18D2D9" />
          <circle cx="300" cy="236" r="5" fill="#18D2D9" />
          <circle cx="400" cy="236" r="5" fill="#18D2D9" />
        </g>
      );

    // --- NETWORKING ---
    case 'SDWAN-NGFW':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="225" y="122" width="150" height="76" rx="6" fill="#071A42" strokeWidth="2" />
          <polygon points="300,136 322,146 322,166 300,182 278,166 278,146" fill="#18D2D9" fillOpacity="0.18" />
          <path d="M96 96 H175 L225 144" strokeWidth="2" />
          <path d="M96 224 H175 L225 176" strokeDasharray="5 4" stroke="#FFFFFF" strokeOpacity="0.6" />
          <path d="M375 160 H504" strokeWidth="2" />
          <circle cx="96" cy="96" r="7" fill="#18D2D9" />
          <circle cx="96" cy="224" r="7" fill="#071A42" stroke="#FFFFFF" />
          <circle cx="504" cy="160" r="7" fill="#18D2D9" />
        </g>
      );
    case 'SW-L3-POE':
      return (
        <g stroke="#18D2D9" strokeWidth="1.5">
          <rect x="92" y="120" width="416" height="80" rx="5" fill="#071A42" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((col) => (
            <g key={col}>
              <rect x={112 + col * 24} y={138} width={16} height={16} fill="#030D22" />
              <rect x={112 + col * 24} y={164} width={16} height={16} fill="#030D22" />
            </g>
          ))}
          <rect x="416" y="138" width="32" height="42" stroke="#FFFFFF" strokeOpacity="0.75" />
          <rect x="456" y="138" width="32" height="42" stroke="#FFFFFF" strokeOpacity="0.75" />
        </g>
      );
    case 'FIB-CAT6A':
      return (
        <g stroke="#18D2D9" strokeWidth="1.8">
          <path d="M84 160 C 164 88, 236 232, 316 160 C 396 88, 444 232, 516 160" fill="none" />
          <path d="M84 182 C 164 110, 236 254, 316 182 C 396 110, 444 254, 516 182" stroke="#FFFFFF" strokeOpacity="0.35" />
          <rect x="268" y="134" width="64" height="52" rx="4" fill="#071A42" stroke="#18D2D9" />
          <circle cx="84" cy="160" r="6" fill="#18D2D9" />
          <circle cx="516" cy="160" r="6" fill="#18D2D9" />
        </g>
      );
    case 'RACK-UPS':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="216" y="54" width="168" height="214" rx="4" fill="#071A42" strokeWidth="2" />
          <rect x="234" y="74" width="132" height="28" fill="#030D22" />
          <rect x="234" y="112" width="132" height="28" fill="#030D22" />
          <rect x="234" y="150" width="132" height="42" fill="#030D22" />
          <rect x="234" y="204" width="132" height="46" fill="#0A2B6E" />
          <path d="M252 227 Q 276 205 300 227 T 348 227" stroke="#18D2D9" strokeWidth="2" />
        </g>
      );

    // --- AIR CONDITIONING ---
    case 'INV-SPLIT':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="150" y="76" width="300" height="66" rx="10" fill="#071A42" strokeWidth="2" />
          <line x1="172" y1="126" x2="428" y2="126" stroke="#FFFFFF" strokeOpacity="0.6" />
          <path d="M200 150 C 190 198, 150 222, 118 244" strokeOpacity="0.85" />
          <path d="M300 150 C 300 202, 300 226, 300 254" strokeOpacity="0.85" />
          <path d="M400 150 C 410 198, 450 222, 482 244" strokeOpacity="0.85" />
        </g>
      );
    case 'COM-360':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="220" y="80" width="160" height="160" rx="12" fill="#071A42" strokeWidth="2" />
          <rect x="254" y="114" width="92" height="92" rx="4" stroke="#FFFFFF" strokeOpacity="0.4" />
          <path d="M300 68 V36 M300 252 V284 M204 160 H144 M396 160 H456" strokeWidth="2.2" />
          <circle cx="300" cy="160" r="14" strokeOpacity="0.7" />
        </g>
      );
    case 'VRF-PRO':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="112" y="92" width="136" height="140" rx="6" fill="#071A42" strokeWidth="2" />
          <circle cx="180" cy="136" r="26" stroke="#FFFFFF" strokeOpacity="0.6" />
          <circle cx="180" cy="196" r="22" stroke="#FFFFFF" strokeOpacity="0.6" />
          <path d="M248 160 H352 V96 H472 M352 160 H472 M352 160 V224 H472" strokeWidth="1.8" />
          <rect x="472" y="82" width="40" height="28" rx="3" fill="#0A2B6E" />
          <rect x="472" y="146" width="40" height="28" rx="3" fill="#0A2B6E" />
          <rect x="472" y="210" width="40" height="28" rx="3" fill="#0A2B6E" />
        </g>
      );
    case 'CRAC-247':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="160" y="72" width="110" height="164" rx="4" fill="#071A42" strokeWidth="2" />
          <rect x="340" y="92" width="96" height="144" rx="4" fill="#030D22" stroke="#FFFFFF" strokeOpacity="0.5" />
          <line x1="100" y1="236" x2="500" y2="236" stroke="#FFFFFF" strokeOpacity="0.45" />
          <path d="M215 236 V264 H388 V236" stroke="#18D2D9" strokeWidth="2" />
          <path d="M388 92 V58 H215 V72" stroke="#FFFFFF" strokeOpacity="0.5" strokeDasharray="5 4" />
        </g>
      );

    // --- AUTOMATIC DOORS ---
    case 'SLIDE-HD2':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="120" y="66" width="360" height="22" fill="#0A2B6E" strokeWidth="2" />
          <rect x="136" y="88" width="154" height="172" fill="#071A42" fillOpacity="0.7" />
          <rect x="310" y="88" width="154" height="172" fill="#071A42" fillOpacity="0.7" />
          <path d="M254 174 H194 M194 174 L210 162 M194 174 L210 186" strokeWidth="2" />
          <path d="M346 174 H406 M406 174 L390 162 M406 174 L390 186" strokeWidth="2" />
          <path d="M276 54 A 30 18 0 0 1 324 54" stroke="#FFFFFF" />
        </g>
      );
    case 'TELE-4L':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="104" y="68" width="392" height="20" fill="#0A2B6E" />
          {[0, 1, 2, 3].map((leaf) => (
            <rect
              key={leaf}
              x={124 + leaf * 88}
              y={88}
              width={96}
              height="168"
              fill="#071A42"
              fillOpacity="0.55"
              stroke="#18D2D9"
            />
          ))}
        </g>
      );
    case 'SWING-PRO':
      return (
        <g stroke="#18D2D9" strokeWidth="1.8">
          <line x1="190" y1="74" x2="190" y2="250" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="190" y1="250" x2="366" y2="250" stroke="#18D2D9" strokeWidth="3" />
          <path d="M366 250 A 176 176 0 0 0 190 74" strokeDasharray="6 6" strokeOpacity="0.75" />
          <rect x="190" y="60" width="76" height="16" fill="#0A2B6E" />
        </g>
      );
    case 'GATE-AUTO':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="116" y="138" width="244" height="106" fill="#071A42" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5].map((bar) => (
            <line key={bar} x1={148 + bar * 34} y1={138} x2={148 + bar * 34} y2={244} strokeOpacity="0.55" />
          ))}
          <rect x="372" y="184" width="46" height="60" fill="#0A2B6E" />
          <line x1="418" y1="192" x2="516" y2="118" stroke="#FFFFFF" strokeWidth="3" />
        </g>
      );

    // --- ACCESS CONTROL ---
    case 'BIO-FACE-X':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="232" y="56" width="136" height="208" rx="14" fill="#071A42" strokeWidth="2" />
          <circle cx="300" cy="128" r="34" stroke="#18D2D9" strokeDasharray="4 3" />
          <circle cx="288" cy="120" r="3" fill="#FFFFFF" />
          <circle cx="312" cy="120" r="3" fill="#FFFFFF" />
          <path d="M288 140 Q 300 150 312 140" stroke="#FFFFFF" />
          <path d="M278 214 A 26 26 0 0 1 322 214" strokeOpacity="0.8" />
          <circle cx="300" cy="224" r="5" fill="#18D2D9" />
        </g>
      );
    case 'CTRL-4DR':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="176" y="68" width="248" height="184" rx="6" fill="#071A42" strokeWidth="2" />
          <rect x="246" y="114" width="108" height="92" fill="#030D22" />
          {[0, 1, 2, 3].map((bus) => (
            <g key={bus}>
              <line x1="354" y1={128 + bus * 20} x2="472" y2={128 + bus * 20} />
              <circle cx="476" cy={128 + bus * 20} r="4" fill="#18D2D9" />
            </g>
          ))}
        </g>
      );
    case 'LOCK-1200':
      return (
        <g stroke="#18D2D9" strokeWidth="1.8">
          <rect x="164" y="88" width="272" height="46" rx="4" fill="#0A2B6E" strokeWidth="2" />
          <rect x="188" y="148" width="224" height="36" rx="3" fill="#071A42" stroke="#FFFFFF" strokeOpacity="0.7" />
          <path d="M228 134 C 228 164, 268 164, 268 134" strokeDasharray="3 3" />
          <path d="M332 134 C 332 164, 372 164, 372 134" strokeDasharray="3 3" />
          <circle cx="412" cy="111" r="6" fill="#18D2D9" />
        </g>
      );
    case 'GATE-TURN':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          {[0, 1, 2].map((ped) => (
            <rect
              key={ped}
              x={140 + ped * 130}
              y={96}
              width={60}
              height={144}
              rx={10}
              fill="#071A42"
              strokeWidth="2"
            />
          ))}
          <polygon points="200,144 232,162 200,180" fill="#18D2D9" fillOpacity="0.35" />
          <polygon points="270,144 238,162 270,180" fill="#18D2D9" fillOpacity="0.35" />
          <polygon points="330,144 362,162 330,180" fill="#18D2D9" fillOpacity="0.35" />
          <polygon points="400,144 368,162 400,180" fill="#18D2D9" fillOpacity="0.35" />
        </g>
      );

    // --- PBX ---
    case 'VOIP-EXEC':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="184" y="84" width="232" height="156" rx="12" fill="#071A42" strokeWidth="2" />
          <rect x="198" y="76" width="44" height="172" rx="14" fill="#0A2B6E" />
          <rect x="256" y="102" width="138" height="74" rx="4" fill="#030D22" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}-${c}`} x={282 + c * 28} y={190 + r * 14} width={18} height={9} fill="#18D2D9" fillOpacity="0.45" />
            ))
          )}
        </g>
      );
    case 'PBX-CORE':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="114" y="126" width="372" height="68" rx="6" fill="#071A42" strokeWidth="2" />
          <path d="M150 160 H230 L246 142 L266 178 L284 160 H350" strokeWidth="2" />
          <rect x="382" y="146" width="36" height="28" fill="#030D22" />
          <rect x="428" y="146" width="36" height="28" fill="#030D22" />
        </g>
      );
    case 'DECT-CONF':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <circle cx="300" cy="164" r="34" fill="#071A42" strokeWidth="2" />
          <path d="M300 130 L286 84 H314 Z" fill="#0A2B6E" />
          <path d="M270 182 L224 214 L238 234 Z" fill="#0A2B6E" />
          <path d="M330 182 L376 214 L362 234 Z" fill="#0A2B6E" />
          <circle cx="300" cy="164" r="72" strokeDasharray="4 5" strokeOpacity="0.55" />
          <circle cx="300" cy="164" r="106" strokeDasharray="4 6" strokeOpacity="0.3" />
        </g>
      );

    // --- WIFI ---
    case 'AP-WIFI7':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <circle cx="300" cy="160" r="36" fill="#071A42" strokeWidth="2" />
          <circle cx="300" cy="160" r="14" stroke="#18D2D9" />
          <circle cx="300" cy="160" r="68" strokeOpacity="0.65" />
          <circle cx="300" cy="160" r="102" strokeDasharray="5 5" strokeOpacity="0.4" />
          <circle cx="300" cy="160" r="134" strokeDasharray="2 6" strokeOpacity="0.25" />
        </g>
      );
    case 'AP-OUT-67':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <line x1="210" y1="60" x2="210" y2="266" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="4" />
          <rect x="218" y="108" width="54" height="104" rx="8" fill="#071A42" strokeWidth="2" />
          <line x1="234" y1="74" x2="234" y2="108" strokeWidth="2.5" />
          <line x1="256" y1="74" x2="256" y2="108" strokeWidth="2.5" />
          <path d="M286 124 A 90 90 0 0 1 286 196" strokeOpacity="0.85" />
          <path d="M312 100 A 130 130 0 0 1 312 220" strokeOpacity="0.5" />
          <path d="M340 76 A 170 170 0 0 1 340 244" strokeOpacity="0.28" />
        </g>
      );
    case 'PTP-60G':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="96" y="156" width="76" height="108" fill="#071A42" />
          <rect x="428" y="132" width="76" height="132" fill="#071A42" />
          <circle cx="176" cy="136" r="16" fill="#0A2B6E" strokeWidth="2" />
          <circle cx="424" cy="112" r="16" fill="#0A2B6E" strokeWidth="2" />
          <ellipse cx="300" cy="124" rx="112" ry="16" transform="rotate(-5.5 300 124)" strokeDasharray="4 4" strokeOpacity="0.65" />
          <line x1="192" y1="134" x2="408" y2="114" strokeWidth="2.2" />
        </g>
      );

    // --- TIME & ATTENDANCE ---
    case 'TA-FACE-PRO':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="206" y="66" width="188" height="192" rx="12" fill="#071A42" strokeWidth="2" />
          <circle cx="286" cy="92" r="6" fill="#18D2D9" />
          <circle cx="314" cy="92" r="6" fill="#030D22" stroke="#FFFFFF" />
          <rect x="234" y="114" width="132" height="84" rx="6" fill="#030D22" />
          <path d="M278 156 L294 172 L326 140" strokeWidth="2.5" />
          <circle cx="300" cy="228" r="14" stroke="#FFFFFF" strokeOpacity="0.65" />
        </g>
      );
    case 'TA-RUGGED':
      return (
        <g stroke="#18D2D9" strokeWidth="1.8">
          <path d="M248 86 V68 H352 V86" stroke="#FFFFFF" />
          <rect x="166" y="86" width="268" height="168" rx="16" fill="#071A42" strokeWidth="2.4" />
          <rect x="196" y="114" width="132" height="112" rx="6" fill="#030D22" />
          <rect x="352" y="138" width="52" height="64" rx="8" fill="#0A2B6E" />
        </g>
      );
    case 'TA-SUITE':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="132" y="72" width="336" height="176" rx="8" fill="#071A42" strokeWidth="2" />
          <line x1="132" y1="106" x2="468" y2="106" stroke="#FFFFFF" strokeOpacity="0.3" />
          <rect x="164" y="128" width="136" height="14" rx="3" fill="#18D2D9" fillOpacity="0.6" />
          <rect x="210" y="158" width="184" height="14" rx="3" fill="#18D2D9" fillOpacity="0.4" />
          <rect x="164" y="188" width="248" height="14" rx="3" fill="#18D2D9" fillOpacity="0.75" />
        </g>
      );

    // --- RADIO ---
    case 'PTT-DMR68':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="262" y="42" width="14" height="62" rx="4" fill="#0A2B6E" />
          <rect x="244" y="104" width="112" height="172" rx="14" fill="#071A42" strokeWidth="2" />
          <rect x="264" y="126" width="72" height="44" rx="4" fill="#030D22" />
          <line x1="266" y1="194" x2="334" y2="194" stroke="#FFFFFF" strokeOpacity="0.5" />
          <line x1="266" y1="210" x2="334" y2="210" stroke="#FFFFFF" strokeOpacity="0.5" />
          <line x1="266" y1="226" x2="334" y2="226" stroke="#FFFFFF" strokeOpacity="0.5" />
          <path d="M300 58 A 48 48 0 0 1 344 92" strokeOpacity="0.75" />
          <path d="M300 38 A 74 74 0 0 1 368 88" strokeOpacity="0.4" />
        </g>
      );
    case 'MOB-50W':
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <rect x="144" y="124" width="256" height="84" rx="8" fill="#071A42" strokeWidth="2" />
          <rect x="168" y="146" width="116" height="40" rx="4" fill="#030D22" />
          <circle cx="348" cy="166" r="18" stroke="#FFFFFF" strokeOpacity="0.7" />
          <path d="M400 176 C 436 176, 430 224, 462 224" strokeDasharray="4 3" />
          <rect x="462" y="198" width="38" height="52" rx="8" fill="#0A2B6E" />
        </g>
      );
    case 'RPT-IP100':
    default:
      return (
        <g stroke="#18D2D9" strokeWidth="1.6">
          <polygon points="300,56 244,258 356,258" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" />
          <line x1="266" y1="176" x2="334" y2="176" stroke="#FFFFFF" strokeOpacity="0.4" />
          <line x1="280" y1="122" x2="320" y2="122" stroke="#FFFFFF" strokeOpacity="0.4" />
          <circle cx="300" cy="56" r="6" fill="#18D2D9" />
          <path d="M236 92 A 76 76 0 0 1 236 24" transform="translate(0 32)" strokeOpacity="0.6" />
          <path d="M364 24 A 76 76 0 0 1 364 92" transform="translate(0 32)" strokeOpacity="0.6" />
          <path d="M196 116 A 120 120 0 0 1 196 8" transform="translate(0 32)" strokeOpacity="0.35" />
          <path d="M404 8 A 120 120 0 0 1 404 116" transform="translate(0 32)" strokeOpacity="0.35" />
        </g>
      );
  }
}

export interface EngineeringBlueprintProps {
  slug: SolutionSlug;
  visualCode?: string;
  className?: string;
}

export function EngineeringBlueprint({
  slug,
  visualCode,
  className,
}: EngineeringBlueprintProps) {
  const resolvedCode = visualCode ?? getDefaultVisualCodeForSlug(slug);

  return (
    <svg
      aria-hidden="true"
      data-engineering-blueprint={resolvedCode}
      data-blueprint-slug={slug}
      viewBox="0 0 600 320"
      fill="none"
      className={className ?? 'pointer-events-none h-full w-full'}
    >
      {/* Architectural Blueprint Registration Frame */}
      <path d="M24 44 V24 H44 M556 24 H576 V44 M24 276 V296 H44 M556 296 H576 V276" stroke="#18D2D9" strokeOpacity="0.35" strokeWidth="1.2" />
      <line x1="60" y1="160" x2="540" y2="160" stroke="#FFFFFF" strokeOpacity="0.07" />
      <line x1="300" y1="36" x2="300" y2="284" stroke="#FFFFFF" strokeOpacity="0.07" />
      <g data-blueprint-motif={resolvedCode}>{renderMotif(resolvedCode)}</g>
    </svg>
  );
}

export interface EngineeringVisualBannerProps {
  slug: SolutionSlug;
  visualCode?: string;
  imageSrc?: string;
  imageAlt: string;
  topLeftBadge?: string;
  dataPrimaryCardVisual?: string;
  dataPromoVisual?: string;
  borderClassName?: string;
}

export function EngineeringVisualBanner({
  slug,
  visualCode,
  imageSrc,
  imageAlt,
  topLeftBadge,
  dataPrimaryCardVisual,
  dataPromoVisual,
  borderClassName = 'border-b border-slate-200',
}: EngineeringVisualBannerProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedCode = visualCode ?? getDefaultVisualCodeForSlug(slug);
  const showPhoto = Boolean(imageSrc) && !imgFailed;

  return (
    <div
      data-primary-card-visual={dataPrimaryCardVisual}
      data-promo-visual={dataPromoVisual}
      data-no-cursor-aura="true"
      className={`ctwt-hero-backdrop relative aspect-video w-full overflow-hidden bg-[#030D22] ${borderClassName}`}
    >
      {showPhoto ? (
        <>
          <SkeletonImage
            src={imageSrc!}
            alt={imageAlt}
            loading="lazy"
            skeletonVariant="dark"
            wrapperClassName="h-full w-full"
            onImageError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030D22] via-[#030D22]/25 to-transparent"
          />
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="ctwt-dotted-grid pointer-events-none absolute inset-0 opacity-30"
          />
          <EngineeringBlueprint
            slug={slug}
            visualCode={resolvedCode}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </>
      )}

      <div className="absolute top-3.5 right-4 left-4 flex items-center justify-between gap-2">
        {topLeftBadge ? (
          <span className="rounded-sm border border-white/20 bg-[#030D22]/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-xs">
            {topLeftBadge}
          </span>
        ) : (
          <span />
        )}
        <span className="rounded-sm border border-[#18D2D9]/40 bg-[#030D22]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#18D2D9] backdrop-blur-xs">
          {resolvedCode}
        </span>
      </div>

      <div className="absolute bottom-3.5 left-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#18D2D9]/40 bg-[#030D22]/85 text-[#18D2D9] backdrop-blur-xs">
        <SolutionGlyph slug={slug} className="h-4 w-4" />
      </div>
    </div>
  );
}
