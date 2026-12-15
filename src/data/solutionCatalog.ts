import { withBaseUrl } from '../utils/assetUrl';
import type { Locale } from '../i18n/translations';
import { localizeSolutionDetail } from './solutionLocalizer';

export const ALL_SOLUTION_SLUGS = [
  'starlink',
  'cctv',
  'networking',
  'air-conditioning',
  'automatic-doors',
  'access-control',
  'pbx',
  'wifi',
  'time-attendance',
  'radio',
] as const;

export type SolutionSlug = (typeof ALL_SOLUTION_SLUGS)[number];

export interface SolutionSpecRow {
  label: string;
  value: string;
}

export interface SolutionHardwareTier {
  id: string;
  name: string;
  tagline: string;
  idealFor: string;
  imageSrc?: string;
  visualCode: string;
  highlights: [string, string, string];
  specs: SolutionSpecRow[];
}

export interface SolutionComparisonRow {
  feature: string;
  values: [string, string, string, string];
}

export interface SolutionDeploymentSector {
  sector: string;
  description: string;
  deliverables: [string, string, string];
}

export interface SolutionDetailEntry {
  slug: SolutionSlug;
  navLabel: string;
  title: string;
  lead: string;
  architectureSummary: string;
  keyMetrics: Array<{ value: string; label: string }>;
  tiersHeading: string;
  tiersSubheading: string;
  tiers: SolutionHardwareTier[];
  comparisonHeaders: [string, string, string, string];
  comparisonRows: SolutionComparisonRow[];
  deployments: SolutionDeploymentSector[];
  workflowSteps: Array<{ title: string; detail: string }>;
}

const EN_CATALOG: Record<SolutionSlug, SolutionDetailEntry> = {
  starlink: {
    slug: 'starlink',
    navLabel: 'Starlink Satellite',
    title: 'Starlink Low-Earth Orbit Connectivity Suites',
    lead: 'High-throughput, low-latency LEO satellite broadband engineered, mounted, and integrated into enterprise SD-WAN, remote mining camps, maritime vessels, and residential estates across Guyana.',
    architectureSummary:
      'CT Williams Technologies Inc. delivers turnkey Starlink engineering: structural wind-rated roof and mast mounts, lightning surge protection, automatic dual-WAN firewall failover, and enterprise Wi-Fi distribution.',
    keyMetrics: [
      { value: 'Up to 475 Mbps', label: 'Peak Downlink Throughput' },
      { value: '25 – 45 ms', label: 'Low-Earth Orbit Latency' },
      { value: 'IP69K / IP67', label: ' Harsh-Weather Sealing' },
      { value: '140° FOV', label: 'Wide Horizon Satellite Lock' },
    ],
    tiersHeading: 'Starlink Hardware Sets & Technical Specifications',
    tiersSubheading:
      'Select the exact phased-array terminal matched to your stationary facility, mobile field crew, industrial plant, or offshore vessel.',
    tiers: [
      {
        id: 'starlink-standard-gen3',
        name: 'Starlink Standard Kit (Gen 3)',
        tagline: 'Fixed residential, executive office & branch WAN failover',
        idealFor: 'Homes, corporate branches & retail backup links',
        imageSrc: withBaseUrl('/media/starlink/standard-gen3.webp'),
        visualCode: 'STD-GEN3',
        highlights: ['Tri-Band Wi-Fi 6 Router', 'Dual Latching Gigabit LAN', 'IP67 Type 4 Weatherproof'],
        specs: [
          { label: 'Antenna Type', value: 'Electronic Phased Array (Software-Assisted Manual Orienting)' },
          { label: 'Download / Upload', value: 'Up to 310+ Mbps Down / 20 – 44 Mbps Up' },
          { label: 'Field of View', value: '110° Phased Array Cone' },
          { label: 'Dimensions & Weight', value: '594 × 383 × 39.7 mm (23.4 × 15.07 in) · 2.9 kg (6.4 lbs)' },
          { label: 'Environmental Rating', value: 'IP67 Type 4 (Dust & 1m Water Submersion)' },
          { label: 'Power Consumption', value: '75 – 100 W Average (100–240V AC)' },
          { label: 'Included Router', value: 'Gen 3 Wi-Fi 6 (802.11ax) 4×4 MU-MIMO · Up to 235 Devices · 2× Gigabit LAN' },
          { label: 'Operating Temp', value: '-30°C to 50°C (-22°F to 122°F)' },
        ],
      },
      {
        id: 'starlink-mini',
        name: 'Starlink Mini Kit',
        tagline: 'Ultra-portable DC-powered field & emergency rapid-response kit',
        idealFor: 'Field engineers, interior expeditions & emergency go-bags',
        imageSrc: withBaseUrl('/media/starlink/mini.webp'),
        visualCode: 'MINI-DC',
        highlights: ['1.1 kg Backpack Form Factor', '25–40 W Direct DC Input', 'Integrated Wi-Fi Router'],
        specs: [
          { label: 'Antenna Type', value: 'Compact Electronic Phased Array with Integrated Wi-Fi 5' },
          { label: 'Download / Upload', value: 'Up to 100 – 200+ Mbps Down / 20+ Mbps Up' },
          { label: 'Field of View', value: '110° Phased Array Cone' },
          { label: 'Dimensions & Weight', value: '298.5 × 259 × 38.5 mm (11.75 × 10.2 in) · 1.1 kg (2.43 lbs)' },
          { label: 'Environmental Rating', value: 'IP67 Type 4 with DC Power Plug Installed' },
          { label: 'Power Consumption', value: '25 – 40 W Average (12–48V DC / USB-C PD 100W Ready)' },
          { label: 'Networking Ports', value: 'Integrated Wi-Fi + 1× Latching Ethernet LAN Port (Up to 128 Devices)' },
          { label: 'In-Motion Rating', value: 'Portable & Light Mobility Rated up to 160 km/h (100 mph)' },
        ],
      },
      {
        id: 'starlink-performance-gen3',
        name: 'Starlink Performance Kit (Gen 3)',
        tagline: 'Industrial gigabit-ready terminal with AC/DC rack power supply',
        idealFor: 'Mining operations, oil & gas camps, telco towers & heavy enterprise',
        imageSrc: withBaseUrl('/media/starlink/performance-gen3.webp'),
        visualCode: 'PERF-GEN3',
        highlights: ['400–475 Mbps Gigabit-Ready', 'IP69K Pressure-Washable', 'AC + 12–56V DC Battery Backup'],
        specs: [
          { label: 'Antenna Type', value: 'Wide-Angle Industrial Electronic Phased Array (10-Year Mission Design)' },
          { label: 'Download / Upload', value: 'Up to 475 Mbps Down / 75 Mbps Up (Gigabit-Upgrade Ready)' },
          { label: 'Field of View', value: '140° Ultra-Wide Horizon Tracking' },
          { label: 'Dimensions & Weight', value: '609 × 396 × 40 mm (24.0 × 15.6 in) · 5.2 kg (11.5 lbs)' },
          { label: 'Environmental Rating', value: 'IP69K (Cables Installed) / IP68 (Unplugged)' },
          { label: 'Wind & Temp Survival', value: 'Survivable 280+ km/h (174+ mph) · -40°C to 60°C (-40°F to 140°F)' },
          { label: 'Advanced Power Supply', value: 'Rack-Mountable IP68 Unit · 100–240V AC + 12V–56V DC Battery Input (75–100 W)' },
          { label: 'Enterprise Interface', value: 'Field-Terminable Shielded RJ45 + Smart PoE Diagnostics + 3rd-Party Firewall Ready' },
        ],
      },
      {
        id: 'starlink-flat-maritime',
        name: 'Starlink Flat High Performance In-Motion',
        tagline: 'Permanent wedge-mounted maritime, offshore & commercial fleet array',
        idealFor: 'Offshore supply vessels, river barges, mobile command trucks & aviation ground fleets',
        imageSrc: withBaseUrl('/media/starlink/flat-maritime.webp'),
        visualCode: 'MAR-FLEET',
        highlights: ['140° Pitch/Roll Lock', 'Multi-Constellation GNSS', 'Corrosion-Resistant Wedge Mount'],
        specs: [
          { label: 'Antenna Type', value: 'Aerodynamic Flat In-Motion Phased Array with Wedge Mount' },
          { label: 'In-Motion Velocity', value: 'Certified Continuous In-Motion Lock in Heavy Swells & Highway Transit' },
          { label: 'Field of View', value: '140° Wide Cone (35% More Sky Visibility on Pitching Decks)' },
          { label: 'Dimensions & Weight', value: '575 × 511 × 41 mm (22.6 × 20.1 in) · 5.9 kg (13.0 lbs)' },
          { label: 'GNSS Engine', value: 'High-Precision Multi-Constellation GPS for Zero-Drop Orbital Handover' },
          { label: 'Environmental Rating', value: 'Marine Salt-Fog & 280+ km/h Structural Wind Shear Resistant' },
          { label: 'Power Draw', value: '110 – 150 W Continuous Heavy-Duty Operation' },
          { label: 'Router Integration', value: 'Direct PoE Handoff to Maritime SD-WAN, Peplink, Fortinet or UniFi Gateways' },
        ],
      },
    ],
    comparisonHeaders: ['Standard Gen 3', 'Mini', 'Performance Gen 3', 'Maritime In-Motion'],
    comparisonRows: [
      { feature: 'Peak Download', values: ['310+ Mbps', '200+ Mbps', '475 Mbps (Gigabit-Ready)', '350+ Mbps In-Motion'] },
      { feature: 'Field of View', values: ['110°', '110°', '140° Ultra-Wide', '140° Marine Cone'] },
      { feature: 'Ingress Protection', values: ['IP67 Type 4', 'IP67 Type 4', 'IP69K / IP68', 'Marine Salt-Fog Sealed'] },
      { feature: 'Average Power', values: ['75 – 100 W AC', '25 – 40 W DC', '75 – 100 W AC/DC', '110 – 150 W AC'] },
      { feature: '3rd-Party Firewall Bypass', values: ['Native RJ45', 'Native RJ45', 'Rack PoE + Smart LAN', 'Direct PoE WAN'] },
    ],
    deployments: [
      {
        sector: 'Interior Mining, Forestry & Oil/Gas Camps',
        description: 'Primary broadband and VoIP backhaul where fiber and cellular towers do not reach, paired with solar/DC battery banks and campus Wi-Fi.',
        deliverables: ['Custom Guyed Tower & Roof Mounts', '48V DC Battery & Surge Protection', 'Long-Range Point-to-Point Distribution'],
      },
      {
        sector: 'Enterprise Dual-WAN Automatic Failover',
        description: 'Zero-downtime business continuity for banks, retail headquarters, and clinics in Georgetown—instant sub-second failover if terrestrial fiber drops.',
        deliverables: ['SD-WAN Multi-ISP Load Balancing', 'Static Public IP & VPN Tunneling', '24/7 Link Health Telemetry'],
      },
      {
        sector: 'Maritime Vessels & Mobile Command Fleets',
        description: 'Uninterrupted bridge telemetry, crew welfare Wi-Fi, and real-time CCTV streaming across coastal and riverine vessels.',
        deliverables: ['Stainless Marine Grade Mounting', 'Below-Deck Rack Power Conditioning', 'Segmented Crew & Bridge VLANs'],
      },
    ],
    workflowSteps: [
      { title: 'Sky-View & Obstruction RF Audit', detail: '3D horizon scan and structural mount engineering to guarantee 0% beam obstruction.' },
      { title: 'Weatherproof Grounded Installation', detail: 'Shielded outdoor cabling, drip-loop sealing, and ESD surge arrestors built for tropical storms.' },
      { title: 'Enterprise Firewall & WiFi Handoff', detail: 'Bypass-mode integration into your corporate router, VLANs, PBX voice QoS, and monitoring dashboard.' },
    ],
  },

  cctv: {
    slug: 'cctv',
    navLabel: 'IP CCTV Surveillance',
    title: 'IP CCTV & AI Visual Intelligence',
    lead: 'Ultra-HD 4K optical surveillance, color night-vision perimeter analytics, and encrypted network video recorders engineered for continuous asset visibility.',
    architectureSummary:
      'From residential estates to multi-warehouse logistics hubs, CTWT designs PoE camera grids with zero blind spots, redundant RAID storage, and instant mobile/SOC live viewing.',
    keyMetrics: [
      { value: '4K Ultra-HD', label: '8MP Optical Sensor Clarity' },
      { value: '24/7 ColorVu', label: 'Full-Color Low-Light Night Optics' },
      { value: 'H.265+ RAID', label: 'Encrypted High-Retention NVR' },
      { value: 'AI Analytics', label: 'Human, Vehicle & Line-Crossing' },
    ],
    tiersHeading: 'Surveillance Hardware Suites & Specifications',
    tiersSubheading: 'Commercial-grade IP optics and recording backbones engineered for tropical humidity, night clarity, and forensic accuracy.',
    tiers: [
      {
        id: 'cctv-turret-4k',
        name: '4K AI Color-Night Dome & Bullet Series',
        tagline: 'Perimeter & indoor fixed ultra-high-definition smart optics',
        idealFor: 'Storefronts, office perimeters, warehouses & residential compounds',
        imageSrc: withBaseUrl('/media/heroes/cctv.webp'),
        visualCode: 'IPC-4K-AI',
        highlights: ['8MP 1/1.8" CMOS Sensor', 'F1.0 Aperture Color Night', 'IP67 + IK10 Vandal Housing'],
        specs: [
          { label: 'Max Resolution', value: '3840 × 2160 (8 Megapixels) @ 30 fps' },
          { label: 'Night Performance', value: 'Full-Color Warm/IR Hybrid Illumination up to 60 m' },
          { label: 'Dynamic Range', value: '130 dB True WDR against Direct Glare' },
          { label: 'AI Edge Engine', value: 'Human/Vehicle Classification, Intrusion & Loitering Detection' },
          { label: 'Protection Rating', value: 'IP67 Weatherproof & IK10 Vandal-Resistant Metal Chassis' },
          { label: 'Power & Network', value: 'IEEE 802.3af PoE (Max 10.5 W) · ONVIF Profile S/G/T' },
        ],
      },
      {
        id: 'cctv-ptz',
        name: '32× Optical Zoom Auto-Tracking PTZ',
        tagline: 'Long-range motorized pan-tilt-zoom perimeter guardian',
        idealFor: 'Ports, industrial yards, parking lots & mining perimeters',
        imageSrc: withBaseUrl('/media/tiers/ptz-32x-ir.webp'),
        visualCode: 'PTZ-32X-IR',
        highlights: ['32× Optical + 16× Digital Zoom', '200 m Laser/IR Night Reach', 'AI Autonomous Target Lock'],
        specs: [
          { label: 'Optical Zoom Lens', value: '4.8 mm – 153 mm Motorized 32× Optical Autofocus' },
          { label: 'Pan / Tilt Range', value: '360° Endless Pan · -15° to 90° Auto-Flip Tilt' },
          { label: 'IR Night Distance', value: 'Up to 200 m Smart Laser IR Illumination' },
          { label: 'Auto-Tracking', value: 'Deep-Learning Lock on Perimeter Rule Triggers' },
          { label: 'Weatherproofing', value: 'IP66 + TVS 6000V Lightning & Surge Protection' },
          { label: 'Power Supply', value: 'Hi-PoE (802.3bt) or 24V AC Weather-Sealed Supply' },
        ],
      },
      {
        id: 'cctv-anpr',
        name: 'ANPR License Plate & Gate Entry Camera',
        tagline: 'Dedicated shutter-tuned vehicle capture & barrier trigger',
        idealFor: 'Gated communities, weighbridges, logistics depots & corporate parking',
        imageSrc: withBaseUrl('/media/tiers/anpr-gate.webp'),
        visualCode: 'ANPR-GATE',
        highlights: ['Embedded Plate OCR', 'Direct Barrier Relay Output', 'Anti-Headlight Bloom WDR'],
        specs: [
          { label: 'Capture Speed', value: 'Accurate Plate Recognition up to 120 km/h' },
          { label: 'Relay Integration', value: 'Built-in Wiegand & Dry-Contact Trigger for Automatic Gates' },
          { label: 'List Management', value: 'On-Edge Allowlist / Blocklist Database (10,000+ Plates)' },
          { label: 'Illumination', value: 'Dedicated Strobe/IR Synchronized Plate Illuminator' },
          { label: 'Storage', value: 'Dual MicroSD Edge Buffer + NVR Metadata Sync' },
          { label: 'Enclosure', value: 'IP67 Sunshield Cast-Aluminum Housing' },
        ],
      },
      {
        id: 'cctv-nvr',
        name: 'Enterprise RAID NVR & VMS Command Core',
        tagline: 'High-throughput multi-bay recording server & centralized viewing',
        idealFor: '32 to 128-channel multi-branch command centers',
        imageSrc: withBaseUrl('/media/tiers/nvr-raid64.webp'),
        visualCode: 'NVR-RAID64',
        highlights: ['Up to 64/128 IP Channels', 'Hot-Swap RAID 5/6 Array', 'Encrypted Mobile & Desktop VMS'],
        specs: [
          { label: 'Incoming Bandwidth', value: 'Up to 512 Mbps Incoming / 512 Mbps Outgoing' },
          { label: 'Storage Capacity', value: '8× SATA Enterprise Surveillance Bays (Up to 128 TB Raw)' },
          { label: 'Redundancy', value: 'Hardware RAID 0/1/5/6/10 + Dual Gigabit NIC Failover' },
          { label: 'Display Outputs', value: 'Dual Independent 4K HDMI Video-Wall Outputs' },
          { label: 'Smart Search', value: 'Instant Forensic Search by Face, Vehicle Color, or Intrusion Zone' },
          { label: 'Cybersecurity', value: 'TLS Stream Encryption, Role-Based Audits & Dedicated Camera VLAN' },
        ],
      },
    ],
    comparisonHeaders: ['4K AI Fixed', '32× Auto-PTZ', 'ANPR Vehicle', 'Enterprise NVR'],
    comparisonRows: [
      { feature: 'Primary Role', values: ['24/7 Area Coverage', 'Active Long-Range Patrol', 'License Plate & Gate Automation', 'Central Recording & Video Wall'] },
      { feature: 'Night Reach', values: ['60 m Color/IR', '200 m Laser IR', 'Dedicated Anti-Glare IR', 'N/A (Rack Core)'] },
      { feature: 'Edge Intelligence', values: ['Human/Vehicle Filter', 'Autonomous Target Tracking', 'Embedded OCR Allowlist', 'Multi-Site AI Forensic Search'] },
      { feature: 'Durability', values: ['IP67 / IK10', 'IP66 + 6kV Surge', 'IP67 Sunshield', '19" Rack 2U Chassis'] },
    ],
    deployments: [
      {
        sector: 'Retail, Supermarkets & Commercial Plazas',
        description: 'POS cash-register overhead clarity, aisle shrinkage prevention, and multi-store executive mobile viewing.',
        deliverables: ['4K Wide-Angle Interior Grid', '30–90 Day Retention Sizing', 'Encrypted iOS/Android App Access'],
      },
      {
        sector: 'Warehouses, Wharves & Industrial Yards',
        description: 'Long-range PTZ vessel/truck bays, loading dock verification, and night perimeter virtual tripwires.',
        deliverables: ['Fiber-Linked Outdoor Poles', 'UPS Battery Recording Backup', 'Audible Strobe Intrusion Deterrence'],
      },
      {
        sector: 'Executive Residences & Diplomatic Compounds',
        description: 'Discreet architectural turret cameras with instant smartphone push alerts when humans cross perimeter zones.',
        deliverables: ['Zero False-Alarm AI Filtering', 'Gate Intercom Visual Sync', 'Clean Concealed Conduit Routing'],
      },
    ],
    workflowSteps: [
      { title: 'Optical Sightline & Blind-Spot Mapping', detail: 'Focal-length modeling across every entry point, cash point, and perimeter fence.' },
      { title: 'Structured PoE & Fiber Backbone', detail: 'Dedicated surveillance VLAN cabling with UPS battery backup for continuous recording during power cuts.' },
      { title: 'AI Calibration & Operator Handover', detail: 'Virtual fence tuning, retention verification, and encrypted multi-user app provisioning.' },
    ],
  },

  networking: {
    slug: 'networking',
    navLabel: 'Enterprise Networking',
    title: 'Enterprise Networking, Structured Cabling & Fiber',
    lead: 'High-availability switching backbones, single-mode/multi-mode fiber optics, certified Cat6A structured cabling, and next-gen SD-WAN security.',
    architectureSummary:
      'CTWT builds clean, labeled, standards-compliant server racks and campus networks that eliminate packet loss, untangle legacy closets, and scale effortlessly to 10G/25G workloads.',
    keyMetrics: [
      { value: '10G / 25G', label: 'SFP+ Fiber Aggregation' },
      { value: 'Cat6A / OS2', label: 'Certified Structured Cabling' },
      { value: '99.99%', label: 'Redundant Core Availability' },
      { value: 'Zero-Trust', label: 'VLAN & Firewall Segmentation' },
    ],
    tiersHeading: 'Network Infrastructure Modules & Specifications',
    tiersSubheading: 'Carrier-grade physical layer cabling paired with managed switching and multi-WAN security appliances.',
    tiers: [
      {
        id: 'net-firewall',
        name: 'Multi-WAN SD-WAN Security Gateway',
        tagline: 'Next-gen firewall, ISP load-balancer & encrypted VPN hub',
        idealFor: 'Headquarters, multi-branch enterprises & Starlink+Fiber dual-WAN sites',
        imageSrc: withBaseUrl('/media/tiers/sdwan-ngfw.webp'),
        visualCode: 'SDWAN-NGFW',
        highlights: ['Dual/Triple ISP Failover', '10G SFP+ WAN/LAN', 'IPS & WireGuard/IPsec VPN'],
        specs: [
          { label: 'Routing Throughput', value: 'Up to 10 Gbps Stateful / 3.5+ Gbps IDS/IPS' },
          { label: 'WAN Interfaces', value: '2.5G RJ45 + 10G SFP+ Multi-WAN Auto-Failover' },
          { label: 'VPN Architecture', value: 'Site-to-Site IPsec, WireGuard & Zero-Config Remote Client VPN' },
          { label: 'Traffic Shaping', value: 'Application-Aware QoS Prioritizing VoIP, ERP & Video Calls' },
        ],
      },
      {
        id: 'net-poe-switch',
        name: 'Managed Layer-3 PoE++ Core & Access Switches',
        tagline: 'Non-blocking power and 10G fiber uplinks for cameras, APs & phones',
        idealFor: 'Corporate floors, hotels, hospitals & industrial campuses',
        imageSrc: withBaseUrl('/media/tiers/sw-l3-poe.webp'),
        visualCode: 'SW-L3-POE',
        highlights: ['24 / 48 Gigabit & 2.5G Ports', 'Up to 720 W PoE++ Budget', '4× 10G SFP+ Fiber Uplinks'],
        specs: [
          { label: 'Switching Capacity', value: 'Up to 216 Gbps Non-Blocking Fabric' },
          { label: 'PoE Standards', value: 'IEEE 802.3af/at/bt (PoE / PoE+ / 60W PoE++)' },
          { label: 'Layer-3 Features', value: 'Inter-VLAN Routing, DHCP Server, LACP Link Aggregation & ACLs' },
          { label: 'Reliability', value: 'Rackmount 1U with Smart Thermal Cooling & Surge Protection' },
        ],
      },
      {
        id: 'net-cabling',
        name: 'Certified Cat6A & Optical Fiber Plant',
        tagline: 'Fluke-verified copper drops and fusion-spliced indoor/outdoor fiber',
        idealFor: 'New office builds, multi-building links & warehouse backbones',
        imageSrc: withBaseUrl('/media/tiers/fib-cat6a.webp'),
        visualCode: 'FIB-CAT6A',
        highlights: ['10GBASE-T Shielded Cat6A', 'OS2 / OM4 Fusion Splicing', 'Labeled Patch Panels'],
        specs: [
          { label: 'Copper Standard', value: 'ANSI/TIA-568.2-D Cat6 / Cat6A 500 MHz 10-Gigabit Certified' },
          { label: 'Optical Fiber', value: 'Armored Outdoor & Riser-Rated OS2 Single-Mode / OM4 Multi-Mode' },
          { label: 'Termination', value: 'Precision Core-Alignment Fusion Splicing + LC Duplex ODF Trays' },
          { label: 'Documentation', value: 'Full Port Map, As-Built Topology & Numbered Heat-Shrink Labels' },
        ],
      },
      {
        id: 'net-rack',
        name: 'Server Room Rack & Smart UPS Conditioning',
        tagline: '42U/22U thermal cabinets with pure-sinewave online power backup',
        idealFor: 'Data closets, telecom rooms & branch MDF/IDF enclosures',
        imageSrc: withBaseUrl('/media/heroes/networking.webp'),
        visualCode: 'RACK-UPS',
        highlights: ['19" Perforated Security Racks', 'Online Double-Conversion UPS', ' neat Vertical Cable Managers'],
        specs: [
          { label: 'Enclosure Sizes', value: '9U / 15U Wall Cabinets to 27U / 42U 800mm-Wide Floor Racks' },
          { label: 'Power Protection', value: '1.5 kVA – 10 kVA Online Pure Sinewave UPS + PDU Distribution' },
          { label: 'Environmental', value: 'Active Roof Fans, Brush Cable Entries & Grounding Busbars' },
          { label: 'Remote Alerts', value: 'SNMP Battery Health & Utility Outage Notifications' },
        ],
      },
    ],
    comparisonHeaders: ['SD-WAN Gateway', 'L3 PoE++ Switch', 'Fiber & Cat6A', 'Rack & Online UPS'],
    comparisonRows: [
      { feature: 'Network Layer', values: ['Edge Security & WAN', 'Core / Access Switching', 'Physical Transport', 'Power & Enclosure'] },
      { feature: 'Max Speed', values: ['10 Gbps WAN/LAN', '1G / 2.5G + 10G SFP+', '10G – 40G Ready', 'Zero-Transfer 0 ms UPS'] },
      { feature: 'Redundancy', values: ['Multi-ISP Failover', 'LACP & Spanning Tree', 'Ring Fiber Topology', 'Battery Runtime Backup'] },
      { feature: 'Management', values: ['Single-Pane Cloud NOC', 'Port-Level PoE Reboot', 'Certified Port Matrix', 'SNMP Power Telemetry'] },
    ],
    deployments: [
      {
        sector: 'Corporate Headquarters & Financial Offices',
        description: 'Segmented voice, guest, finance, and CCTV VLANs backed by dual-ISP fiber + Starlink failover.',
        deliverables: ['Clean Rack Remediation', 'Zero-Trust Firewall Rules', 'Certified Cat6A Workstation Drops'],
      },
      {
        sector: 'Multi-Building Campuses & Industrial Parks',
        description: 'Armored underground or aerial single-mode fiber linking gatehouses, warehouses, and admin blocks.',
        deliverables: ['Fusion-Spliced LC Fiber Trays', '10G Backbone Aggregation', 'Lightning-Isolated Media Handoff'],
      },
      {
        sector: 'Retail Chains & Hospitality',
        description: 'POS-isolated payment networks with centralized cloud visibility across every branch.',
        deliverables: ['PCI-Conscious VLAN Isolation', 'PoE Power for Phones/Cameras/APs', 'Proactive Remote Support'],
      },
    ],
    workflowSteps: [
      { title: 'Topology & Port-Density Engineering', detail: 'Floorplan drop layout, PoE power budgeting, and VLAN security matrix design.' },
      { title: 'Structured Cabling & Rack Dressing', detail: 'Conduit installation, fusion splicing, keystone termination, and surgical Velcro rack dressing.' },
      { title: 'Certification & Failover Stress-Testing', detail: 'Throughput verification, WAN unplug simulation, and full network documentation handover.' },
    ],
  },

  'air-conditioning': {
    slug: 'air-conditioning',
    navLabel: 'Air Conditioning',
    title: 'Precision Air Conditioning & Commercial HVAC',
    lead: 'High-efficiency inverter split units, commercial VRF multi-zone climate systems, and 24/7 server-room cooling backed by authorized Innovair technology, genuine parts, and local maintenance.',
    architectureSummary:
      'Engineered specifically for Guyana’s tropical heat and humidity, CTWT sizes, installs, and maintains residential, corporate, and mission-critical data center HVAC systems.',
    keyMetrics: [
      { value: 'SEER2 Inverter', label: 'Up to 40% Energy Savings' },
      { value: 'VRF Multi-Zone', label: 'Scalable Commercial Buildings' },
      { value: '24/7 Precision', label: 'Server & Telecom Room Cooling' },
      { value: 'Genuine Parts', label: 'Local Warranty & Preventive Care' },
    ],
    tiersHeading: 'Climate Control Systems & Technical Specifications',
    tiersSubheading: 'Authorized commercial and residential cooling hardware installed by certified refrigeration technicians.',
    tiers: [
      {
        id: 'ac-inverter-split',
        name: 'High-SEER Inverter Wall Split Series',
        tagline: 'Whisper-quiet residential & executive office smart cooling',
        idealFor: 'Homes, executive suites, clinics & retail boutiques',
        imageSrc: withBaseUrl('/media/tiers/inv-split.webp'),
        visualCode: 'INV-SPLIT',
        highlights: ['9,000 – 36,000 BTU Capacities', 'Anti-Corrosive Golden Fin', 'Wi-Fi Smart Thermostat'],
        specs: [
          { label: 'Cooling Capacities', value: '9,000 / 12,000 / 18,000 / 24,000 / 36,000 BTU/h' },
          { label: 'Compressor', value: 'DC Twin-Rotary Variable-Speed Inverter (R410A / R32 Eco Refrigerant)' },
          { label: 'Coil Protection', value: 'Hydrophilic Anti-Corrosion Golden Fin Condenser for Coastal Humidity' },
          { label: 'Noise Level', value: 'Ultra-Quiet 22 – 38 dBA Indoor Acoustic Profile' },
        ],
      },
      {
        id: 'ac-commercial-cassette',
        name: 'Light Commercial 4-Way Cassette & Floor-Ceiling',
        tagline: '360° uniform airflow for open-plan offices, showrooms & restaurants',
        idealFor: 'Banks, conference halls, supermarkets & showrooms',
        imageSrc: withBaseUrl('/media/tiers/com-360.webp'),
        visualCode: 'COM-360',
        highlights: ['24,000 – 60,000 BTU/h', 'Built-In Condensate Lift Pump', '360° Draft-Free Louvers'],
        specs: [
          { label: 'Capacity Range', value: '2 Ton (24k BTU) to 5 Ton (60k BTU) Heavy-Duty Inverter' },
          { label: 'Air Distribution', value: '360° Perimeter Diffuser with Independent Vane Control' },
          { label: 'Drainage', value: 'Integrated High-Head Condensate Drain Pump (Up to 750 mm Lift)' },
          { label: 'Fresh Air Intake', value: 'Knock-Out Duct Port for Positive Fresh-Air Ventilation' },
        ],
      },
      {
        id: 'ac-vrf',
        name: 'Commercial VRF / VRV Multi-Zone Central Plant',
        tagline: 'Modular multi-story climate control with individual zone metering',
        idealFor: 'Hotels, corporate towers, hospitals & multi-tenant complexes',
        imageSrc: withBaseUrl('/media/heroes/air-conditioning.webp'),
        visualCode: 'VRF-PRO',
        highlights: ['Up to 64 Indoor Units per System', 'Long Piping Runs (150m+)', 'Centralized BMS Touch Panel'],
        specs: [
          { label: 'System Capacity', value: '8 HP to 72+ HP Modular Outdoor Condensing Banks' },
          { label: 'Zone Flexibility', value: 'Mix Wall Splits, Ducted Concealed & Ceiling Cassettes on One Loop' },
          { label: 'Part-Load Efficiency', value: 'Dynamic Refrigerant Modulation Cuts Peak Generator Load' },
          { label: 'Control Integration', value: 'Centralized Touch Controller + BACnet / Modbus BMS Ready' },
        ],
      },
      {
        id: 'ac-server-precision',
        name: 'Server Room & Telecom Redundant Cooling',
        tagline: 'Continuous 365-day sensible cooling with auto lead/lag failover',
        idealFor: 'Data closets, MDF rooms, UPS battery rooms & telecom shelters',
        imageSrc: withBaseUrl('/media/tiers/crac-247.webp'),
        visualCode: 'CRAC-247',
        highlights: ['Auto-Restart After Power Loss', 'N+1 Dual-Unit Rotation', 'Low-Ambient & High-Heat Rated'],
        specs: [
          { label: 'Duty Cycle', value: 'Engineered for 24/7/365 Continuous High-Sensible Heat Removal' },
          { label: 'Power Recovery', value: 'Automatic Memory Restart to Setpoint After Utility/Generator Transfer' },
          { label: 'Redundancy', value: 'Lead-Lag Sequencer Alternates Runtime & Triggers Backup on Fault' },
          { label: 'Thermal Alerts', value: 'High-Temp & Humidity Alarm Integration' },
        ],
      },
    ],
    comparisonHeaders: ['Inverter Split', 'Commercial Cassette', 'VRF Multi-Zone', 'Server Precision'],
    comparisonRows: [
      { feature: 'Capacity Scale', values: ['9k – 36k BTU', '24k – 60k BTU', '8 HP – 72+ HP Modular', '18k – 60k BTU N+1'] },
      { feature: 'Airflow Architecture', values: ['Directional Wall Jet', '360° Ceiling / Ducted', 'Multi-Floor Zoned', 'High-Sensible Rack Wash'] },
      { feature: 'Corrosion Shield', values: ['Golden Fin Coils', 'Anti-Rust Coating', 'Epoxy Marine Coils', 'Sealed Control PCB'] },
      { feature: 'Maintenance Support', values: ['Scheduled Filter & Coil', 'Pump & Coil Servicing', 'Full SLA Plant Care', 'Priority 24/7 SLA'] },
    ],
    deployments: [
      {
        sector: 'Corporate Offices, Retail & Hospitality',
        description: 'Balanced thermal comfort that lowers monthly electricity draw and eliminates hot spots in high-traffic spaces.',
        deliverables: ['BTU Heat-Load Calculation', 'Concealed Copper & Drain Piping', 'Quarterly Preventive Cleaning SLA'],
      },
      {
        sector: 'Data Rooms, UPS Batteries & Telecom Sites',
        description: 'Protects switches, NVRs, and lithium/VRLA batteries from premature thermal degradation.',
        deliverables: ['N+1 Redundant Unit Pairing', 'Auto-Restart Power Configuration', 'Genuine Spare Parts Stock'],
      },
      {
        sector: 'Modern Residences & Apartments',
        description: 'Ultra-quiet bedroom and living-area inverter cooling with smartphone temperature control before you arrive home.',
        deliverables: ['Vacuum-Tested Flare Joints', 'Voltage-Protector Surge Guard', 'Manufacturer-Backed Warranty'],
      },
    ],
    workflowSteps: [
      { title: 'Thermal Heat-Load BTU Audit', detail: 'Cubic volume, solar glazing, occupancy, and equipment wattage calculation.' },
      { title: 'Vacuum-Purged Copper Installation', detail: 'Insulated refrigerant lines, nitrogen pressure check, deep micron vacuum, and surge protection.' },
      { title: 'Preventive Maintenance & Spares SLA', detail: 'Scheduled coil sanitization, refrigerant diagnostics, and local genuine replacement parts.' },
    ],
  },

  'automatic-doors': {
    slug: 'automatic-doors',
    navLabel: 'Automatic Doors',
    title: 'Smart Automatic Doors & Entrance Automation',
    lead: 'Touchless heavy-duty commercial sliding glass doors, microwave radar sensors, and access- interlocked entryways engineered for high-traffic elegance and safety.',
    architectureSummary:
      'CTWT supplies, fabricates, and commissions whisper-quiet brushless DC door operators that integrate seamlessly with biometric readers, fire-alarm fail-safe relays, and air-conditioned lobbies.',
    keyMetrics: [
      { value: '1,000,000+', label: 'Tested Duty-Cycle Operations' },
      { value: 'Brushless DC', label: 'Whisper-Quiet High-Torque Drive' },
      { value: 'Dual-Radar', label: 'Motion + Anti-Pinch Safety Curtain' },
      { value: 'Battery Backup', label: 'Fail-Safe Outage Opening' },
    ],
    tiersHeading: 'Automated Entrance Systems & Specifications',
    tiersSubheading: 'Architectural entrance hardware built for continuous retail, healthcare, corporate, and industrial foot traffic.',
    tiers: [
      {
        id: 'door-sliding-commercial',
        name: 'Heavy-Duty Bi-Parting Sliding Glass Operator',
        tagline: 'Flagship touchless commercial storefront & lobby entrance',
        idealFor: 'Supermarkets, banks, hotels, clinics & corporate headquarters',
        imageSrc: withBaseUrl('/media/heroes/automatic-doors.webp'),
        visualCode: 'SLIDE-HD2',
        highlights: ['2× 150 kg Leaf Capacity', 'Brushless 24V DC Motor', '5-Mode Digital Selector'],
        specs: [
          { label: 'Door Configuration', value: 'Single-Slide (Up to 180 kg) or Bi-Parting Double Leaf (2 × 150 kg)' },
          { label: 'Opening Speed', value: 'Adjustable 300 – 750 mm/s per Leaf with Soft-Stop Cushioning' },
          { label: 'Drive Mechanism', value: '24V Brushless Dunker-Class DC Motor + Reinforced Steel-Core Toothed Belt' },
          { label: 'Operating Modes', value: 'Auto, Exit-Only, Hold-Open, Winter Partial-Open (HVAC Save) & Night Lock' },
        ],
      },
      {
        id: 'door-telescopic',
        name: 'Telescopic & Space-Maximizing Sliding System',
        tagline: 'Maximum clear walk-through width inside narrow architectural corridors',
        idealFor: 'Compact storefronts, hospital wings & executive reception halls',
        imageSrc: withBaseUrl('/media/tiers/tele-4l.webp'),
        visualCode: 'TELE-4L',
        highlights: ['4-Leaf Synchronized Drive', 'Up to 65% Clear Opening', 'Acoustic Damped Track'],
        specs: [
          { label: 'Clear Passage Gain', value: 'Delivers up to 65% Opening Width vs 45% on Standard 2-Leaf Tracks' },
          { label: 'Track Engineering', value: 'Replaceable Sound-Insulated Aluminum Alloy Rail Extrusion' },
          { label: 'Safety Sensors', value: 'Combined 24.125 GHz Microwave Motion + Active Infrared Presence Curtain' },
          { label: 'Glass Compatibility', value: '10–12 mm Tempered Frameless or Aluminum-Framed Laminated Glass' },
        ],
      },
      {
        id: 'door-swing',
        name: 'Touchless Low-Energy Swing Door Actuator',
        tagline: 'Retrofits existing hinged doors into ADA-compliant touchless access',
        idealFor: 'Executive offices, cleanrooms, accessibility restrooms & clinics',
        imageSrc: withBaseUrl('/media/tiers/swing-pro.webp'),
        visualCode: 'SWING-PRO',
        highlights: ['Push- & Pull-Arm Configs', 'Touchless Wave Plate', 'Access-Control Maglock Sync'],
        specs: [
          { label: 'Max Door Weight', value: 'Up to 120 kg Leaf (1200 mm Width)' },
          { label: 'Activation Options', value: 'No-Touch IR Hand-Wave Sensor, Biometric Reader, or Push- & -Go' },
          { label: 'Obstacle Reversal', value: 'Instant Torque-Sensing Auto-Reverse on Contact' },
          { label: 'Lock Coordination', value: 'Built-in Sequencer Relay for Electric Strikes & Maglocks' },
        ],
      },
      {
        id: 'door-gate-barrier',
        name: 'Automated Perimeter Sliding Gate & Boom Barrier',
        tagline: 'Industrial vehicular entrance automation synchronized with RFID & ANPR',
        idealFor: 'Corporate compounds, warehouses, residential estates & parking facilities',
        imageSrc: withBaseUrl('/media/tiers/gate-auto.webp'),
        visualCode: 'GATE-AUTO',
        highlights: ['Up to 2,000 kg Gate Drive', '3-Second Fast Boom Barrier', 'Photocell & Loop Safety'],
        specs: [
          { label: 'Sliding Gate Torque', value: 'Oil-Bath / Brushless Gearmotors for 800 kg to 2,000 kg Steel Gates' },
          { label: 'Boom Barrier Speed', value: '1.8s – 4.0s Adjustable 3 m to 6 m LED-Illuminated Boom Arm' },
          { label: 'Trigger Integration', value: 'Long-Range UHF Windshield Tags, ANPR Cameras & Guard Remotes' },
          { label: 'Outage Continuity', value: 'Integrated Battery Backup + Manual Keyed Clutch Release' },
        ],
      },
    ],
    comparisonHeaders: ['Bi-Parting Slide', 'Telescopic 4-Leaf', 'Swing Actuator', 'Perimeter Gate/Boom'],
    comparisonRows: [
      { feature: 'Traffic Profile', values: ['Continuous High Footfall', 'Narrow-Facade High Flow', 'Interior / Controlled Rooms', 'Vehicle Compound Entry'] },
      { feature: 'HVAC Retention', values: ['Fast Close + Partial Mode', 'Tight Dual-Plane Seal', 'Spring/Motor Latch Close', 'Outdoor IP55 Rated'] },
      { feature: 'Access Interlock', values: ['Electromechanical Carriage Lock', 'Biometric Night-Mode Lock', 'Electric Strike Sequencer', 'RFID + ANPR Relay'] },
      { feature: 'Emergency Mode', values: ['Fire-Alarm Auto-Open', 'Battery Fail-Safe Open', 'Manual Push Always Free', 'Keyed Manual Release'] },
    ],
    deployments: [
      {
        sector: 'Retail Supermarkets, Banks & Showrooms',
        description: 'Keeps conditioned air inside the building while offering effortless hands-free entry for customers.',
        deliverables: ['Tempered Glass & Header Beam', 'Dual Motion/Safety Sensors', 'Night-Lock Security Carriage'],
      },
      {
        sector: 'Hospitals, Laboratories & Clinics',
        description: 'Hygienic zero-touch passage using infrared wave sensors and smooth wheelchair-friendly thresholds.',
        deliverables: ['Touchless Wave Switches', 'Hold-Open Stretcher Mode', 'Silent Brushless Operation'],
      },
      {
        sector: 'Restricted Corporate Floors & Compounds',
        description: 'Doors remain locked until facial/RFID authentication validates identity, opening smoothly and re-locking immediately.',
        deliverables: ['Access Control Relay Sync', 'Fire Panel Fail-Safe Tie-In', 'Preventive Roller & Belt Care'],
      },
    ],
    workflowSteps: [
      { title: 'Structural Header & Aperture Survey', detail: 'Laser measurement of transom load capacity, glass weight, and pedestrian flow.' },
      { title: 'Operator & Sensor Commissioning', detail: 'Precision rail leveling, brushless controller speed calibration, and EN-16005 safety curtain testing.' },
      { title: 'Access & Fire-Panel Integration', detail: 'Interlocking with biometric readers and emergency fail-safe release circuits.' },
    ],
  },

  'access-control': {
    slug: 'access-control',
    navLabel: 'Access Control',
    title: 'Biometric & Electronic Access Control',
    lead: 'Multi-factor facial, fingerprint, smart-card, and mobile-credential perimeter security governing every door, turnstile, and restricted zone in real time.',
    architectureSummary:
      'CTWT eliminates lost physical keys by deploying encrypted OSDP/Wiegand door controllers, heavy-duty electromagnetic locks, and centralized audit software across single offices or nationwide branches.',
    keyMetrics: [
      { value: '< 0.3 sec', label: 'Anti-Spoof Facial Match' },
      { value: '1,200 lbs', label: 'Dual-Monitored Maglock Hold' },
      { value: 'AES / OSDP', label: 'Encrypted Reader Signaling' },
      { value: '100% Audit', label: 'Real-Time Entry & Forced-Door Logs' },
    ],
    tiersHeading: 'Access Control Hardware & Specifications',
    tiersSubheading: 'Enterprise controllers, biometric readers, and locking mechanisms engineered for fail-safe life safety and uncompromised perimeter control.',
    tiers: [
      {
        id: 'ac-biometric-reader',
        name: 'AI Facial, Fingerprint & Mifare DESFire Terminal',
        tagline: 'Touchless dual-lens anti-spoofing door reader',
        idealFor: 'Main lobbies, server rooms, executive floors & R&D labs',
        imageSrc: withBaseUrl('/media/tiers/bio-face-x.webp'),
        visualCode: 'BIO-FACE-X',
        highlights: ['Dual-IR Live Face Detection', 'Encrypted DESFire EV3 RFID', 'IP65 Outdoor Mullion Option'],
        specs: [
          { label: 'Authentication Modes', value: '3D Liveness Face + Capacitive Fingerprint + Encrypted Smart Card + PIN' },
          { label: 'User Capacity', value: 'Up to 30,000 Faces / 50,000 Cards / 200,000 Offline Event Logs' },
          { label: 'Recognition Speed', value: 'Under 0.3 Seconds with Wide-Dynamic Backlight Compensation' },
          { label: 'Interfaces', value: 'TCP/IP, RS-485 OSDP v2 Encrypted, Wiegand, Lock Relay & Door Sensor' },
        ],
      },
      {
        id: 'ac-controller-panel',
        name: '4-Door / 8-Door PoE Network Access Controller',
        tagline: 'Secure closet-mounted brain with battery backup & fire-alarm drop',
        idealFor: 'Multi-door office buildings, banks & industrial facilities',
        imageSrc: withBaseUrl('/media/tiers/ctrl-4dr.webp'),
        visualCode: 'CTRL-4DR',
        highlights: ['Offline Decision Caching', 'Dedicated Fire-Alarm Input', 'Anti-Passback & Interlock'],
        specs: [
          { label: 'Door Capacity', value: '2, 4, or 8 Doors (In/Out Reader Support per Controller)' },
          { label: 'Security Logic', value: 'Door-Held-Open Alarm, Forced-Entry Alert, Two-Person Rule & Airlock Interlock' },
          { label: 'Power Architecture', value: ' steel Enclosure with 12V DC Power Supply + 7Ah/18Ah Battery Charger' },
          { label: 'Fire Integration', value: 'Dedicated Dry-Contact Fire Relay Drops All Maglocks Instantly on Alarm' },
        ],
      },
      {
        id: 'ac-locking-hardware',
        name: 'Monitored 600–1200 lb Maglocks & Electric Strikes',
        tagline: 'Architectural locking hardware for glass, wood, aluminum & fire doors',
        idealFor: 'Frameless glass doors, steel security doors & emergency exits',
        imageSrc: withBaseUrl('/media/tiers/lock-1200.webp'),
        visualCode: 'LOCK-1200',
        highlights: ['600 lb / 1200 lb Holding Force', 'LED Bond-Sensor Status', 'No-Touch IR Exit Buttons'],
        specs: [
          { label: 'Holding Force', value: '280 kg (600 lbs) Single/Double or 540 kg (1200 lbs) Heavy Exterior' },
          { label: 'Door Compatibility', value: 'Z&L, U-Bracket Frameless Glass, Heavy Steel & Mortise Fail-Secure Strikes' },
          { label: 'Egress Safety', value: 'Touchless Infrared Request-to-Exit + Resettable Green Emergency Break-Glass' },
          { label: 'Monitoring', value: 'Integrated Hall-Effect Lock Bond Sensor + Magnetic Door Contact' },
        ],
      },
      {
        id: 'ac-turnstiles',
        name: 'Flap Barrier & Full-Height Optical Turnstiles',
        tagline: 'High-throughput lobby & industrial plant pedestrian lane control',
        idealFor: 'Corporate towers, ports, factories & government ministries',
        imageSrc: withBaseUrl('/media/heroes/access-control.webp'),
        visualCode: 'GATE-TURN',
        highlights: ['35–45 Passages / Minute', 'SUS304 Brushed Stainless', 'Anti-Tailgating IR Matrix'],
        specs: [
          { label: 'Lane Throughput', value: 'Up to 40 Authenticated Persons per Minute' },
          { label: 'Construction', value: 'SUS304 / SUS316 Stainless Steel with Tempered Acrylic Wings' },
          { label: 'Safety Drop', value: 'Wings Retract/Unlock Automatically Upon Power Loss or Fire Signal' },
          { label: 'Visitor Flow', value: 'Integrated QR Visitor Pass Scanner + Facial Terminal Pedestal' },
        ],
      },
    ],
    comparisonHeaders: ['Biometric Reader', 'Multi-Door Panel', 'Locks & Exit Hardware', 'Optical Turnstiles'],
    comparisonRows: [
      { feature: 'Security Role', values: ['Identity Verification', 'Encrypted Decision Core', 'Physical Door Retention', 'Anti-Tailgate Lane Control'] },
      { feature: 'Outage Behavior', values: ['PoE / UPS Powered', '12V Battery Backed', 'Fail-Safe / Fail-Secure', 'Auto Free-Egress Drop'] },
      { feature: 'Credential Support', values: ['Face, Finger, Card, QR', 'Up to 100,000 Users', 'All Controller Relays', 'Face, RFID & Visitor QR'] },
      { feature: 'Audit Telemetry', values: ['Live Snapshot Log', 'Forced/Held Door Alerts', 'Bond-Sensor Feedback', 'Directional Headcount'] },
    ],
    deployments: [
      {
        sector: 'Corporate Offices, Server Rooms & Banks',
        description: 'Role-based time schedules ensuring staff access only authorized zones during approved shift windows.',
        deliverables: ['Server Closet Biometric Lock', 'Break-Glass + Fire Tie-In', 'Centralized HR Credential Revocation'],
      },
      {
        sector: 'Industrial Plants, Wharves & Warehouses',
        description: 'Rugged turnstiles and outdoor readers tracking real-time muster headcount for HSE emergency compliance.',
        deliverables: ['Emergency Muster Roll-Call', 'Anti-Passback Enforcement', ' CCTV Event Bookmarking'],
      },
      {
        sector: 'Multi-Tenant Buildings & Visitor Lobbies',
        description: 'Temporary QR visitor passes and instant revocation without ever re-keying a physical cylinder.',
        deliverables: ['Visitor Management Console', 'Elevator Floor Permissioning', 'Clean Concealed Door Wiring'],
      },
    ],
    workflowSteps: [
      { title: 'Door Schedule & Life-Safety Audit', detail: 'Door material inspection, fail-safe vs fail-secure mapping, and fire-panel coordination.' },
      { title: 'Lock Hardware & Controller Installation', detail: 'Precision bracket mounting, concealed armored door loops, battery-backed panels, and exit devices.' },
      { title: 'Permission Matrix & HR Commissioning', detail: 'Access group configuration, CCTV snapshot linking, and administrator training.' },
    ],
  },

  pbx: {
    slug: 'pbx',
    navLabel: 'PBX Telephony',
    title: 'Cloud & On-Premise IP PBX Telephony',
    lead: 'Unified enterprise voice communications, HD executive desk phones, multi-level IVR auto-attendants, and mobile softphone extensions connecting every branch without per-call inter-office fees.',
    architectureSummary:
      'CTWT deploys hybrid on-premise IP-PBX appliances and cloud voice platforms bridging local analog/SIP trunks, remote branch offices, and smartphone extensions over encrypted TLS/SRTP.',
    keyMetrics: [
      { value: 'Up to 2,000+', label: 'Unified User Extensions' },
      { value: 'Zero Fees', label: 'Free Inter-Branch SIP Calling' },
      { value: 'HD Opus', label: 'Crystal-Clear Voice Codec' },
      { value: 'iOS / Android', label: 'Take Your Extension Anywhere' },
    ],
    tiersHeading: 'Enterprise Voice Hardware & PBX Platforms',
    tiersSubheading: 'Scalable unified communications hardware pictured and engineered for crystal-clear reception desks, executives, and call centers.',
    tiers: [
      {
        id: 'pbx-executive-console',
        name: 'Executive Color-Touch IP Desk Console',
        tagline: 'Flagship HD touch-display VoIP telephone with BLF speed-dial keys',
        idealFor: 'C-suite executives, receptionists & legal/financial desks',
        imageSrc: withBaseUrl('/media/solutions/pbx.webp'),
        visualCode: 'VOIP-EXEC',
        highlights: ['7" Color Touch Display', 'Dual Gigabit PoE Pass-Through', 'Built-in Wi-Fi & Bluetooth'],
        specs: [
          { label: 'Audio Engine', value: 'Full-Duplex Acoustic Shield HD Handset & Speakerphone (Opus / G.722)' },
          { label: 'Line & BLF Keys', value: 'Up to 16 SIP Accounts + 100+ Programmable Busy-Lamp-Field Keys' },
          { label: 'Network', value: 'Dual Switched Gigabit Ethernet with IEEE 802.3af PoE' },
          { label: 'Video Intercom', value: 'Live H.264 Video Preview from IP Door Intercoms & CCTV Feeds' },
        ],
      },
      {
        id: 'pbx-core-appliance',
        name: 'Hybrid On-Premise / Cloud IP-PBX Server',
        tagline: 'Zero per-seat license appliance with FXO/FXS PSTN survival ports',
        idealFor: '20 to 500+ user companies requiring local trunk survivability',
        imageSrc: withBaseUrl('/media/tiers/pbx-core.webp'),
        visualCode: 'PBX-CORE',
        highlights: ['SIP Trunks + Analog FXO', 'Multi-Level IVR & Call Queues', 'Built-in Call Recording'],
        specs: [
          { label: 'Concurrent Calls', value: '45 to 200+ Simultaneous Encrypted VoIP Calls' },
          { label: 'PSTN Interfaces', value: 'Integrated FXO Landline Ports (Power-Fail Fallback) + FXS Analog Ports' },
          { label: 'Call Center Suite', value: 'Ring Groups, Smart Queues, Wallboard Metrics & Call Whisper/Barge' },
          { label: 'Security', value: 'TLS / SRTP Voice Encryption + Dynamic SIP Firewall Defense' },
        ],
      },
      {
        id: 'pbx-cordless-conference',
        name: 'DECT Multi-Cell Cordless & Boardroom Conferencing',
        tagline: 'Warehouse-wide cordless mobility & 360° boardroom microphone arrays',
        idealFor: 'Boardrooms, warehouses, hotels & retail floors',
        imageSrc: withBaseUrl('/media/tiers/dect-conf.webp'),
        visualCode: 'DECT-CONF',
        highlights: ['360° Beamforming Array', 'Seamless DECT Roaming', 'Teams / Zoom / SIP Bridge'],
        specs: [
          { label: 'Boardroom Pickup', value: '6 m+ 360° Voice Pickup with AI Noise Cancellation + Wireless Expansion Mics' },
          { label: 'DECT Coverage', value: 'Up to 300 m Outdoor / 50 m Indoor per Base with Multi-Cell Handover' },
          { label: 'Handset Battery', value: 'Up to 30 Hours Talk Time / 400 Hours Standby' },
          { label: 'Intercom Paging', value: 'Direct Multicast Overhead Warehouse & PA Horn Integration' },
        ],
      },
    ],
    comparisonHeaders: ['Executive Desk IP', 'Hybrid PBX Core', 'DECT & Boardroom', 'Mobile Softphone'],
    comparisonRows: [
      { feature: 'Best Fit', values: ['Desks & Reception', 'Central Voice Switching', 'Boardrooms & Warehouses', 'Remote & Traveling Staff'] },
      { feature: 'Connectivity', values: ['PoE Gigabit / Wi-Fi', 'SIP + PSTN FXO Trunks', 'DECT RF / PoE', '4G/5G / Starlink Wi-Fi'] },
      { feature: 'Call Recording', values: ['One-Touch Trigger', 'Automated Policy Archive', 'Meeting Capture', 'Centralized Server Log'] },
      { feature: 'Licensing Model', values: ['Per Hardware Endpoint', 'No Recurring Seat Tax', 'Per Handset / Pod', 'Included Extension App'] },
    ],
    deployments: [
      {
        sector: 'Multi-Branch Enterprises & Retail Networks',
        description: '4-digit internal extension dialing between Georgetown headquarters, interior branches, and overseas offices.',
        deliverables: ['Encrypted Branch SIP Peering', 'Unified Company Directory', 'Centralized Receptionists'],
      },
      {
        sector: 'Customer Support Desks & Clinics',
        description: 'Custom IVR greetings, queue hold-music, callback prompts, and supervisor call-quality analytics.',
        deliverables: ['Custom Voice-Over IVR Tree', 'Call Queue SLA Dashboards', 'CRM & Audit Recording'],
      },
      {
        sector: 'Hotels, Warehouses & Industrial Sites',
        description: 'Room phones, cordless rugged handsets, and SIP horn speakers integrated into one dial plan.',
        deliverables: ['Wake-Up & Front-Desk PMS Hooks', 'Loud-Ringer IP PA Horns', 'UPS Voice Continuity'],
      },
    ],
    workflowSteps: [
      { title: 'Dial-Plan & Trunk Audit', detail: 'Mapping existing phone numbers, call flows, IVR menus, and voice VLAN QoS requirements.' },
      { title: 'PBX Provisioning & Zero-Touch Phones', detail: 'Automated MAC provisioning of desk phones, FXO trunk cutover, and TLS encryption hardening.' },
      { title: 'Mobile App Pairing & Staff Onboarding', detail: 'QR-code mobile softphone pairing for roaming executives and live reception training.' },
    ],
  },

  wifi: {
    slug: 'wifi',
    navLabel: 'WiFi Management',
    title: 'Managed Enterprise WiFi & High-Density Wireless',
    lead: 'Wi-Fi 6 / Wi-Fi 7 ceiling arrays, outdoor IP67 campus mesh, branded guest captive portals, and cloud RF controllers delivering dead-zone-free wireless.',
    architectureSummary:
      'CTWT replaces consumer routers with heat-mapped enterprise access points featuring seamless 802.11r/k/v roaming, per-VLAN SSID isolation, and real-time interference optimization.',
    keyMetrics: [
      { value: 'Wi-Fi 6 / 7', label: 'Multi-Gigabit Tri-Band RF' },
      { value: '300+ Clients', label: 'High-Density Capacity per AP' },
      { value: '0 ms Drop', label: '802.11r Seamless Floor Roaming' },
      { value: 'Captive Portal', label: 'Voucher, Guest & VLAN Isolation' },
    ],
    tiersHeading: 'Enterprise Wireless Hardware & Specifications',
    tiersSubheading: 'Architectural indoor, outdoor, and point-to-point wireless systems centrally orchestrated.',
    tiers: [
      {
        id: 'wifi-indoor-ceiling',
        name: 'Tri-Band Wi-Fi 6 / Wi-Fi 7 Ceiling Access Point',
        tagline: 'Low-profile corporate ceiling array with 2.5G PoE+ uplink',
        idealFor: 'Offices, hotels, conference centers, schools & clinics',
        imageSrc: withBaseUrl('/media/solutions/wifi.webp'),
        visualCode: 'AP-WIFI7',
        highlights: ['2.4 / 5 / 6 GHz Tri-Band', '2.5 GbE PoE+ Uplink', '8× Multiple VLAN SSIDs'],
        specs: [
          { label: 'Aggregate Radio Rate', value: 'Up to 5.4 – 9.3 Gbps Tri-Band OFDMA & MU-MIMO' },
          { label: 'Concurrent Capacity', value: '300+ Active Client Devices per Access Point' },
          { label: 'Roaming Protocol', value: 'Fast BSS Transition (802.11k/v/r) for Unbroken VoIP/Video Calls' },
          { label: 'Security', value: 'WPA3-Enterprise, RADIUS 802.1X, Rogue AP Detection & Client Isolation' },
        ],
      },
      {
        id: 'wifi-outdoor-yard',
        name: 'IP67 Outdoor Omni & Sector Yard Access Point',
        tagline: 'Long-range weatherproof wireless for yards, marinas & mining camps',
        idealFor: 'Container yards, resort grounds, laydown areas & camp compounds',
        imageSrc: withBaseUrl('/media/tiers/ap-out-67.webp'),
        visualCode: 'AP-OUT-67',
        highlights: ['IP67 Weather & UV Shield', 'Up to 250 m Open Coverage', 'Surge-Protected PoE'],
        specs: [
          { label: 'Enclosure Rating', value: 'IP67 Waterproof, Dustproof & Tropical UV-Stabilized Polycarbonate' },
          { label: 'Antenna Gain', value: 'High-Gain Dual-Polarized Omni or 90° Directional Sector Array' },
          { label: 'Mesh Backhaul', value: 'Self-Healing Wireless Uplink Where Trenching Cable Is Impossible' },
          { label: 'Operating Temp', value: '-30°C to 65°C with Integrated ESD Protection' },
        ],
      },
      {
        id: 'wifi-ptp-bridge',
        name: '60 GHz / 5 GHz Building-to-Building Wireless Fiber Bridge',
        tagline: 'Multi-gigabit line-of-sight link across streets, rivers & compounds',
        idealFor: 'Linking remote warehouses, gatehouses & Starlink masts up to 10+ km',
        imageSrc: withBaseUrl('/media/tiers/ptp-60g.webp'),
        visualCode: 'PTP-60G',
        highlights: ['Up to 2+ Gbps Full-Duplex', '5 GHz Rain-Fade Backup Radio', 'Precision Alignment Mount'],
        specs: [
          { label: 'Primary Spectrum', value: '60 GHz Interference-Free Millimeter Wave + 5 GHz Automatic Failover' },
          { label: 'Link Distance', value: '500 m Multi-Gigabit Campus to 15+ km Long-Range Dish Pairs' },
          { label: 'Encryption', value: 'AES-256 Link-Layer Hardware Encryption' },
          { label: 'Latency', value: 'Sub-2 ms Transparent Layer-2 VLAN Trunking' },
        ],
      },
    ],
    comparisonHeaders: ['Indoor Ceiling AP', 'Outdoor IP67 AP', 'PtP Building Bridge', 'Cloud RF Controller'],
    comparisonRows: [
      { feature: 'Environment', values: ['Ceilings & Hallways', 'Yards, Docks & Camps', 'Building-to-Building', 'Central Management Plane'] },
      { feature: 'Throughput', values: ['Up to 9.3 Gbps RF', 'Up to 2.4+ Gbps RF', 'Up to 2+ Gbps Duplex', 'Zero-Bottleneck Telemetry'] },
      { feature: 'Guest Control', values: ['Branded Portal + Rate Limit', 'Voucher / Time Quota', 'Transparent Trunk', 'Live Bandwidth Analytics'] },
      { feature: 'Power', values: ['802.3at PoE+', '802.3af/at Outdoor PoE', '24V / 48V Passive/PoE', 'Cloud / On-Prem Appliance'] },
    ],
    deployments: [
      {
        sector: 'Hotels, Resorts & Guest Venues',
        description: 'Room-by-room full bars, branded splash login pages, per-guest bandwidth caps, and isolated staff POS Wi-Fi.',
        deliverables: ['Predictive RF Heatmap', 'Custom Branded Guest Portal', 'Seamless Pool-to-Room Roaming'],
      },
      {
        sector: 'Corporate Offices & Co-Working Floors',
        description: 'High-density video-call reliability using 5/6 GHz channel planning and WPA3-Enterprise authentication.',
        deliverables: ['Zero Dead-Zone Guarantee', 'AirTime Fairness & QoS', 'Automated Nightly RF Channel Tuning'],
      },
      {
        sector: 'Remote Camps & Multi-Building Yards',
        description: 'Distributes a central Starlink or fiber feed wirelessly across dormitories, workshops, and security gates.',
        deliverables: ['PtP Wireless Backbone', 'Outdoor Pole-Mounted APs', 'Per-User Voucher Quotas'],
      },
    ],
    workflowSteps: [
      { title: 'Predictive & On-Site RF Spectrum Survey', detail: 'Wall attenuation modeling (concrete, glass, steel racks) and 2.4/5/6 GHz noise scan.' },
      { title: 'Ceiling/Pole PoE Mounting & Channel Tuning', detail: 'Clean recessed cable drops, transmit-power balancing, and 802.11r roaming calibration.' },
      { title: 'SSID Segmentation & Portal Launch', detail: 'Corporate, IoT, CCTV, and Guest VLAN mapping with live cloud health monitoring.' },
    ],
  },

  'time-attendance': {
    slug: 'time-attendance',
    navLabel: 'Time Attendance',
    title: 'Biometric Time Attendance & Workforce Analytics',
    lead: 'Touchless facial and fingerprint attendance terminals eliminating buddy-punching while automating shift rules, overtime calculations, and payroll exports.',
    architectureSummary:
      'CTWT unifies multi-branch attendance terminals into a single encrypted web dashboard—giving HR and operations instant visibility into arrivals, late exceptions, and job-site headcount.',
    keyMetrics: [
      { value: '0% Buddy-Punch', label: '3D Liveness Biometric Proof' },
      { value: 'Multi-Branch', label: 'Real-Time Cloud Push Sync' },
      { value: 'Auto-Overtime', label: 'Complex Shift & Roster Engine' },
      { value: 'CSV / API', label: 'One-Click Payroll Export' },
    ],
    tiersHeading: 'Workforce Terminals & Attendance Software',
    tiersSubheading: 'Hygienic lobby and industrial clock-in hardware synchronized directly with your HR payroll workflow.',
    tiers: [
      {
        id: 'ta-facial-terminal',
        name: 'Touchless AI Facial & Fingerprint Clock-In Terminal',
        tagline: 'Walk-by dual-camera liveness attendance display for lobbies & offices',
        idealFor: 'Corporate lobbies, clinics, supermarkets, banks & ministries',
        imageSrc: withBaseUrl('/media/solutions/time-attendance.webp'),
        visualCode: 'TA-FACE-PRO',
        highlights: ['Walk-By 0.2s Face Clock-In', 'Optical/Capacitive Fingerprint', '4-Hour Internal UPS Battery'],
        specs: [
          { label: 'Biometric Capacity', value: '6,000 – 50,000 Faces · 10,000 Fingerprints · 50,000 RFID Cards' },
          { label: 'Anti-Spoofing', value: 'Dual Visible + Infrared Liveness Camera Rejects Photos & Phone Screens' },
          { label: 'Connectivity', value: 'Ethernet TCP/IP, Wi-Fi, PoE & USB Encrypted Backup' },
          { label: 'Outage Resilience', value: 'Optional Internal Backup Battery + 500,000 Offline Punch Buffer' },
        ],
      },
      {
        id: 'ta-rugged-field',
        name: 'Rugged Industrial & Mobile Field Attendance Unit',
        tagline: 'IP65 dust/water-resistant terminal with 4G/Starlink sync for construction & mining',
        idealFor: 'Construction sites, workshops, factories & remote camps',
        imageSrc: withBaseUrl('/media/tiers/ta-rugged.webp'),
        visualCode: 'TA-RUGGED',
        highlights: ['IP65 Dust & Splash Proof', 'Palm-Vein + Face Recognition', 'Works with Wet/Dirty Hands'],
        specs: [
          { label: 'Touchless Palm & Face', value: 'Near-Infrared Palm-Vein + Face Recognition Solves Worn Worker Fingerprints' },
          { label: 'Enclosure', value: 'IP65 Industrial Housing with Protective Glare Hood' },
          { label: 'Remote Uplink', value: 'HTTPS Push Protocol Over 4G LTE, VPN, or Starlink WAN' },
          { label: 'Shift Prompts', value: 'On-Screen Check-In / Break / Overtime Function Keys' },
        ],
      },
      {
        id: 'ta-cloud-software',
        name: 'Centralized Workforce & Payroll Rules Platform',
        tagline: 'Browser-based multi-branch roster, leave, overtime & payroll engine',
        idealFor: 'HR & Finance teams managing 15 to 5,000+ employees across locations',
        imageSrc: withBaseUrl('/media/tiers/ta-suite.webp'),
        visualCode: 'TA-SUITE',
        highlights: ['Night & Split-Shift Logic', 'Employee Self-Service Portal', 'Excel / CSV / Payroll API'],
        specs: [
          { label: 'Scheduling Engine', value: 'Fixed, Rotating, Overnight Cross-Midnight & Flexible Grace-Period Shifts' },
          { label: 'Exception Alerts', value: 'Automated Late-In, Early-Out, Absenteeism & Overtime Approval Workflows' },
          { label: 'Reporting', value: 'Department Timesheets, Cost-Center Hours & Instant Payroll Summary Exports' },
          { label: 'Deployment', value: 'On-Premise Windows/Linux Server or Private Cloud Instance' },
        ],
      },
    ],
    comparisonHeaders: ['Lobby Facial Pro', 'Industrial Palm/Face', 'Workforce Software', 'Mobile GPS App'],
    comparisonRows: [
      { feature: 'Environment', values: ['Offices, Retail & Clinics', 'Workshops & Construction', 'HR / Finance Browser', 'Traveling Sales & Drivers'] },
      { feature: 'Worn-Finger Safe', values: ['Yes (3D Facial)', 'Yes (Face + Palm Vein)', 'Unified Bio Templates', 'Selfie + Geofence GPS'] },
      { feature: 'Offline Memory', values: ['Up to 500k Punches', 'Up to 500k Punches', 'Automatic Re-Sync', 'Offline Queue Sync'] },
      { feature: 'Payroll Output', values: ['Real-Time Push', 'Real-Time Push', 'CSV / Excel / REST API', 'Unified Timesheet'] },
    ],
    deployments: [
      {
        sector: 'Retail Chains, Supermarkets & Restaurants',
        description: 'Tracks rotating split shifts across multiple storefronts from one central HR screen at head office.',
        deliverables: ['Instant Multi-Store Sync', 'Overtime Leakage Control', 'Automated Weekly Payroll CSV'],
      },
      {
        sector: 'Construction, Manufacturing & Logistics',
        description: 'Touchless facial and palm recognition clocks crews accurately even when wearing gloves or handling grease/dust.',
        deliverables: ['Dust-Resistant Terminals', 'Overnight Shift Calculation', 'Contractor Headcount Logs'],
      },
      {
        sector: 'Corporate Offices, Healthcare & Government',
        description: 'Combines door access control and attendance in a single sleek terminal with leave-management workflows.',
        deliverables: ['Unified Door + Clock-In', 'Departmental Supervisor Views', 'Audit-Ready Attendance Archive'],
      },
    ],
    workflowSteps: [
      { title: 'Shift, Grace-Period & Overtime Policy Mapping', detail: 'Configuring your exact company work rules, public holidays, rounding rules, and payroll columns.' },
      { title: 'Terminal Mounting & Biometric Enrollment', detail: 'Ergonomic wall-height installation, network push setup, and fast staff enrollment.' },
      { title: 'HR Training & Parallel Payroll Verification', detail: 'Live timesheet reconciliation and automated scheduled report delivery to HR/Finance.' },
    ],
  },

  radio: {
    slug: 'radio',
    navLabel: 'Radio Communications',
    title: 'VHF / UHF Digital Tactical Radio Systems',
    lead: 'Zero-subscription instant push-to-talk digital handsets, mobile vehicle transceivers, high-power base repeaters, and dispatch consoles engineered for mission-critical field coordination.',
    architectureSummary:
      'When cellular networks are congested or unavailable in Guyana’s interior, coastal waters, or large industrial plants, CTWT delivers licensed-grade DMR digital and analog VHF/UHF radio grids.',
    keyMetrics: [
      { value: 'Instant PTT', label: 'Sub-100 ms Group Voice Dispatch' },
      { value: 'AES / DMR', label: 'Encrypted Digital Clear Audio' },
      { value: 'IP68 Rugged', label: 'Submersible Shockproof Handsets' },
      { value: 'Repeater Link', label: 'Extended Site & Fleet Coverage' },
    ],
    tiersHeading: 'Two-Way Radio Hardware & Dispatch Infrastructure',
    tiersSubheading: 'Field-proven digital handsets, vehicle rigs, and repeater towers built for security forces, mining, logistics, and hospitality.',
    tiers: [
      {
        id: 'radio-handheld-dmr',
        name: 'Rugged Digital DMR VHF / UHF Portable Handset',
        tagline: 'IP68 waterproof push-to-talk handheld with AI noise suppression',
        idealFor: 'Security guards, warehouse crews, hotel ops & field technicians',
        imageSrc: withBaseUrl('/media/solutions/radio.webp'),
        visualCode: 'PTT-DMR68',
        highlights: ['IP68 Waterproof & MIL-STD-810H', '22+ Hour Li-Ion Shift Battery', 'Digital + Analog Dual Mode'],
        specs: [
          { label: 'Frequency Bands', value: 'VHF (136–174 MHz Outdoors/Interior) or UHF (400–470 MHz Urban/In-Building)' },
          { label: 'RF Output Power', value: '5 W VHF / 4 W UHF High-Penetration Digital TDMA (2-Slot DMR)' },
          { label: 'Ruggedness', value: 'IP68 Submersible + MIL-STD-810H Drop, Shock & Vibration Certified' },
          { label: 'Safety Features', value: 'Dedicated Orange Emergency SOS Button, Lone-Worker & Man-Down Tilt Alert' },
        ],
      },
      {
        id: 'radio-mobile-fleet',
        name: 'High-Power 45W / 50W Vehicle & Base Transceiver',
        tagline: 'Dash-mounted fleet & control-room radio with GPS telemetry',
        idealFor: 'Mining trucks, security patrol vehicles, ambulances & marine vessels',
        imageSrc: withBaseUrl('/media/tiers/mob-50w.webp'),
        visualCode: 'MOB-50W',
        highlights: ['50 W VHF / 45 W UHF Output', 'Integrated GPS Fleet Tracking', 'Heavy-Duty Palm Microphone'],
        specs: [
          { label: 'Transmit Power', value: 'Up to 50 W Continuous Duty with Extruded Aluminum Heatsink Chassis' },
          { label: 'Fleet Telemetry', value: 'Built-in GNSS Sends Live Vehicle Coordinates Over DMR Data Channel' },
          { label: 'Antenna System', value: 'Tuned Quarter-Wave / High-Gain Whip + Low-Loss Coax Roof/Mast Kit' },
          { label: 'Power Input', value: '13.6V DC Ignition-Sensed Vehicle Supply or Desktop 110/220V Base Cabinet' },
        ],
      },
      {
        id: 'radio-repeater-ip',
        name: '100% Duty-Cycle Base Repeater & IP Multi-Site Link',
        tagline: 'Doubles channel capacity and bridges Georgetown HQ to interior camps over Starlink/IP',
        idealFor: 'Wide-area security companies, mines, ports & multi-site enterprises',
        imageSrc: withBaseUrl('/media/tiers/rpt-ip100.webp'),
        visualCode: 'RPT-IP100',
        highlights: ['50 W 100% Continuous Duty', 'IP Site-Connect Over Starlink', '2 Simultaneous Voice Channels'],
        specs: [
          { label: 'Architecture', value: '1U/2U 19" Rackmount Digital DMR Tier-II Repeater + Duplexer Cavity Filter' },
          { label: 'IP Site Connect', value: 'Links Remote Interior Repeaters to Georgetown Dispatch Over Starlink or Fiber' },
          { label: 'Backup Power', value: 'Automatic AC-to-12V/24V Battery Float Failover During Outages' },
          { label: 'Dispatch Console', value: 'PC Dispatch Software with Voice Recording, All-Call & Remote Radio Stun/Kill' },
        ],
      },
    ],
    comparisonHeaders: ['IP68 Portable', '50W Fleet/Base', 'IP Base Repeater', 'Dispatch Console'],
    comparisonRows: [
      { feature: 'Transmit Power', values: ['4 W / 5 W Handheld', '45 W / 50 W Mobile', '50 W 100% Duty Cycle', 'IP / Base Gateway'] },
      { feature: 'Coverage Role', values: ['On-Foot Personnel', 'Vehicles & Guard Desks', 'Tower / Roof Area Boost', 'Nationwide HQ Command'] },
      { feature: 'Encryption & Stun', values: ['Digital Encryption + Kill', 'Digital Encryption + GPS', 'Dual-Slot TDMA Relay', 'Remote Disable Lost Unit'] },
      { feature: 'Starlink Ready', values: ['Via Local Repeater', 'Via Local Repeater', 'Direct IP Site-Connect', 'Talk HQ-to-Mine Live'] },
    ],
    deployments: [
      {
        sector: 'Private Security Firms & Patrol Fleets',
        description: 'Instant group dispatch, SOS panic alerts, GPS vehicle visibility, and remote kill-switch if a handset is lost.',
        deliverables: ['Encrypted Talkgroups', 'Central Dispatch Recording', 'High-Gain Base Mast Antenna'],
      },
      {
        sector: 'Interior Mining, Forestry & Marine Logistics',
        description: 'Bridges pit-to-camp VHF radio networks back to Georgetown management via Starlink IP Site-Connect.',
        deliverables: ['Weatherproof Tower Repeater', '50W Truck Transceivers', 'HQ-to-Interior Roaming PTT'],
      },
      {
        sector: 'Hotels, Malls, Events & Warehouses',
        description: 'Discreet earpiece UHF digital radios delivering crystal-clear coordination through concrete floors without static.',
        deliverables: ['UHF In-Building Penetration', '6-Bay Rapid Gang Chargers', 'Departmental Channel Isolation'],
      },
    ],
    workflowSteps: [
      { title: 'RF Propagation & Band Engineering', detail: 'Selecting VHF vs UHF, antenna mast elevation, and repeater coverage footprint.' },
      { title: 'Codeplug Programming & Mast Installation', detail: 'Custom encrypted talkgroups, SWR-tuned coaxial masts, duplexer tuning, and fleet installs.' },
      { title: 'Dispatch Testing & Battery Fleet Handover', detail: 'Dead-spot walk testing, emergency SOS verification, and multi-bay charging station setup.' },
    ],
  },
};

const LOCALIZED_META: Record<
  Exclude<Locale, 'en'>,
  Record<SolutionSlug, { navLabel: string; title: string; lead: string }>
> = {
  es: {
    starlink: {
      navLabel: 'Starlink Satelital',
      title: 'Conectividad Satelital Starlink de Órbita Baja',
      lead: 'Internet satelital LEO de alta velocidad y baja latencia diseñado, montado e integrado para hogares, empresas, minería, flotas marítimas y respaldo SD-WAN en Guyana.',
    },
    cctv: {
      navLabel: 'Videovigilancia CCTV',
      title: 'Videovigilancia IP 4K e Inteligencia Visual',
      lead: 'Cámaras IP Ultra-HD con visión nocturna a color, analítica perimetral IA y servidores NVR cifrados para visibilidad continua.',
    },
    networking: {
      navLabel: 'Redes y Fibra',
      title: 'Redes Corporativas, Cableado Estructurado y Fibra',
      lead: 'Switching de alta disponibilidad, fibra óptica fusionada, cableado certificado Cat6A y firewalls SD-WAN.',
    },
    'air-conditioning': {
      navLabel: 'Climatización HVAC',
      title: 'Aire Acondicionado de Precisión y HVAC Comercial',
      lead: 'Sistemas Inverter, VRF multizona y enfriamiento redundante 24/7 para cuartos de servidores con respaldo local.',
    },
    'automatic-doors': {
      navLabel: 'Puertas Automáticas',
      title: 'Puertas Automáticas Inteligentes y Automatización de Accesos',
      lead: 'Operadores corredizos comerciales sin contacto, sensores radar duales y barreras vehiculares de tráfico intenso.',
    },
    'access-control': {
      navLabel: 'Control de Acceso',
      title: 'Control de Acceso Biométrico y Electrónico',
      lead: 'Terminales faciales anti-suplantación, cerraduras electromagnéticas monitoreadas, molinetes y auditoría centralizada.',
    },
    pbx: {
      navLabel: 'Telefonía IP PBX',
      title: 'Telefonía IP PBX en Nube y Local',
      lead: 'Comunicaciones unificadas de voz HD, consolas ejecutivas, IVR multinivel y extensiones móviles sin costo entre sedes.',
    },
    wifi: {
      navLabel: 'Gestión WiFi',
      title: 'Gestión WiFi Empresarial de Alta Densidad',
      lead: 'Puntos de acceso Wi-Fi 6 / Wi-Fi 7, enlaces inalámbricos edificio a edificio y portales cautivos administrados en nube.',
    },
    'time-attendance': {
      navLabel: 'Control de Asistencia',
      title: 'Control Biométrico de Asistencia y Turnos',
      lead: 'Terminales sin contacto de rostro, palma y huella sincronizadas en tiempo real con turnos, horas extra y nómina.',
    },
    radio: {
      navLabel: 'Radiocomunicación',
      title: 'Sistemas de Radio Digital Táctica VHF / UHF',
      lead: 'Radios portátiles IP68, equipos móviles de 50W, repetidoras IP sobre Starlink y consolas de despacho instantáneo.',
    },
  },
  fr: {
    starlink: {
      navLabel: 'Starlink Satellite',
      title: 'Connectivité Satellite Starlink en Orbite Basse',
      lead: 'Haut débit satellite LEO à faible latence dimensionné et intégré pour résidences, entreprises, camps miniers et navires.',
    },
    cctv: {
      navLabel: 'Vidéosurveillance CCTV',
      title: 'Vidéosurveillance IP 4K & Intelligence Visuelle',
      lead: 'Optiques IP Ultra-HD, vision nocturne couleur, analytique IA périmétrique et enregistreurs NVR chiffrés.',
    },
    networking: {
      navLabel: 'Réseaux & Fibre',
      title: 'Réseaux Corporatifs, Câblage Structuré & Fibre Optique',
      lead: 'Commutation haute disponibilité, fibre optique, câblage Cat6A certifié et passerelles de sécurité SD-WAN.',
    },
    'air-conditioning': {
      navLabel: 'Climatisation HVAC',
      title: 'Climatisation de Précision & Génie Climatique Commercial',
      lead: 'Systèmes Inverter, VRF multizones et refroidissement redondant 24/7 pour salles serveurs.',
    },
    'automatic-doors': {
      navLabel: 'Portes Automatiques',
      title: 'Portes Automatiques Intelligentes & Accès Motorisés',
      lead: 'Opérateurs coulissants sans contact, radars double sécurité et barrières automatisées haute endurance.',
    },
    'access-control': {
      navLabel: "Contrôle d'Accès",
      title: "Contrôle d'Accès Biométrique & Électronique",
      lead: "Terminaux faciaux, serrures électromagnétiques, tourniquets optiques et journal d'audit centralisé.",
    },
    pbx: {
      navLabel: 'Téléphonie IP PBX',
      title: 'Téléphonie IP PBX Cloud & Sur Site',
      lead: 'Communications vocales unifiées HD, postes exécutifs, serveurs vocaux IVR et extensions mobiles.',
    },
    wifi: {
      navLabel: 'Gestion WiFi',
      title: 'Gestion WiFi Entreprise Haute Densité',
      lead: "Points d'accès Wi-Fi 6 / Wi-Fi 7, ponts sans fil inter-bâtiments et portails invités gérés dans le cloud.",
    },
    'time-attendance': {
      navLabel: 'Temps & Présence',
      title: 'Gestion Biométrique du Temps & Présence',
      lead: 'Terminaux sans contact visage et empreinte synchronisés avec les plannings, heures supplémentaires et la paie.',
    },
    radio: {
      navLabel: 'Radiocommunication',
      title: 'Systèmes Radio Numériques VHF / UHF',
      lead: 'Portatifs IP68, mobiles 50W, répéteurs IP reliés par Starlink et consoles de répartition instantanée.',
    },
  },
  pt: {
    starlink: {
      navLabel: 'Starlink Satelital',
      title: 'Conectividade Satelital Starlink de Órbita Baixa',
      lead: 'Banda larga LEO de alta velocidade e baixa latência projetada e integrada para residências, empresas, mineração e frotas marítimas.',
    },
    cctv: {
      navLabel: 'Monitoramento CFTV',
      title: 'Monitoramento IP 4K & Inteligência Visual',
      lead: 'Câmeras IP Ultra-HD com visão noturna colorida, analítica perimetral por IA e gravadores NVR criptografados.',
    },
    networking: {
      navLabel: 'Redes & Fibra',
      title: 'Redes Corporativas, Cabeamento Estruturado & Fibra',
      lead: 'Switches gerenciáveis de alta disponibilidade, fibra óptica, cabeamento Cat6A e segurança SD-WAN.',
    },
    'air-conditioning': {
      navLabel: 'Ar-Condicionado',
      title: 'Ar-Condicionado de Precisão & Climatização Comercial',
      lead: 'Sistemas Inverter, VRF multizona e refrigeração redundante 24/7 para salas de servidores com suporte local.',
    },
    'automatic-doors': {
      navLabel: 'Portas Automáticas',
      title: 'Portas Automáticas Inteligentes & Automação de Entradas',
      lead: 'Portas deslizantes comerciais sem contato, sensores de radar duplo e cancelas automatizadas.',
    },
    'access-control': {
      navLabel: 'Controle de Acesso',
      title: 'Controle de Acesso Biométrico & Eletrônico',
      lead: 'Leitores faciais antifraude, fechaduras eletromagnéticas, catracas ópticas e auditoria centralizada.',
    },
    pbx: {
      navLabel: 'Telefonia IP PBX',
      title: 'Telefonia IP PBX em Nuvem & Local',
      lead: 'Comunicação unificada de voz HD, terminais executivos, URA multinível e ramais móveis corporativos.',
    },
    wifi: {
      navLabel: 'Gestão de WiFi',
      title: 'Gestão de WiFi Corporativo de Alta Densidade',
      lead: 'Access points Wi-Fi 6 / Wi-Fi 7, enlaces ponto a ponto entre prédios e portal de visitantes em nuvem.',
    },
    'time-attendance': {
      navLabel: 'Controle de Ponto',
      title: 'Controle Biométrico de Ponto & Jornadas',
      lead: 'Terminais sem contato por reconhecimento facial e digital integrados a escalas, horas extras e folha.',
    },
    radio: {
      navLabel: 'Radiocomunicação',
      title: 'Sistemas de Rádio Digital VHF / UHF',
      lead: 'Rádios portáteis IP68, estações móveis 50W, repetidoras IP via Starlink e centrais de despacho.',
    },
  },
  zh: {
    starlink: {
      navLabel: 'Starlink 卫星通信',
      title: 'Starlink 低轨高速卫星互联网全系方案',
      lead: '面向家庭、企业双链路容灾、内陆矿区营地及海事船队的低延迟低轨卫星宽带工程部署与网络集成。',
    },
    cctv: {
      navLabel: 'CCTV 智能监控',
      title: '4K IP 视频监控与 AI 视觉安防系统',
      lead: '超高清全彩夜视摄像矩阵、周界 AI 行为分析与 RAID 加密网络录像中心。',
    },
    networking: {
      navLabel: '企业网络与光纤',
      title: '企业级核心网络、结构化布线与光纤骨干',
      lead: '万兆光纤聚合交换、六类屏蔽认证布线、机柜动环供电与多链路 SD-WAN 安全网关。',
    },
    'air-conditioning': {
      navLabel: '精密与商用空调',
      title: '商用中央空调与机房精密恒温制冷',
      lead: '高效变频分体空调、VRF 多联机系统及 24/7 机房双机冗余精密制冷工程与原厂维保。',
    },
    'automatic-doors': {
      navLabel: '智能自动门',
      title: '商用智能自动门与通行自动化系统',
      lead: '无刷静音重型自动平移门、微波防夹安全雷达及园区车牌识别自动道闸。',
    },
    'access-control': {
      navLabel: '生物识别门禁',
      title: '多模态生物识别门禁与通道控制',
      lead: '双目活体人脸终端、高强度电磁锁、不锈钢速通闸机与全流程实时安全审计。',
    },
    pbx: {
      navLabel: 'IP PBX 语音通信',
      title: '云端与本地混合 IP PBX 企业总机',
      lead: '高清触屏行政话机、多级自动语音导航、跨分支免费内线通话与手机软电话分机。',
    },
    wifi: {
      navLabel: '企业 WiFi 管理',
      title: '高密度企业级托管 WiFi 与无线网桥',
      lead: 'Wi-Fi 6 / Wi-Fi 7 吸顶阵列、IP67 户外园区覆盖、跨楼宇千兆无线网桥与云端访客门户。',
    },
    'time-attendance': {
      navLabel: '智能考勤系统',
      title: '无接触生物识别考勤与排班管理平台',
      lead: '活体人脸与掌静脉考勤终端，多门店实时云同步，自动核算跨夜班次、加班与薪资报表。',
    },
    radio: {
      navLabel: 'VHF/UHF 对讲系统',
      title: 'VHF / UHF 数字专网无线电对讲与调度',
      lead: 'IP68 三防数字手持台、50W 车载电台、基于 Starlink 互联的异地中继台与指挥调度中心。',
    },
  },
};

export interface SolutionPageUIStrings {
  backToHome: string;
  requestDeployment: string;
  compareSpecsAnchor: string;
  comparisonHeading: string;
  comparisonFeatureCol: string;
  deploymentsHeading: string;
  workflowHeading: string;
  exploreOtherSolutions: string;
  allTenMenuSubtitle: string;
  viewFullSpecsCta: string;
  consultBannerTitle: string;
  consultBannerBody: string;
  consultBannerPhoneLabel: string;
}

export const SOLUTION_PAGE_UI: Record<Locale, SolutionPageUIStrings> = {
  en: {
    backToHome: 'Back to Overview',
    requestDeployment: 'Schedule Engineering Assessment',
    compareSpecsAnchor: 'Compare Hardware Matrix',
    comparisonHeading: 'Side-by-Side Technical Comparison Matrix',
    comparisonFeatureCol: 'Specification',
    deploymentsHeading: 'Engineered Deployment Environments',
    workflowHeading: 'CTWT Turnkey Integration Methodology',
    exploreOtherSolutions: 'Switch to Another CTWT Solution',
    allTenMenuSubtitle: 'Complete Enterprise & Residential Portfolio — Select any solution for full hardware specs',
    viewFullSpecsCta: 'Explore Hardware Sets & Full Specs',
    consultBannerTitle: 'Need a Custom Bill of Materials or Site Survey?',
    consultBannerBody:
      'Our Georgetown engineering team sizes hardware, mounts, power backup, and network integration tailored to your exact site.',
    consultBannerPhoneLabel: 'Call Georgetown HQ: +592 227-4247',
  },
  fr: {
    backToHome: "Retour à l'accueil",
    requestDeployment: 'Planifier une étude technique',
    compareSpecsAnchor: 'Comparer les modèles',
    comparisonHeading: 'Matrice Comparative des Spécifications Techniques',
    comparisonFeatureCol: 'Caractéristique',
    deploymentsHeading: 'Environnements de Déploiement',
    workflowHeading: "Méthodologie d'Intégration Clé en Main CTWT",
    exploreOtherSolutions: 'Explorer une autre solution CTWT',
    allTenMenuSubtitle: 'Portefeuille complet — Cliquez sur une solution pour voir les équipements et fiches techniques',
    viewFullSpecsCta: 'Voir les équipements & spécifications',
    consultBannerTitle: "Besoin d'un dimensionnement sur mesure ?",
    consultBannerBody:
      'Nos ingénieurs à Georgetown conçoivent le montage, la redondance électrique et le réseau adaptés à votre site.',
    consultBannerPhoneLabel: 'Siège Georgetown : +592 227-4247',
  },
  es: {
    backToHome: 'Volver al inicio',
    requestDeployment: 'Solicitar levantamiento técnico',
    compareSpecsAnchor: 'Comparar matriz de equipos',
    comparisonHeading: 'Matriz Comparativa de Especificaciones Técnicas',
    comparisonFeatureCol: 'Especificación',
    deploymentsHeading: 'Escenarios Reales de Despliegue',
    workflowHeading: 'Metodología de Integración Llave en Mano CTWT',
    exploreOtherSolutions: 'Cambiar a otra solución de CTWT',
    allTenMenuSubtitle: 'Portafolio completo de soluciones — Haz clic para abrir su página técnica y sets de hardware',
    viewFullSpecsCta: 'Ver sets de equipos y especificaciones',
    consultBannerTitle: '¿Necesitas una cotización o inspección técnica en sitio?',
    consultBannerBody:
      'Nuestro equipo de ingeniería en Georgetown dimensiona equipos, herrajes, respaldo eléctrico e integración de red a medida.',
    consultBannerPhoneLabel: 'Central Georgetown: +592 227-4247',
  },
  pt: {
    backToHome: 'Voltar ao início',
    requestDeployment: 'Agendar vistoria técnica',
    compareSpecsAnchor: 'Comparar matriz de hardware',
    comparisonHeading: 'Matriz Comparativa de Especificações Técnicas',
    comparisonFeatureCol: 'Especificação',
    deploymentsHeading: 'Ambientes de Implantação',
    workflowHeading: 'Metodologia de Integração Turnkey CTWT',
    exploreOtherSolutions: 'Explorar outra solução CTWT',
    allTenMenuSubtitle: 'Portfólio completo — Selecione qualquer solução para ver os kits e especificações completas',
    viewFullSpecsCta: 'Ver kits de hardware e especificações',
    consultBannerTitle: 'Precisa de um projeto sob medida ou vistoria local?',
    consultBannerBody:
      'Nossa equipe de engenharia em Georgetown dimensiona equipamentos, suportes, energia e integração de rede para sua operação.',
    consultBannerPhoneLabel: 'Matriz Georgetown: +592 227-4247',
  },
  zh: {
    backToHome: '返回总览首页',
    requestDeployment: '预约现场工程勘测',
    compareSpecsAnchor: '对比硬件参数矩阵',
    comparisonHeading: '全系硬件技术参数横向对比',
    comparisonFeatureCol: '技术指标',
    deploymentsHeading: '典型行业部署场景',
    workflowHeading: 'CTWT 端到端交付标准流程',
    exploreOtherSolutions: '切换浏览其他科技解决方案',
    allTenMenuSubtitle: '完整解决方案矩阵 — 点击任意方案查看全套硬件型号与详细技术规格',
    viewFullSpecsCta: '查看全套硬件型号与技术规格',
    consultBannerTitle: '需要定制配置清单或现场勘测方案？',
    consultBannerBody: '乔治敦本地工程团队为您提供硬件选型、抗风安装支架、后备电源及企业网络容灾集成。',
    consultBannerPhoneLabel: '乔治敦总部热线：+592 227-4247',
  },
};

export function isSolutionSlug(value: string | null | undefined): value is SolutionSlug {
  if (!value) return false;
  return (ALL_SOLUTION_SLUGS as readonly string[]).includes(value);
}

export function getSolutionRouteHref(slug: SolutionSlug): string {
  return `#/solutions/${slug}`;
}

export function parseSolutionSlugFromHash(hash: string): SolutionSlug | null {
  const match = /^#\/solutions\/([a-z0-9-]+)$/i.exec(hash.trim());
  if (!match) return null;
  const candidate = match[1].toLowerCase();
  return isSolutionSlug(candidate) ? candidate : null;
}

export function getSolutionDetail(locale: Locale, slug: SolutionSlug): SolutionDetailEntry {
  const base = EN_CATALOG[slug];
  if (locale === 'en') return base;
  const override = LOCALIZED_META[locale][slug];
  return localizeSolutionDetail(base, locale, override);
}

export function getAllSolutionsForNav(
  locale: Locale
): Array<{ slug: SolutionSlug; label: string; href: string }> {
  return ALL_SOLUTION_SLUGS.map((slug) => {
    const detail = getSolutionDetail(locale, slug);
    return {
      slug,
      label: detail.navLabel,
      href: getSolutionRouteHref(slug),
    };
  });
}
