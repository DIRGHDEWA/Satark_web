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
  logo: "/assets/aistudio/satark_logo_e2f70a5e.png",
  screenshots: {
    home: "/assets/aistudio/WhatsApp_Image_2026-10-31_at_7.00.01_PM_ac7e50f7.jpeg",
    map: "/assets/aistudio/image_8f5630d0.png",
    sos: "/assets/screenshots/satark_sos_screen.png",
  }
};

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
