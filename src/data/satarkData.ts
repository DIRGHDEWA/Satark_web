export interface Developer {
  name: string;
  role: string;
  primaryArea: string;
  bio: string;
  skills: string[];
  github?: string;
  linkedin?: string;
  email?: string;
  avatarText: string;
  gradient: string;
}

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
    name: "Dirgh Dewa",
    role: "Lead Fullstack & AI-ML Engineer",
    primaryArea: "Frontend Development, AI/ML Risk Modeling & System Integration",
    bio: "Engineered the modern Android Jetpack Compose client architecture, trained the context-aware risk inference model, and orchestrated end-to-end telemetry pipelines linking on-device sensors to cloud dispatch nodes.",
    skills: ["Android (Kotlin)", "Jetpack Compose", "Python ML / TFLite", "System Integration", "RESTful Architecture", "On-Device Telemetry"],
    github: "https://github.com/dirghdewa",
    linkedin: "https://linkedin.com/in/dirghdewa",
    email: "dirghdewa@gmail.com",
    avatarText: "DD",
    gradient: "from-cyan-500 via-blue-600 to-indigo-600"
  },
  {
    name: "Ayush Yadav",
    role: "Backend Architect & Database Engineer",
    primaryArea: "Cloud Infrastructure, Distributed Systems & Database",
    bio: "Engineered high-throughput cloud microservices for sub-second emergency SOS broadcasting, geospatial indexing for nearby CISF/police stations, and hardened MongoDB telemetry clusters.",
    skills: ["Node.js", "Express.js", "MongoDB", "Geospatial Indexing", "WebSockets", "Data Security & JWT"],
    github: "https://github.com/ayushyadav",
    linkedin: "https://linkedin.com/in/ayushyadav",
    avatarText: "AY",
    gradient: "from-blue-600 via-indigo-600 to-cyan-500"
  },
  {
    name: "Disha Tomar",
    role: "UI/UX & Documentation Associate",
    primaryArea: "User Experience Research, QA & Technical Documentation",
    bio: "Researched high-stress user interaction patterns during emergencies to optimize the 5-second SOS countdown UI, verified tactile shake response thresholds, and curated comprehensive safety manuals.",
    skills: ["UI/UX Prototyping", "User Stress Testing", "Quality Assurance", "Technical Documentation", "Figma"],
    github: "https://github.com/dishatomar",
    linkedin: "https://linkedin.com/in/dishatomar",
    avatarText: "DT",
    gradient: "from-emerald-500 via-teal-600 to-cyan-600"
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
