export interface Developer {
  id: string;
  name: string;
  role: string;
  degree: string;
  shortIntro: string;
  contributions: string[];
  skills: string[];
  image: string;
  avatarText: string;
  gradient: string;
  borderColor: string;
  glowColor: string;
  github?: string;
  linkedin?: string;
  email?: string;
}

export const SATARK_ASSETS = {
  logo: "/assets/aistudio/satark_emblem_transparent.png?v=2",
  screenshots: {
    home: "/assets/aistudio/WhatsApp_Image_2026-10-31_at_7.00.01_PM_ac7e50f7.jpeg",
    map: "/assets/aistudio/image_8f5630d0.png",
    sos: "/assets/screenshots/satark_sos_screen.png",
  }
};

export type FeatureCategory = 'all' | 'emergency' | 'location' | 'intelligence';

export interface SatarkFeature {
  id: string;
  category: 'emergency' | 'location' | 'intelligence';
  categoryLabel: string;
  name: string;
  shortDesc: string;
  status: 'Implemented' | 'Active Cloud Evaluation' | 'On-Device AI';
  statusBadge: string;
  statusColor: 'cyan' | 'green' | 'amber' | 'red';
  tagline: string;
  description: string;
  safetyImpact: string;
  engineeringTech: string[];
  keyHighlights: string[];
  imageSrc?: string;
}

export const SATARK_FEATURES: SatarkFeature[] = [
  // CATEGORY 1: EMERGENCY & PERSONAL SAFETY
  {
    id: 'sos',
    category: 'emergency',
    categoryLabel: 'Emergency & Personal Safety',
    name: 'Emergency SOS Countdown Protocol',
    shortDesc: '5-second cancelable SOS with automatic SMS dispatch & live GPS coordinates',
    status: 'Implemented',
    statusBadge: 'CURRENTLY IMPLEMENTED & ACTIVE',
    statusColor: 'red',
    tagline: 'Rapid Multi-Channel Emergency Dispatch',
    description: 'When danger strikes, users initiate a high-contrast 5-second circular countdown. Can be activated via screen tap, pocket shake gestures, or physical power button triggers. If not cancelled, encrypted SMS messages containing live GPS coordinates, battery level, and tracking URLs are instantly dispatched to pre-configured emergency guardians.',
    safetyImpact: 'Eliminates phone dialer fumbling and panic paralysis, ensuring help is summoned in seconds even if the phone is knocked away.',
    engineeringTech: ['Kotlin Coroutines', 'Hardware Accelerometer Listener', 'SMS Telemetry Gateway', 'Encrypted GeoPayloads'],
    keyHighlights: [
      'Pulsating 5-second circular countdown with tactile haptic cues',
      'Immediate override button for zero-second crisis panic',
      'Cancel button to effortlessly prevent accidental false alarms',
      'Simultaneous SMS broadcast to 3 designated emergency guardians'
    ]
  },
  {
    id: 'crime-alerts',
    category: 'emergency',
    categoryLabel: 'Emergency & Personal Safety',
    name: 'Crime & Harassment Alerts',
    shortDesc: 'Hyperlocal real-time danger warnings, active PCR patrol updates & one-tap 112 dialing',
    status: 'Implemented',
    statusBadge: 'CURRENTLY IMPLEMENTED & ACTIVE',
    statusColor: 'red',
    tagline: 'Hyperlocal Threat Awareness Feed',
    description: 'Monitors community-reported and verified incident reports in the user’s immediate walking radius (420m - 1.1km). Flags severe threats such as harassment, stalker sightings, streetlight blackouts, and unlit subways while showing nearby active PCR police patrol vans.',
    safetyImpact: 'Provides immediate situational warning before walking into unmonitored or dangerous streets.',
    engineeringTech: ['Spatial Proximity Engine', 'Geo-Fencing WebSockets', 'Police Outpost Radar', 'Instant 112 Relay'],
    keyHighlights: [
      'Real-time proximity flags (e.g. Harassment 420m away, Outage 650m away)',
      'Threat severity tags: High Threat, Environmental Risk, Caution',
      'Active Patrol telemetry (e.g. PCR Van Eagle-6 dispatched nearby)',
      'One-tap direct hotline integration with National Emergency Number 112'
    ]
  },
  {
    id: 'bluff-call',
    category: 'emergency',
    categoryLabel: 'Emergency & Personal Safety',
    name: 'Tactical Bluff Call',
    shortDesc: 'Realistic incoming call simulation from family to discreetly exit unsafe social settings',
    status: 'Implemented',
    statusBadge: 'CURRENTLY IMPLEMENTED & ACTIVE',
    statusColor: 'green',
    tagline: 'Tactical De-escalation & Exit Strategy',
    description: 'A discreet exit tool disguised as a native Android phone call. Allows users to trigger an ultra-realistic incoming call from "Dad (Family)" with authentic ringtones and audio conversation waveforms, allowing them to politely excuse themselves from uncomfortable or threatening environments without confrontation.',
    safetyImpact: 'Offers a non-violent, face-saving escape route from harassment, suspicious rides, or hostile gatherings.',
    engineeringTech: ['Android Telecom Simulation', 'Custom Ringtone Synthesizer', 'Audio Waveform Stream', 'Discrete Volume-Rocker Trigger'],
    keyHighlights: [
      'Photorealistic incoming call interface matching Android system UI',
      'Realistic caller ID (+91 98765 43210 "Dad (Family)")',
      'Interactive Answer & Decline actions with realistic audio feedback',
      'Can be triggered silently via custom gesture or quick-settings tile'
    ]
  },
  {
    id: 'report-hazard',
    category: 'emergency',
    categoryLabel: 'Emergency & Personal Safety',
    name: 'Report Community Hazard',
    shortDesc: 'Crowdsourced safety reporting with Gemini AI structuring for broken lights & unsafe areas',
    status: 'Implemented',
    statusBadge: 'GEMINI AI INTEGRATED',
    statusColor: 'cyan',
    tagline: 'AI-Structured Crowd Intelligence',
    description: 'Empowers citizens to report broken streetlights, deserted pedestrian subways, stalking, harassment, or infrastructure hazards. Users describe the situation in plain language, and SATARK uses Google Gemini AI to parse, classify severity, structure the report, and plot it onto the safety grid to alert fellow commuters.',
    safetyImpact: 'Turns individual observations into community-wide protective intelligence, preventing future crimes in neglected spots.',
    engineeringTech: ['Google Gemini API', 'Natural Language Understanding', 'Spatial GeoTagging', 'Community Verification Pipeline'],
    keyHighlights: [
      'Precise GPS landmark tagging with auto-geocoding',
      'One-tap "Analyze & Structure with Gemini AI" automated extraction',
      'Granular categories: Harassment, Physical Threat, Broken Lighting, Desolate Area',
      'Community verification score preventing spam and duplicate submissions'
    ]
  },

  // CATEGORY 2: LOCATION & ENVIRONMENTAL AWARENESS
  {
    id: 'safe-map',
    category: 'location',
    categoryLabel: 'Location & Environmental Awareness',
    name: 'Live Safe Map & Active Tracking',
    shortDesc: 'Interactive vector map with illuminated routes, 24/7 hospitals, CISF booths & police stations',
    status: 'Implemented',
    statusBadge: 'CURRENTLY IMPLEMENTED & ACTIVE',
    statusColor: 'cyan',
    tagline: 'Geospatial Sanctuary Navigation',
    description: 'The central geospatial tracking screen. Visualizes the user’s exact live GPS location alongside verified 24/7 safety sanctuaries (Sanskar Hospital 831m, CISF Security Post 1.6km, Police Station 720m, Metro Station 1.1km) with illuminated optimal route navigation.',
    safetyImpact: 'Ensures solo commuters know exactly which direction leads to verified human help and medical security at any hour.',
    engineeringTech: ['Android FusedLocationProvider', 'OpenStreetMap / Vector GIS', 'Haversine Sanctuary Ranking', 'Turn-by-Turn Safe Routing'],
    keyHighlights: [
      'Active GPS tracking corridor with live speed and location breadcrumbs',
      'Dynamic spatial ranking to nearest 24/7 hospitals, CISF posts, and police booths',
      'Categorized place filters: Hospitals, Police & CISF, Malls, Safe Spots, Transport',
      'Direct one-tap navigation guidance with walk-time estimates'
    ],
    imageSrc: SATARK_ASSETS.screenshots.map
  },
  {
    id: 'aqi-alerts',
    category: 'location',
    categoryLabel: 'Location & Environmental Awareness',
    name: 'High AQI & Respiratory Alerts',
    shortDesc: 'Real-time air quality index monitoring with PM2.5/PM10 spikes & protective transit routes',
    status: 'Active Cloud Evaluation',
    statusBadge: 'ACTIVE SENSOR MONITORING',
    statusColor: 'amber',
    tagline: 'Environmental Health Shield',
    description: 'Personal safety extends to health hazards. SATARK continuously ingests hyperlocal air quality sensor data, alerting users when entering toxic particulate zones (e.g. AQI 184 Unhealthy Orange Alert, PM2.5: 118.4 µg/m³). Provides protective transit advisories to reroute via enclosed metro corridors.',
    safetyImpact: 'Protects commuters with asthma and respiratory vulnerabilities from acute smog exposure and sudden health emergencies during transit.',
    engineeringTech: ['Central Pollution Control Board APIs', 'Hyperlocal Micro-Station Feeds', 'PM2.5/PM10 Particulate Tracking', 'Smart Route Deviation'],
    keyHighlights: [
      'Real-time AQI gauge with color-coded severity (Orange Unhealthy 184/500)',
      'Detailed particulate telemetry: PM2.5 (118.4 µg/m³) and PM10 (214.2 µg/m³)',
      'Actionable health recommendations (Wear N95/FFP2 mask, avoid open rickshaws)',
      'Recommended clean-transit corridors prioritizing ventilated metro routes'
    ]
  },
  {
    id: 'weather-advisory',
    category: 'location',
    categoryLabel: 'Location & Environmental Awareness',
    name: 'Natural Disaster & Weather Advisory',
    shortDesc: 'Waterlogging alerts, flash flood warnings, inundated underpass alerts & relief shelter radar',
    status: 'Active Cloud Evaluation',
    statusBadge: 'METEOROLOGICAL SATELLITE RADAR',
    statusColor: 'amber',
    tagline: 'Urban Inundation & Flash Flood Defense',
    description: 'During severe monsoon rains and cloudbursts, SATARK warns commuters of dangerous 1.5ft waterlogging at critical railway underpasses and ring roads. Directs stranded individuals to the closest verified relief shelter (e.g. Sector 4 Community Relief Hall, 550m) and provides instant NDRF helpline contact.',
    safetyImpact: 'Prevents commuters from getting trapped in flooded underpasses, vehicle stalls, and dangerous electrocution hazard zones.',
    engineeringTech: ['IMD Weather Radar Feeds', 'Urban Drainage Telemetry', 'Municipal Waterlogging Beacons', 'NDRF 1078 Helpline Integration'],
    keyHighlights: [
      'Localized flash flood and cloudburst advisories (85mm/hr warning)',
      'Inundation depth monitoring: 1.5ft waterlogging flags on critical roads',
      'Corridor detour recommendations avoiding submerged railway underpasses',
      'Instant access to verified civic shelters and NDRF Emergency Hotline 1078'
    ]
  },

  // CATEGORY 3: INTELLIGENT ASSISTANCE & SECURITY
  {
    id: 'ai-assistant',
    category: 'intelligence',
    categoryLabel: 'Intelligent Assistance & Security',
    name: 'SATARK AI Safety Assistant',
    shortDesc: 'Conversational safety intelligence powered by Gemini AI with crisis triage & SOS banner',
    status: 'Implemented',
    statusBadge: 'GEMINI AI INTEGRATED',
    statusColor: 'cyan',
    tagline: 'Conversational Personal Safety Intelligence',
    description: 'A 24/7 intelligent companion embedded directly in the app. Users in anxious or uncertain conditions can ask questions or state "I need Help" or "Someone is following me". The assistant calms the user, provides tactical situational guidance, prompts immediate 112 calls, and keeps an omnipresent red SOS button accessible at all times.',
    safetyImpact: 'Provides calm, methodical, life-saving advice when cognitive panic would otherwise cloud judgment.',
    engineeringTech: ['Google Gemini Pro / Flash AI', 'Low-Latency Streaming', 'Crisis Guardrails & Safety Filter', 'Persistent Emergency SOS Banner'],
    keyHighlights: [
      'Top-level omnipresent "In Immediate Danger? Tap SOS NOW" panic bar',
      'Instant quick prompts: "Someone is following me", "Late-night travel precautions"',
      'Empathetic, clear tactical emergency steps (Move to lit area, trigger SOS, call 112)',
      'Secure on-device session memory with zero ad tracking'
    ]
  },
  {
    id: 'cyber-threat',
    category: 'intelligence',
    categoryLabel: 'Intelligent Assistance & Security',
    name: 'Cyber Threat & Device Security',
    shortDesc: 'On-device security scan auditing 72+ apps, ADB debugging risks & rogue sideload permissions',
    status: 'Implemented',
    statusBadge: 'ON-DEVICE DEFENSE AUDIT',
    statusColor: 'red',
    tagline: 'Device-Level Cyber Defense',
    description: 'Personal safety is digital as well as physical. SATARK audits the Android device to protect against spyware, stalkerware, and malware. Analyzes 72+ third-party apps, flags unsafe ADB USB debugging switches, checks sideloading permissions, and computes a transparent 50/100 Device Security Score.',
    safetyImpact: 'Stops stalkers and cyber adversaries from covertly tracking GPS locations or exfiltrating private photos and messages.',
    engineeringTech: ['Android PackageManager Security Scanner', 'Privilege Escalation Detector', 'ADB Debugging State Audit', 'Stalkerware Signature DB'],
    keyHighlights: [
      'Real-time Device Security Score: 50 / 100 with clear action requirements',
      'Audits 72+ installed third-party applications for dangerous permissions',
      'Specific warnings: App Sideloading Permitted, USB Debugging (ADB) Active',
      'Direct "Resolve in Android Settings" deep-links for immediate remediation'
    ]
  }
];

export const SATARK_CONFIG = {
  version: "v1.2.4-preview",
  apkDownloadUrl: "https://github.com/SATARK-Safety/satark-android/releases/download/v1.2.4/satark-release.apk",
  githubRepo: "https://github.com/SATARK-Safety/satark-core",
  docsUrl: "#docs",
  lastUpdated: "October 2026",
  targetAndroid: "Android 10.0+ (API 29+)",
  minSdk: "26",
  targetSdk: "35",
  apkSize: "28.4 MB",
};

export const DEVELOPERS: Developer[] = [
  {
    id: "dirgh-dewa",
    name: "Dirgh Dewa",
    role: "Lead Fullstack & AI-ML Engineer",
    degree: "Computer Science & Engineering (CSE)",
    shortIntro: "CSE engineer responsible for SATARK's frontend architecture, AI/ML risk-model development, and overall system integration.",
    contributions: [
      "Android application architecture using Kotlin and Jetpack Compose",
      "ML-based risk prediction model engineering",
      "Frontend development & high-performance UI state",
      "End-to-end system integration",
      "On-device telemetry and reactive emergency workflows"
    ],
    skills: ["Kotlin", "Android", "Jetpack Compose", "Python", "Machine Learning", "TensorFlow Lite", "REST APIs"],
    image: "/assets/developers/dirgh_dewa.jpg",
    avatarText: "DD",
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    borderColor: "rgba(34, 211, 238, 0.5)",
    glowColor: "rgba(34, 211, 238, 0.35)",
    github: "https://github.com/dirghdewa",
    linkedin: "https://linkedin.com/in/dirghdewa",
    email: "dirghdewa@gmail.com"
  },
  {
    id: "ayush-yadav",
    name: "Ayush Yadav",
    role: "Backend Architect & Database Engineer",
    degree: "Computer Science & Engineering (CSE)",
    shortIntro: "CSE engineer responsible for backend architecture, database management, and reliable communication between SATARK's application services.",
    contributions: [
      "Node.js and Express backend microservices",
      "MongoDB database architecture & spatial indexing",
      "Emergency notification infrastructure & dispatch relays",
      "RESTful API development & telemetry ingestion",
      "Location-related backend geospatial services"
    ],
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Database Management", "Backend Architecture"],
    image: "/assets/developers/ayush_yadav.jpg",
    avatarText: "AY",
    gradient: "from-blue-600 via-indigo-600 to-cyan-500",
    borderColor: "rgba(22, 140, 255, 0.5)",
    glowColor: "rgba(22, 140, 255, 0.35)",
    github: "https://github.com/ayushyadav",
    linkedin: "https://linkedin.com/in/ayushyadav"
  },
  {
    id: "disha-tomar",
    name: "Disha Tomar",
    role: "UI/UX & Documentation Associate",
    degree: "Computer Science & Engineering (CSE)",
    shortIntro: "CSE engineer focused on user experience, interface design, usability, quality assurance, and technical documentation for SATARK.",
    contributions: [
      "UI/UX research and design for high-stress scenarios",
      "Emergency-screen usability & 5s SOS flow optimization",
      "User interaction design & tactile feedback patterns",
      "Quality assurance and test-case verification",
      "Technical documentation and safety compliance manuals"
    ],
    skills: ["UI/UX Design", "Figma", "User Research", "Quality Assurance", "Technical Documentation"],
    image: "/assets/developers/disha_tomar.jpg",
    avatarText: "DT",
    gradient: "from-teal-500 via-cyan-600 to-blue-600",
    borderColor: "rgba(20, 184, 166, 0.5)",
    glowColor: "rgba(20, 184, 166, 0.35)",
    github: "https://github.com/dishatomar",
    linkedin: "https://linkedin.com/in/dishatomar"
  }
];

export const TECHNOLOGIES = [
  {
    category: "Android Client Architecture",
    badge: "Mobile Native",
    items: [
      { name: "Kotlin", desc: "First-class reactive language with Coroutines & Flow" },
      { name: "Jetpack Compose", desc: "Declarative, reactive UI toolkit for high-performance rendering" },
      { name: "FusedLocationProvider", desc: "High-accuracy GPS and network telemetry positioning" },
      { name: "Hardware Sensor API", desc: "Background accelerometer listening for shake SOS triggers" },
      { name: "Material You / M3", desc: "Adaptive dynamic theming and high-contrast accessibility" }
    ]
  },
  {
    category: "Cloud Backend & Security",
    badge: "Distributed Systems",
    items: [
      { name: "Node.js & Express", desc: "Lightweight, event-driven API gateway with rate limiting" },
      { name: "MongoDB Atlas", desc: "GeoJSON spatial indexing for instant safe-place queries" },
      { name: "End-to-End Encryption", desc: "AES-256 encrypted payload transit for GPS coordinates" },
      { name: "Twilio / SMS Gateway", desc: "Instant SMS fallback dispatch to emergency guardians" }
    ]
  },
  {
    category: "Machine Learning & Location",
    badge: "Context Intelligence",
    items: [
      { name: "Context Risk Classifier", desc: "Calculates probability scores (Low / Med / High)" },
      { name: "On-Device Inference", desc: "Zero-latency evaluation without requiring continuous cloud sync" },
      { name: "OpenStreetMap & GIS", desc: "Geospatial vector mapping of nearby emergency points" },
      { name: "Spatial Haversine Engine", desc: "Fast distance ranking to closest verified police/hospitals" }
    ]
  }
];

export const SYSTEM_WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Continuous Telemetry Sensing",
    tagline: "Background Signal Ingestion",
    desc: "SATARK monitors background motion sensors (accelerometer), location coordinates via Android FusedLocation, and hardware power button triggers without draining battery.",
    icon: "Radio"
  },
  {
    step: "02",
    title: "Context Validation & Model Run",
    tagline: "On-Device Neural Evaluation",
    desc: "When anomalies occur (abrupt motion, late-night transit, isolated zones), the ML classification layer calculates a situational risk index from 0 to 100.",
    icon: "Cpu"
  },
  {
    step: "03",
    title: "Adaptive Action Selection",
    tagline: "Human-In-The-Loop Safety",
    desc: "Depending on user choice or shake trigger, SATARK presents a 5-second cancelable SOS, initiates a subtle Bluff Call, or activates silent beacon mode.",
    icon: "ShieldAlert"
  },
  {
    step: "04",
    title: "Emergency Cloud Dispatch",
    tagline: "Sub-Second Multi-Channel Alert",
    desc: "Coordinates, battery health, and live tracking URLs are dispatched simultaneously to trusted guardians and nearby emergency services via SMS & WebSockets.",
    icon: "Send"
  }
];

export const FUTURE_ROADMAP = [
  {
    quarter: "Phase 1 • Under Validation",
    title: "Automated Incident Audio Clip Vault",
    desc: "Optional automatic 15-second encrypted voice recording captured upon SOS countdown expiry, securely hashed and transmitted to cloud evidence storage.",
    status: "In Testing"
  },
  {
    quarter: "Phase 2 • Planned",
    title: "Smart Illuminated Route Recommendations",
    desc: "Dynamic pedestrian route calculation that favors well-lit, CCTV-monitored, and populated corridors over shorter dark alleys during night travel.",
    status: "Architecture Defined"
  },
  {
    quarter: "Phase 3 • Future Vision",
    title: "Wearable BLE Biometric Sync",
    desc: "Wear OS and BLE smart wristband integration to detect abnormal tachycardia (spiking heart rate + sudden drops) to trigger pre-emptive safety checks.",
    status: "Research Phase"
  }
];
