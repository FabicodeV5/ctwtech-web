import { withBaseUrl } from '../utils/assetUrl';
import type { SolutionStageKey } from '../motion/scrollVideoController';

export const SUPPORTED_LOCALES = ['en', 'fr', 'es', 'pt', 'zh'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  fr: 'FR',
  es: 'ES',
  pt: 'PT',
  zh: '中文',
};

export type SecondarySolutionKey = 'pbx' | 'wifi' | 'time-attendance' | 'radio';

export interface NavSolutionLink {
  key: SolutionStageKey;
  label: string;
  href: string;
}

export interface HeroSolutionCard {
  key: SolutionStageKey;
  title: string;
  summary: string;
  specs: [string, string, string];
  ctaLabel: string;
  href: string;
}

export interface SecondarySolutionCard {
  key: SecondarySolutionKey;
  title: string;
  summary: string;
  highlights: [string, string];
  imageSrc: string;
  imageAlt: string;
}

export interface TranslationDictionary {
  brandName: string;
  brandMotto: string;
  loadingStatus: string;
  nav: {
    home: string;
    solutions: string;
    promotions: string;
    catalogue: string;
    company: string;
    contact: string;
    speakUp: string;
    languageSelectorLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    solutionItems: NavSolutionLink[];
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    overviewCards: [string, string, string];
    scrollHint: string;
    videoAriaLabel: string;
    solutions: Record<SolutionStageKey, HeroSolutionCard>;
  };
  solutionsSection: {
    primaryHeading: string;
    primarySubheading: string;
    inquireLabel: string;
    secondaryHeading: string;
    secondarySubheading: string;
    secondaryItems: SecondarySolutionCard[];
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    brandName: 'C T Williams Technologies Inc.',
    brandMotto: 'Shaping the future today',
    loadingStatus: 'Loading content',
    nav: {
      home: 'Home',
      solutions: 'Our Solutions',
      promotions: 'Promotions',
      catalogue: 'Our Catalogue',
      company: 'Company',
      contact: 'Contact Us',
      speakUp: 'Speak Up',
      languageSelectorLabel: 'Select language',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      solutionItems: [
        { key: 'starlink', label: 'Starlink', href: '#starlink' },
        { key: 'cctv', label: 'CCTV', href: '#cctv' },
        { key: 'networking', label: 'Networking', href: '#networking' },
        { key: 'air-conditioning', label: 'Air Conditioning', href: '#air-conditioning' },
        { key: 'automatic-doors', label: 'Automatic Doors', href: '#automatic-doors' },
        { key: 'access-control', label: 'Access Control', href: '#access-control' },
      ],
    },
    hero: {
      headline: 'We provide Technological Solutions for your Home, Office & Business.',
      subheadline:
        'Integrated satellite connectivity, intelligent surveillance, enterprise networking, climate engineering, automated entrances, and biometric security built for continuous operations.',
      primaryCta: 'View our products and services',
      secondaryCta: 'Explore Specialized Systems',
      overviewCards: [
        'Low-Orbit Connectivity',
        'Intelligent Surveillance',
        'Biometric Perimeter Security',
      ],
      scrollHint: 'Scroll through every integrated technology layer',
      videoAriaLabel: 'Interactive scroll-driven showcase of CT Williams Technologies solutions',
      solutions: {
        starlink: {
          key: 'starlink',
          title: 'Starlink High-Throughput Connectivity',
          summary:
            'Low-latency satellite broadband engineered for remote operations, maritime fleets, interior sites, and redundant enterprise failover across Guyana.',
          specs: ['High-Speed Low-Earth Orbit', 'Remote & Maritime Links', 'Automatic WAN Failover'],
          ctaLabel: 'Explore Starlink deployments',
          href: '#starlink',
        },
        cctv: {
          key: 'cctv',
          title: 'IP CCTV & Visual Intelligence',
          summary:
            'High-definition IP surveillance grids with remote live monitoring, encrypted network recording, and perimeter analytics for commercial and residential assets.',
          specs: ['Ultra-HD Night Optics', 'Encrypted NVR Storage', 'Remote Multi-Site Viewing'],
          ctaLabel: 'Explore CCTV architecture',
          href: '#cctv',
        },
        networking: {
          key: 'networking',
          title: 'Enterprise Networking & Fiber',
          summary:
            'Structured fiber backbones, managed switching, and high-availability routing architected to eliminate bottlenecks and unplanned downtime.',
          specs: ['Structured Fiber & Cat6A', 'Managed Core Switching', 'Zero-Bottleneck Routing'],
          ctaLabel: 'Explore Networking solutions',
          href: '#networking',
        },
        'air-conditioning': {
          key: 'air-conditioning',
          title: 'Precision Air Conditioning Systems',
          summary:
            'VRF, commercial, residential, and split climate systems designed, installed, and maintained for optimal thermal efficiency and equipment longevity.',
          specs: ['VRF & Commercial HVAC', 'Server Room Cooling', 'Preventive Maintenance'],
          ctaLabel: 'Explore Air Conditioning',
          href: '#air-conditioning',
        },
        'automatic-doors': {
          key: 'automatic-doors',
          title: 'Smart Automatic Doors',
          summary:
            'Touchless commercial sliding and heavy-duty automated entrance systems engineered for smooth traffic flow, safety sensors, and architectural elegance.',
          specs: ['Motion & Radar Sensors', 'Heavy-Duty Glass Drives', 'Fail-Safe Emergency Release'],
          ctaLabel: 'Explore Automatic Doors',
          href: '#automatic-doors',
        },
        'access-control': {
          key: 'access-control',
          title: 'Biometric Access Control',
          summary:
            'Multi-factor biometric readers, smart electromagnetic locks, and centralized perimeter permissions protecting every entry point.',
          specs: ['Biometric & RFID Readers', 'Electromagnetic Smart Locks', 'Centralized Audit Trail'],
          ctaLabel: 'Explore Access Control',
          href: '#access-control',
        },
      },
    },
    solutionsSection: {
      primaryHeading: 'Core Technological Architecture',
      primarySubheading:
        'End-to-end engineering, installation, and local technical support tailored for residential, corporate, and industrial environments.',
      inquireLabel: 'Request system consultation',
      secondaryHeading: 'Specialized Communications & Workforce Systems',
      secondarySubheading:
        'Complementary enterprise platforms seamlessly integrated into your security and network backbone.',
      secondaryItems: [
        {
          key: 'pbx',
          title: 'Cloud & On-Premise PBX Telephony',
          summary:
            'Unified IP voice communications, executive desk consoles, automated attendants, and multi-branch call routing.',
          highlights: ['SIP Trunking & VoIP Consoles', 'Hybrid Cloud / On-Premise'],
          imageSrc: withBaseUrl('/media/solutions/pbx.webp'),
          imageAlt: 'Enterprise IP PBX desk telephone in a modern dark navy corporate office',
        },
        {
          key: 'wifi',
          title: 'Managed Enterprise WiFi',
          summary:
            'High-density wireless coverage with seamless roaming, guest captive portals, and centralized traffic telemetry.',
          highlights: ['Seamless Multi-Floor Roaming', 'Centralized Cloud Controller'],
          imageSrc: withBaseUrl('/media/solutions/wifi.webp'),
          imageAlt: 'Ceiling-mounted enterprise WiFi access point glowing with a cyan LED ring',
        },
        {
          key: 'time-attendance',
          title: 'Biometric Time Attendance',
          summary:
            'Touchless facial and fingerprint workforce terminals synchronized directly with payroll and shift scheduling.',
          highlights: ['Facial & Fingerprint Terminals', 'Automated Shift & Payroll Sync'],
          imageSrc: withBaseUrl('/media/solutions/time-attendance.webp'),
          imageAlt: 'Wall-mounted biometric facial recognition and fingerprint attendance terminal',
        },
        {
          key: 'radio',
          title: 'VHF / UHF Tactical Radio Systems',
          summary:
            'Long-range digital two-way radio transceivers, base repeaters, and dispatch consoles for field, mining, and security fleets.',
          highlights: ['Encrypted Digital VHF / UHF', 'Base Stations & Fleet Dispatch'],
          imageSrc: withBaseUrl('/media/solutions/radio.webp'),
          imageAlt: 'Rugged digital two-way radio handset inside a corporate dispatch center',
        },
      ],
    },
  },
  fr: {
    brandName: 'C T Williams Technologies Inc.',
    brandMotto: "Façonner l'avenir dès aujourd'hui",
    loadingStatus: 'Chargement du contenu',
    nav: {
      home: 'Accueil',
      solutions: 'Nos Solutions',
      promotions: 'Promotions',
      catalogue: 'Notre Catalogue',
      company: 'Entreprise',
      contact: 'Contactez-nous',
      speakUp: 'Éthique',
      languageSelectorLabel: 'Choisir la langue',
      openMenuLabel: 'Ouvrir le menu de navigation',
      closeMenuLabel: 'Fermer le menu de navigation',
      solutionItems: [
        { key: 'starlink', label: 'Starlink', href: '#starlink' },
        { key: 'cctv', label: 'Vidéosurveillance CCTV', href: '#cctv' },
        { key: 'networking', label: 'Réseaux', href: '#networking' },
        { key: 'air-conditioning', label: 'Climatisation', href: '#air-conditioning' },
        { key: 'automatic-doors', label: 'Portes Automatiques', href: '#automatic-doors' },
        { key: 'access-control', label: "Contrôle d'Accès", href: '#access-control' },
      ],
    },
    hero: {
      headline: 'Nous fournissons des solutions technologiques pour votre maison, bureau et entreprise.',
      subheadline:
        'Connectivité satellite, vidéosurveillance intelligente, réseaux critiques, climatisation, portes automatisées et sécurité biométrique conçus pour la continuité.',
      primaryCta: 'Voir nos produits et services',
      secondaryCta: 'Explorer les systèmes spécialisés',
      overviewCards: [
        'Connectivité Orbite Basse',
        'Surveillance Intelligente',
        'Sécurité Biométrique',
      ],
      scrollHint: 'Faites défiler chaque solution technologique',
      videoAriaLabel: 'Vitrine interactive des solutions CT Williams Technologies pilotée par le défilement',
      solutions: {
        starlink: {
          key: 'starlink',
          title: 'Connectivité Satellite Starlink',
          summary:
            'Haut débit par satellite à faible latence pour les sites isolés, opérations maritimes et la redondance réseau des entreprises.',
          specs: ['Orbite Basse Haute Vitesse', 'Sites Isolés & Maritimes', 'Basculement WAN Automatique'],
          ctaLabel: 'Découvrir Starlink',
          href: '#starlink',
        },
        cctv: {
          key: 'cctv',
          title: 'Vidéosurveillance IP & CCTV',
          summary:
            'Systèmes de caméras IP haute définition avec supervision à distance, stockage chiffré et protection périmétrique continue.',
          specs: ['Optique Nocturne Ultra-HD', 'Enregistrement NVR Chiffré', 'Supervision Multi-Sites'],
          ctaLabel: 'Découvrir la vidéosurveillance',
          href: '#cctv',
        },
        networking: {
          key: 'networking',
          title: 'Réseaux Corporatifs & Fibre',
          summary:
            'Infrastructures fibre optique, commutation gérée et routage haute disponibilité conçus pour éliminer toute interruption.',
          specs: ['Fibre & Câblage Structuré', 'Commutation Cœur Gérée', 'Routage Haute Disponibilité'],
          ctaLabel: 'Découvrir nos réseaux',
          href: '#networking',
        },
        'air-conditioning': {
          key: 'air-conditioning',
          title: 'Systèmes de Climatisation',
          summary:
            'Conception, installation et maintenance de systèmes VRF, commerciaux et résidentiels à haute efficacité énergétique.',
          specs: ['Climatisation VRF & Split', 'Refroidissement Salles Serveurs', 'Maintenance Préventive'],
          ctaLabel: 'Découvrir la climatisation',
          href: '#air-conditioning',
        },
        'automatic-doors': {
          key: 'automatic-doors',
          title: 'Portes Automatiques Intelligentes',
          summary:
            'Entrées coulissantes sans contact dotées de capteurs de sécurité avancés et de motorisations haute endurance.',
          specs: ['Capteurs Radar & Mouvement', 'Motorisation Silencieuse', 'Déverrouillage Sécurisé'],
          ctaLabel: 'Découvrir les portes automatiques',
          href: '#automatic-doors',
        },
        'access-control': {
          key: 'access-control',
          title: "Contrôle d'Accès Biométrique",
          summary:
            'Terminaux biométriques, serrures électromagnétiques et gestion centralisée des autorisations pour sécuriser chaque accès.',
          specs: ['Lecteurs Biométriques & RFID', 'Serrures Électromagnétiques', "Journal d'Audit Centralisé"],
          ctaLabel: "Découvrir le contrôle d'accès",
          href: '#access-control',
        },
      },
    },
    solutionsSection: {
      primaryHeading: 'Architecture Technologique Fondamentale',
      primarySubheading:
        'Ingénierie complète, déploiement sur site et support technique local pour résidences, bureaux et sites industriels.',
      inquireLabel: 'Demander une consultation',
      secondaryHeading: 'Communications Spécialisées & Gestion des Équipes',
      secondarySubheading:
        'Plateformes professionnelles complémentaires intégrées directement à votre infrastructure réseau et sécurité.',
      secondaryItems: [
        {
          key: 'pbx',
          title: 'Téléphonie IP PBX Cloud & Sur Site',
          summary:
            'Communications vocales unifiées, postes exécutifs HD, standards automatisés et routage multi-agences.',
          highlights: ['Trunks SIP & Postes VoIP', 'Architecture Hybride Cloud'],
          imageSrc: withBaseUrl('/media/solutions/pbx.webp'),
          imageAlt: 'Téléphone IP PBX professionnel dans un bureau moderne bleu nuit',
        },
        {
          key: 'wifi',
          title: 'Gestion WiFi Entreprise',
          summary:
            'Couverture sans fil haute densité avec itinérance transparente, portails invités sécurisés et télémétrie centralisée.',
          highlights: ['Itinérance Multi-Étages', 'Contrôleur Cloud Centralisé'],
          imageSrc: withBaseUrl('/media/solutions/wifi.webp'),
          imageAlt: "Point d'accès WiFi professionnel au plafond avec anneau LED cyan",
        },
        {
          key: 'time-attendance',
          title: 'Gestion Biométrique du Temps & Présence',
          summary:
            'Terminaux sans contact à reconnaissance faciale et empreinte digitale synchronisés avec la paie et les plannings.',
          highlights: ['Reconnaissance Faciale & Empreinte', 'Synchronisation Paie & Horaires'],
          imageSrc: withBaseUrl('/media/solutions/time-attendance.webp'),
          imageAlt: 'Terminal mural biométrique de pointage et présence',
        },
        {
          key: 'radio',
          title: 'Systèmes Radio VHF / UHF',
          summary:
            'Émetteurs-récepteurs numériques longue portée, répéteurs et consoles de répartition pour équipes terrain et sécurité.',
          highlights: ['Radio Numérique Chiffrée VHF/UHF', 'Stations de Base & Flottes'],
          imageSrc: withBaseUrl('/media/solutions/radio.webp'),
          imageAlt: 'Radio numérique bidirectionnelle dans un centre de contrôle',
        },
      ],
    },
  },
  es: {
    brandName: 'C T Williams Technologies Inc.',
    brandMotto: 'Construyendo el futuro hoy',
    loadingStatus: 'Cargando contenido',
    nav: {
      home: 'Inicio',
      solutions: 'Soluciones',
      promotions: 'Promociones',
      catalogue: 'Catálogo',
      company: 'Empresa',
      contact: 'Contacto',
      speakUp: 'Ética',
      languageSelectorLabel: 'Seleccionar idioma',
      openMenuLabel: 'Abrir menú de navegación',
      closeMenuLabel: 'Cerrar menú de navegación',
      solutionItems: [
        { key: 'starlink', label: 'Starlink', href: '#starlink' },
        { key: 'cctv', label: 'CCTV', href: '#cctv' },
        { key: 'networking', label: 'Redes', href: '#networking' },
        { key: 'air-conditioning', label: 'Climatización', href: '#air-conditioning' },
        { key: 'automatic-doors', label: 'Puertas Automáticas', href: '#automatic-doors' },
        { key: 'access-control', label: 'Control de Acceso', href: '#access-control' },
      ],
    },
    hero: {
      headline: 'Brindamos soluciones tecnológicas para su hogar, oficina y empresa.',
      subheadline:
        'Conectividad satelital Starlink, videovigilancia inteligente, redes corporativas, climatización de precisión, puertas automáticas y control biométrico diseñados para operar sin pausas.',
      primaryCta: 'Ver nuestros productos y servicios',
      secondaryCta: 'Explorar sistemas especializados',
      overviewCards: [
        'Conectividad Satelital',
        'Videovigilancia IP',
        'Seguridad Biométrica',
      ],
      scrollHint: 'Desplaza para recorrer cada solución tecnológica',
      videoAriaLabel: 'Recorrido visual interactivo controlado por scroll de CT Williams Technologies',
      solutions: {
        starlink: {
          key: 'starlink',
          title: 'Conectividad Satelital Starlink',
          summary:
            'Internet satelital de baja latencia y alto rendimiento para zonas remotas, operaciones marítimas, minería y respaldo empresarial continuo.',
          specs: ['Órbita Baja Alta Velocidad', 'Cobertura Remota y Marítima', 'Respaldo WAN Automático'],
          ctaLabel: 'Explorar soluciones Starlink',
          href: '#starlink',
        },
        cctv: {
          key: 'cctv',
          title: 'Videovigilancia IP y CCTV',
          summary:
            'Redes de cámaras IP de ultra alta definición con monitoreo remoto en tiempo real, grabación cifrada y analítica perimetral.',
          specs: ['Visión Nocturna Ultra-HD', 'Grabación NVR Cifrada', 'Monitoreo Multi-Sede'],
          ctaLabel: 'Explorar sistemas CCTV',
          href: '#cctv',
        },
        networking: {
          key: 'networking',
          title: 'Redes Corporativas y Fibra',
          summary:
            'Cableado estructurado, fibra óptica y switching administrado diseñados para máxima estabilidad y cero cuellos de botella.',
          specs: ['Fibra Óptica y Cat6A', 'Switching Core Administrado', 'Arquitectura Cero Cuellos'],
          ctaLabel: 'Explorar infraestructura de redes',
          href: '#networking',
        },
        'air-conditioning': {
          key: 'air-conditioning',
          title: 'Aire Acondicionado de Precisión',
          summary:
            'Diseño, instalación y mantenimiento de unidades VRF, comerciales, residenciales y split con soporte técnico y repuestos garantizados.',
          specs: ['Sistemas VRF y Comerciales', 'Climatización de Servidores', 'Mantenimiento Preventivo'],
          ctaLabel: 'Explorar climatización',
          href: '#air-conditioning',
        },
        'automatic-doors': {
          key: 'automatic-doors',
          title: 'Puertas Automáticas Inteligentes',
          summary:
            'Sistemas automatizados de acceso corredizo sin contacto con sensores de presencia de alta precisión para comercios y corporativos.',
          specs: ['Sensores Radar de Movimiento', 'Motores de Tráfico Intenso', 'Apertura Segura de Emergencia'],
          ctaLabel: 'Explorar puertas automáticas',
          href: '#automatic-doors',
        },
        'access-control': {
          key: 'access-control',
          title: 'Control de Acceso Biométrico',
          summary:
            'Lectores biométricos multifactor, cerraduras electromagnéticas y permisos centralizados para blindar cada acceso.',
          specs: ['Lectores Biométricos y RFID', 'Cerraduras Electromagnéticas', 'Trazabilidad Centralizada'],
          ctaLabel: 'Explorar control de acceso',
          href: '#access-control',
        },
      },
    },
    solutionsSection: {
      primaryHeading: 'Arquitectura Tecnológica Principal',
      primarySubheading:
        'Ingeniería integral, instalación certificada y soporte técnico local para entornos residenciales, corporativos e industriales.',
      inquireLabel: 'Solicitar asesoría técnica',
      secondaryHeading: 'Comunicaciones Especializadas y Gestión Operativa',
      secondarySubheading:
        'Sistemas empresariales complementarios integrados de forma nativa a su red de datos y seguridad.',
      secondaryItems: [
        {
          key: 'pbx',
          title: 'Telefonía IP PBX en Nube y Local',
          summary:
            'Comunicaciones unificadas de voz IP, consolas ejecutivas de escritorio, operadora automática y enrutamiento multisucursal.',
          highlights: ['Troncales SIP y Consolas VoIP', 'Despliegue Híbrido o en Nube'],
          imageSrc: withBaseUrl('/media/solutions/pbx.webp'),
          imageAlt: 'Teléfono empresarial IP PBX sobre escritorio oscuro con iluminación cian',
        },
        {
          key: 'wifi',
          title: 'Gestión WiFi Empresarial',
          summary:
            'Cobertura inalámbrica de alta densidad con roaming continuo entre pisos, portales cautivos y telemetría centralizada.',
          highlights: ['Roaming Continuo Multi-Nivel', 'Controlador Central en Nube'],
          imageSrc: withBaseUrl('/media/solutions/wifi.webp'),
          imageAlt: 'Punto de acceso WiFi empresarial en techo con anillo LED cian',
        },
        {
          key: 'time-attendance',
          title: 'Control Biométrico de Asistencia',
          summary:
            'Terminales sin contacto de reconocimiento facial y huella digital sincronizadas con turnos laborales y nómina.',
          highlights: ['Reconocimiento Facial y Huella', 'Sincronización de Turnos y Nómina'],
          imageSrc: withBaseUrl('/media/solutions/time-attendance.webp'),
          imageAlt: 'Terminal biométrico mural de asistencia y control horario',
        },
        {
          key: 'radio',
          title: 'Radiocomunicación Táctica VHF / UHF',
          summary:
            'Radios digitales bidireccionales de largo alcance, repetidoras base y consolas de despacho para flotas, minería y seguridad.',
          highlights: ['Radio Digital Cifrada VHF / UHF', 'Estaciones Base y Despacho'],
          imageSrc: withBaseUrl('/media/solutions/radio.webp'),
          imageAlt: 'Radio digital bidireccional en centro de despacho corporativo',
        },
      ],
    },
  },
  pt: {
    brandName: 'C T Williams Technologies Inc.',
    brandMotto: 'Moldando o futuro hoje',
    loadingStatus: 'Carregando conteúdo',
    nav: {
      home: 'Início',
      solutions: 'Nossas Soluções',
      promotions: 'Promoções',
      catalogue: 'Nosso Catálogo',
      company: 'Empresa',
      contact: 'Contato',
      speakUp: 'Ética',
      languageSelectorLabel: 'Selecionar idioma',
      openMenuLabel: 'Abrir menu de navegação',
      closeMenuLabel: 'Fechar menu de navegação',
      solutionItems: [
        { key: 'starlink', label: 'Starlink', href: '#starlink' },
        { key: 'cctv', label: 'CFTV', href: '#cctv' },
        { key: 'networking', label: 'Redes', href: '#networking' },
        { key: 'air-conditioning', label: 'Ar-Condicionado', href: '#air-conditioning' },
        { key: 'automatic-doors', label: 'Portas Automáticas', href: '#automatic-doors' },
        { key: 'access-control', label: 'Controle de Acesso', href: '#access-control' },
      ],
    },
    hero: {
      headline: 'Fornecemos soluções tecnológicas para sua casa, escritório e empresa.',
      subheadline:
        'Conectividade Starlink, monitoramento inteligente, redes corporativas, climatização de precisão, portas automáticas e controle biométrico para operações contínuas.',
      primaryCta: 'Ver nossos produtos e serviços',
      secondaryCta: 'Explorar sistemas especializados',
      overviewCards: [
        'Conectividade Satelital',
        'Monitoramento Inteligente',
        'Segurança Biométrica',
      ],
      scrollHint: 'Role para explorar cada solução tecnológica',
      videoAriaLabel: 'Vitrine interativa controlada por rolagem das soluções CT Williams Technologies',
      solutions: {
        starlink: {
          key: 'starlink',
          title: 'Conectividade Satelital Starlink',
          summary:
            'Banda larga via satélite de baixa latência para áreas remotas, operações marítimas e redundância corporativa.',
          specs: ['Órbita Baixa Alta Velocidade', 'Operações Remotas e Marítimas', 'Redundância WAN Automática'],
          ctaLabel: 'Explorar Starlink',
          href: '#starlink',
        },
        cctv: {
          key: 'cctv',
          title: 'Monitoramento IP e CFTV',
          summary:
            'Vigilância por vídeo IP de alta definição com visualização remota em tempo real e gravação criptografada.',
          specs: ['Visão Noturna Ultra-HD', 'Armazenamento NVR Seguro', 'Monitoramento Multi-Unidades'],
          ctaLabel: 'Explorar sistemas de CFTV',
          href: '#cctv',
        },
        networking: {
          key: 'networking',
          title: 'Redes Corporativas e Fibra',
          summary:
            'Infraestrutura em fibra óptica, switches gerenciáveis e roteamento de alta disponibilidade projetados para máxima performance.',
          specs: ['Fibra Óptica e Cat6A', 'Switching Core Gerenciado', 'Roteamento de Alta Performance'],
          ctaLabel: 'Explorar soluções de rede',
          href: '#networking',
        },
        'air-conditioning': {
          key: 'air-conditioning',
          title: 'Ar-Condicionado de Precisão',
          summary:
            'Projetos, instalação e manutenção de sistemas VRF, comerciais, residenciais e split com eficiência térmica superior.',
          specs: ['Sistemas VRF e Comerciais', 'Refrigeração para Data Centers', 'Manutenção Preventiva'],
          ctaLabel: 'Explorar climatização',
          href: '#air-conditioning',
        },
        'automatic-doors': {
          key: 'automatic-doors',
          title: 'Portas Automáticas Inteligentes',
          summary:
            'Entradas deslizantes automatizadas sem contato com sensores de segurança e acionamento silencioso de alto fluxo.',
          specs: ['Sensores de Movimento e Radar', 'Acionamento de Alto Tráfego', 'Destravamento de Emergência'],
          ctaLabel: 'Explorar portas automáticas',
          href: '#automatic-doors',
        },
        'access-control': {
          key: 'access-control',
          title: 'Controle de Acesso Biométrico',
          summary:
            'Terminais biométricos, fechaduras eletromagnéticas e auditoria centralizada para proteger cada acesso da sua organização.',
          specs: ['Leitores Biométricos e RFID', 'Fechaduras Eletromagnéticas', 'Auditoria Centralizada'],
          ctaLabel: 'Explorar controle de acesso',
          href: '#access-control',
        },
      },
    },
    solutionsSection: {
      primaryHeading: 'Arquitetura Tecnológica Principal',
      primarySubheading:
        'Engenharia completa, instalação especializada e suporte técnico local para ambientes residenciais, corporativos e industriais.',
      inquireLabel: 'Solicitar consultoria técnica',
      secondaryHeading: 'Comunicações Especializadas e Gestão Operacional',
      secondarySubheading:
        'Plataformas corporativas complementares integradas diretamente à sua infraestrutura de rede e segurança.',
      secondaryItems: [
        {
          key: 'pbx',
          title: 'Telefonia IP PBX em Nuvem e Local',
          summary:
            'Comunicações unificadas de voz IP, terminais executivos, atendimento automático e roteamento entre filiais.',
          highlights: ['Troncos SIP e Consoles VoIP', 'Arquitetura Híbrida ou Nuvem'],
          imageSrc: withBaseUrl('/media/solutions/pbx.webp'),
          imageAlt: 'Telefone IP PBX corporativo em escritório moderno azul-marinho',
        },
        {
          key: 'wifi',
          title: 'Gestão de WiFi Corporativo',
          summary:
            'Cobertura sem fio de alta densidade com roaming contínuo, portal de visitantes e telemetria centralizada.',
          highlights: ['Roaming Contínuo Multi-Andar', 'Controlador Central em Nuvem'],
          imageSrc: withBaseUrl('/media/solutions/wifi.webp'),
          imageAlt: 'Ponto de acesso WiFi corporativo no teto com anel LED ciano',
        },
        {
          key: 'time-attendance',
          title: 'Controle Biométrico de Ponto',
          summary:
            'Terminais sem contato por reconhecimento facial e digital sincronizados com escalas de trabalho e folha de pagamento.',
          highlights: ['Reconhecimento Facial e Digital', 'Sincronização de Escalas e Folha'],
          imageSrc: withBaseUrl('/media/solutions/time-attendance.webp'),
          imageAlt: 'Terminal biométrico de controle de ponto na parede',
        },
        {
          key: 'radio',
          title: 'Sistemas de Rádio VHF / UHF',
          summary:
            'Rádios digitais bidirecionais de longo alcance, repetidoras e centrais de despacho para frotas, mineração e segurança.',
          highlights: ['Rádio Digital Criptografado', 'Estações Base e Despacho'],
          imageSrc: withBaseUrl('/media/solutions/radio.webp'),
          imageAlt: 'Rádio comunicador digital em central de operações',
        },
      ],
    },
  },
  zh: {
    brandName: 'C T Williams Technologies Inc.',
    brandMotto: '今日塑造未来',
    loadingStatus: '正在加载内容',
    nav: {
      home: '首页',
      solutions: '解决方案',
      promotions: '优惠活动',
      catalogue: '产品目录',
      company: '关于公司',
      contact: '联系我们',
      speakUp: '监督',
      languageSelectorLabel: '选择语言',
      openMenuLabel: '打开导航菜单',
      closeMenuLabel: '关闭导航菜单',
      solutionItems: [
        { key: 'starlink', label: 'Starlink 卫星网络', href: '#starlink' },
        { key: 'cctv', label: 'CCTV 视频监控', href: '#cctv' },
        { key: 'networking', label: '企业网络架构', href: '#networking' },
        { key: 'air-conditioning', label: '精密空调系统', href: '#air-conditioning' },
        { key: 'automatic-doors', label: '智能自动门', href: '#automatic-doors' },
        { key: 'access-control', label: '生物识别门禁', href: '#access-control' },
      ],
    },
    hero: {
      headline: '为您的家庭、办公室与企业提供全方位科技解决方案。',
      subheadline:
        '融合 Starlink 低轨卫星通信、高清智能监控、企业级光纤网络、精密空调工程、智能自动门与生物识别门禁的可靠基础设施。',
      primaryCta: '查看我们的产品与服务',
      secondaryCta: '探索专业通信与管理系统',
      overviewCards: ['低轨卫星高速互联', '高清智能视觉安防', '生物识别门禁防护'],
      scrollHint: '向下滚动逐项探索核心科技方案',
      videoAriaLabel: '随滚动推进的 CT Williams Technologies 核心方案展示视频',
      solutions: {
        starlink: {
          key: 'starlink',
          title: 'Starlink 高速卫星通信',
          summary: '专为偏远矿区、海事船队与企业双链路冗余打造的低延迟低轨卫星宽带连接。',
          specs: ['低轨高速宽带接入', '偏远与海事全覆盖', '企业网络自动容灾切换'],
          ctaLabel: '了解 Starlink 方案',
          href: '#starlink',
        },
        cctv: {
          key: 'cctv',
          title: 'IP CCTV 智能视频监控',
          summary: '超高清夜视网络摄像矩阵，支持加密录像存储与多园区远程实时监控。',
          specs: ['超高清全彩夜视光学', '加密 NVR 安全存储', '跨区域远程集中监控'],
          ctaLabel: '了解 CCTV 监控架构',
          href: '#cctv',
        },
        networking: {
          key: 'networking',
          title: '企业级光纤与核心网络',
          summary: '结构化光纤骨干网、托管核心交换与高可用路由架构，彻底消除带宽瓶颈。',
          specs: ['光纤与六类结构化布线', '托管核心交换矩阵', '高可用零瓶颈路由'],
          ctaLabel: '了解企业网络方案',
          href: '#networking',
        },
        'air-conditioning': {
          key: 'air-conditioning',
          title: '商用与精密空调系统',
          summary: '提供 VRF 多联机、商业办公、机房恒温及住宅分体空调的设计、安装与预防性维保。',
          specs: ['VRF 商用中央空调', '机房精密恒温制冷', '原厂备件与定期维保'],
          ctaLabel: '了解空调制冷方案',
          href: '#air-conditioning',
        },
        'automatic-doors': {
          key: 'automatic-doors',
          title: '智能感应自动门系统',
          summary: '采用微波雷达与安全光幕的无接触自动平移门，兼顾高频通行效率与现代建筑美学。',
          specs: ['智能雷达防夹感应', '高负荷静音驱动电机', '断电应急安全开启'],
          ctaLabel: '了解智能自动门',
          href: '#automatic-doors',
        },
        'access-control': {
          key: 'access-control',
          title: '生物识别门禁控制',
          summary: '多因素生物识别终端、智能电磁锁与集中权限审计平台，守护每一道安全入口。',
          specs: ['生物识别与加密门禁卡', '高强度智能电磁锁', '全流程集中安全审计'],
          ctaLabel: '了解门禁控制方案',
          href: '#access-control',
        },
      },
    },
    solutionsSection: {
      primaryHeading: '核心科技基础设施架构',
      primarySubheading: '面向住宅、商业办公与工业园区的端到端方案设计、工程部署与本地技术运维。',
      inquireLabel: '预约方案技术咨询',
      secondaryHeading: '专业通信与智能考勤系统',
      secondarySubheading: '与您的企业核心网络及安防架构无缝融合的专业级扩展平台。',
      secondaryItems: [
        {
          key: 'pbx',
          title: '云端与本地 IP PBX 语音通信',
          summary: '统一 IP 语音总机、高清行政话机、自动语音导航及多分支机构呼叫路由。',
          highlights: ['SIP 中继与高清 VoIP 话机', '云端与本地混合部署'],
          imageSrc: withBaseUrl('/media/solutions/pbx.webp'),
          imageAlt: '现代深蓝办公室内的企业级 IP PBX 桌面电话',
        },
        {
          key: 'wifi',
          title: '企业级托管 WiFi 管理',
          summary: '高密度无线网络覆盖，支持跨楼层无感漫游、访客认证门户与集中流量监控。',
          highlights: ['跨区域无缝无线漫游', '云端集中无线控制器'],
          imageSrc: withBaseUrl('/media/solutions/wifi.webp'),
          imageAlt: '带有青色指示灯环的吸顶式企业级 WiFi 接入点',
        },
        {
          key: 'time-attendance',
          title: '生物识别智能考勤系统',
          summary: '无接触人脸与指纹识别考勤终端，实时同步排班管理与薪资核算数据。',
          highlights: ['人脸与指纹双重识别', '排班与薪资自动同步'],
          imageSrc: withBaseUrl('/media/solutions/time-attendance.webp'),
          imageAlt: '壁挂式生物识别人脸与指纹考勤终端',
        },
        {
          key: 'radio',
          title: 'VHF / UHF 数字无线电对讲系统',
          summary: '远距离数字双向对讲机、中继基站与调度控制台，适用于矿区、车队与安保作业。',
          highlights: ['加密数字 VHF / UHF 通信', '中继基站与车队集中调度'],
          imageSrc: withBaseUrl('/media/solutions/radio.webp'),
          imageAlt: '调度中心桌面充电座上的专业数字对讲机',
        },
      ],
    },
  },
};

export function resolveLocale(input?: string | null): Locale {
  if (!input) return DEFAULT_LOCALE;
  const normalized = input.toLowerCase().trim();
  const match = SUPPORTED_LOCALES.find(
    (code) => normalized === code || normalized.startsWith(`${code}-`)
  );
  return match ?? DEFAULT_LOCALE;
}
