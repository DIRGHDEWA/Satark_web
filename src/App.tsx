import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  MapPin, 
  PhoneCall, 
  AlertTriangle, 
  Download, 
  ChevronRight, 
  Sparkles, 
  Layers, 
  Cpu, 
  Radio, 
  Lock, 
  Github, 
  Linkedin, 
  Mail,
  Compass, 
  CheckCircle, 
  Clock, 
  Menu, 
  X,
  FileArchive,
  ArrowUpRight,
  Send,
  ShieldAlert,
  Smartphone,
  ExternalLink,
  Info
} from 'lucide-react';

import { SatarkLogo } from './components/SatarkLogo';
import { ThreeShieldCanvas } from './components/ThreeShieldCanvas';
import { PhoneAppMockup } from './components/PhoneAppMockup';
import { AiModelVisualizer } from './components/AiModelVisualizer';
import { UrbanSafetyMap } from './components/UrbanSafetyMap';
import { AppShowcase } from './components/AppShowcase';
import { Navbar } from './components/Navbar';
import { exportSatarkProjectZip } from './components/ZipExporter';
import { 
  DEVELOPERS, 
  TECHNOLOGIES, 
  SYSTEM_WORKFLOW_STEPS, 
  FUTURE_ROADMAP, 
  SATARK_CONFIG 
} from './data/satarkData';

export default function App() {
  const [isSosActiveInMockup, setIsSosActiveInMockup] = useState(false);
  const [isExportingZip, setIsExportingZip] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const handleExportZip = async () => {
    try {
      setIsExportingZip(true);
      await exportSatarkProjectZip();
    } catch (err) {
      console.error('Export error:', err);
    } finally {
      setIsExportingZip(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030B16] text-[#F5F7FA] font-sans selection:bg-[#168CFF] selection:text-white cyber-grid overflow-x-hidden relative">
      
      {/* ──────────────────────────────────────────────────────────
          GLOBAL NAVIGATION BAR
      ────────────────────────────────────────────────────────── */}
      <Navbar />

      {/* ──────────────────────────────────────────────────────────
          SECTION 1: CINEMATIC HERO LANDING SCREEN
      ────────────────────────────────────────────────────────── */}
      <section 
        id="hero" 
        className="relative min-h-screen pt-28 pb-16 px-6 lg:px-12 flex items-center justify-center overflow-hidden"
      >
        {/* Ambient atmospheric lighting flares */}
        <div className="absolute top-1/4 left-5 w-[420px] h-[420px] bg-satark-blue/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-5 w-[420px] h-[420px] bg-satark-red/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#071525]/90 border border-satark-cyan/35 text-satark-cyan text-xs font-mono font-bold tracking-wider uppercase shadow-sm">
              <span className="w-2 h-2 rounded-full bg-satark-cyan animate-pulse" />
              <span>Next-Gen Personal Safety Platform</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] font-display">
              YOUR SAFETY. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-satark-cyan via-satark-blue to-blue-400">
                OUR INTELLIGENCE.
              </span>
            </h1>

            {/* Tagline & Description */}
            <p className="text-satark-muted text-lg sm:text-xl max-w-2xl font-normal leading-relaxed">
              <strong className="text-white font-semibold">SATARK</strong> is an AI-powered personal safety Android ecosystem uniting on-device machine learning, emergency SOS broadcasting, real-time location telemetry, and nearby safe-place discovery.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a 
                href="#features"
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-satark-blue to-satark-cyan text-[#030B16] font-bold text-xs uppercase tracking-wider shadow-neon-blue hover:brightness-110 active:scale-95 transition flex items-center gap-2"
              >
                Explore SATARK <ChevronRight className="w-4 h-4" />
              </a>

              <a 
                href="#download"
                className="px-7 py-3.5 rounded-xl glass-panel text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 active:scale-95 transition flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-satark-cyan" /> Download APK
              </a>

              <button
                onClick={handleExportZip}
                disabled={isExportingZip}
                className="px-5 py-3.5 rounded-xl bg-satark-navy/90 border border-satark-cyan/30 text-satark-cyan font-mono font-bold text-xs uppercase tracking-wider hover:bg-satark-cyan/10 active:scale-95 transition flex items-center gap-2"
                title="Download full project code as a .ZIP file"
              >
                <FileArchive className="w-4 h-4" />
                <span>{isExportingZip ? 'Packaging ZIP...' : 'Export Source .ZIP'}</span>
              </button>
            </div>

            {/* Quick Metrics & Highlights */}
            <div className="pt-6 grid grid-cols-3 gap-6 border-t border-satark-blue/15 text-left">
              <div>
                <div className="text-2xl font-black text-white font-display">5 sec</div>
                <div className="text-xs text-satark-muted mt-0.5">Cancelable SOS Dispatch</div>
              </div>
              <div>
                <div className="text-2xl font-black text-satark-cyan font-display">On-Device</div>
                <div className="text-xs text-satark-muted mt-0.5">Sensor Risk Prediction</div>
              </div>
              <div>
                <div className="text-2xl font-black text-satark-green font-display">CISF / Safe</div>
                <div className="text-xs text-satark-muted mt-0.5">Verified Sanctuary Radar</div>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Content: 3D Three.js Shield Component */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            <div className="w-full max-w-[480px] h-[480px] sm:h-[540px] rounded-3xl relative flex items-center justify-center">
              <ThreeShieldCanvas isSosAlertActive={isSosActiveInMockup} />
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition pointer-events-none">
          <span className="text-[10px] font-mono tracking-widest text-satark-cyan uppercase">SCROLL TO DISCOVER</span>
          <div className="w-5 h-8 rounded-full border border-satark-blue/50 flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.6 }}
              className="w-1 h-2 rounded-full bg-satark-cyan"
            />
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 2: INTRODUCING SATARK & ECOSYSTEM
      ────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 px-6 lg:px-12 border-t border-satark-blue/10 bg-[#05101E]/90">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase">
              Core Identity
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
              BEYOND SAFETY. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-satark-blue to-satark-cyan">
                TOWARDS SMARTER PROTECTION.
              </span>
            </h2>
            <p className="text-satark-muted text-base sm:text-lg leading-relaxed">
              SATARK is not merely a panic button; it is an integrated personal safety ecosystem designed to help users recognize risks early, navigate to verified safe hubs, and dispatch emergency telemetry seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Interactive Phone Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <PhoneAppMockup onSosTriggered={(active) => setIsSosActiveInMockup(active)} />
            </div>

            {/* Split Description & Pillars */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white font-display">
                  Engineered For High-Stress Scenarios
                </h3>
                <p className="text-satark-muted text-sm sm:text-base leading-relaxed">
                  In critical situations, cognitive overload impairs fine motor control. SATARK’s interface relies on high-contrast visual signifiers, a large 18/100 safety score gauge, and one-tap or hardware shake gesture triggers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-satark-blue">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Radio className="w-5 h-5 text-satark-blue" />
                    <h4 className="text-sm font-bold text-white">Live Location Telemetry</h4>
                  </div>
                  <p className="text-xs text-satark-muted leading-relaxed">
                    Android FusedLocation streams continuous coordinate breadcrumbs to designated emergency guardians.
                  </p>
                </div>

                <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-satark-cyan">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Cpu className="w-5 h-5 text-satark-cyan" />
                    <h4 className="text-sm font-bold text-white">Contextual Risk Inference</h4>
                  </div>
                  <p className="text-xs text-satark-muted leading-relaxed">
                    Evaluates on-device inputs (motion anomalies, late-night hours, isolated corridors) to calibrate readiness.
                  </p>
                </div>

                <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-satark-red">
                  <div className="flex items-center gap-2.5 mb-2">
                    <ShieldAlert className="w-5 h-5 text-satark-red" />
                    <h4 className="text-sm font-bold text-white">5-Second Emergency SOS</h4>
                  </div>
                  <p className="text-xs text-satark-muted leading-relaxed">
                    Audible/silent circular countdown allows instant alert dispatch while preventing accidental triggers.
                  </p>
                </div>

                <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-purple-500">
                  <div className="flex items-center gap-2.5 mb-2">
                    <PhoneCall className="w-5 h-5 text-purple-400" />
                    <h4 className="text-sm font-bold text-white">Tactical Bluff Call</h4>
                  </div>
                  <p className="text-xs text-satark-muted leading-relaxed">
                    Realistic incoming phone call simulator with audio waveforms to create a natural excuse to exit discomfort.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 3: THE PROBLEM WE ARE SOLVING
      ────────────────────────────────────────────────────────── */}
      <section id="problem" className="py-24 px-6 lg:px-12 border-t border-satark-blue/10 bg-[#030B16] relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-satark-red text-xs font-mono font-bold tracking-widest uppercase">
              The Real-World Challenge
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
              SAFETY SHOULD NEVER BE AN AFTERTHOUGHT.
            </h2>
            <p className="text-satark-muted text-base">
              Examining the critical friction points that cost valuable minutes during unforeseen personal emergencies:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: The Problems Breakdown */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <div className="p-5 rounded-2xl bg-[#071525]/90 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-satark-red font-bold text-sm">
                  <span className="w-6 h-6 rounded-md bg-satark-red/20 flex items-center justify-center text-xs">✕</span>
                  <span>Dialer Delay & Finger Fumbling</span>
                </div>
                <p className="text-xs text-satark-muted leading-relaxed">
                  In acute panic, unlocking a phone, finding contacts, or dialing 112/emergency numbers takes upwards of 30-45 critical seconds.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#071525]/90 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-satark-red font-bold text-sm">
                  <span className="w-6 h-6 rounded-md bg-satark-red/20 flex items-center justify-center text-xs">✕</span>
                  <span>Geographic Disorientation</span>
                </div>
                <p className="text-xs text-satark-muted leading-relaxed">
                  Victims in unfamiliar transit hubs, suburban roads, or night corridors frequently cannot verbalize their precise GPS location.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#071525]/90 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-satark-red font-bold text-sm">
                  <span className="w-6 h-6 rounded-md bg-satark-red/20 flex items-center justify-center text-xs">✕</span>
                  <span>Absence of Proactive Safe Shelters</span>
                </div>
                <p className="text-xs text-satark-muted leading-relaxed">
                  Standard map apps show commercial restaurants or stores that may be closed late at night instead of verified 24/7 security or police stations.
                </p>
              </div>
            </div>

            {/* Right: Interactive Tactical Urban Map Component */}
            <div className="lg:col-span-7">
              <UrbanSafetyMap />
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 4: MULTIPLE LAYERS OF PROTECTION (FEATURES)
      ────────────────────────────────────────────────────────── */}
      <section id="features" className="py-24 px-6 lg:px-12 border-t border-satark-blue/10 bg-[#071525]/80">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase">
              Full Spectrum Protection
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
              ONE PLATFORM. MULTIPLE LAYERS OF PROTECTION.
            </h2>
            <p className="text-satark-muted text-base">
              Every feature in SATARK has been conceptualized for rapid real-world deployment on mobile hardware:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {/* Feature 1 */}
            <div className="glass-panel p-7 rounded-2xl border-l-4 border-l-satark-red space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-satark-red/10 text-satark-red flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-satark-red bg-satark-red/10 px-2.5 py-1 rounded-full uppercase">
                  5s Window
                </span>
              </div>
              <h3 className="text-lg font-bold text-white font-display">Emergency SOS System</h3>
              <p className="text-xs text-satark-muted leading-relaxed">
                Initiates a 5-second circular countdown with cancel options. On expiry, automatically dispatches SMS alerts with live GPS coordinates to configured contacts.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-panel p-7 rounded-2xl border-l-4 border-l-satark-blue space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-satark-blue/10 text-satark-blue flex items-center justify-center">
                  <Radio className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-satark-blue bg-satark-blue/10 px-2.5 py-1 rounded-full uppercase">
                  Encrypted GPS
                </span>
              </div>
              <h3 className="text-lg font-bold text-white font-display">Live Location Sharing</h3>
              <p className="text-xs text-satark-muted leading-relaxed">
                Utilizes Android Location Services to stream precise geographic coordinates and dynamic speed telemetry to guardians during active tracking sessions.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-panel p-7 rounded-2xl border-l-4 border-l-satark-cyan space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-satark-cyan/10 text-satark-cyan flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-satark-cyan bg-satark-cyan/10 px-2.5 py-1 rounded-full uppercase">
                  Spatial Engine
                </span>
              </div>
              <h3 className="text-lg font-bold text-white font-display">Safe Places & CISF Facilities</h3>
              <p className="text-xs text-satark-muted leading-relaxed">
                Dynamic spatial lookup for nearby verified sanctuaries: CISF metro security checkpoints, police assistance booths, 24/7 hospitals, and well-lit shelters.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="glass-panel p-7 rounded-2xl border-l-4 border-l-emerald-500 space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full uppercase">
                  On-Device ML
                </span>
              </div>
              <h3 className="text-lg font-bold text-white font-display">AI-Based Risk Prediction</h3>
              <p className="text-xs text-satark-muted leading-relaxed">
                Machine learning model analyzing environmental features (nocturnal hour, isolated zones, movement anomalies) to predict readiness state (Low, Med, High).
              </p>
            </div>

            {/* Feature 5 */}
            <div className="glass-panel p-7 rounded-2xl border-l-4 border-l-amber-500 space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full uppercase">
                  Hardware Shake
                </span>
              </div>
              <h3 className="text-lg font-bold text-white font-display">Shake & Button Triggers</h3>
              <p className="text-xs text-satark-muted leading-relaxed">
                Accelerometer-based pocket shake detection and physical power-button sequences allow discrete SOS activation without looking at or unlocking the screen.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="glass-panel p-7 rounded-2xl border-l-4 border-l-purple-500 space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full uppercase">
                  Tactical De-escalation
                </span>
              </div>
              <h3 className="text-lg font-bold text-white font-display">Bluff Call Generator</h3>
              <p className="text-xs text-satark-muted leading-relaxed">
                Simulated incoming phone call with realistic ringing audio and caller identity to help users politely excuse themselves from uncomfortable situations.
              </p>
            </div>
          </div>

          {/* Embedded AI Risk Inference Interactive Widget */}
          <div className="pt-4">
            <AiModelVisualizer />
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 5: SYSTEM WORKFLOW & HOW IT WORKS
      ────────────────────────────────────────────────────────── */}
      <section id="architecture" className="py-24 px-6 lg:px-12 border-t border-satark-blue/10 bg-[#030B16]">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase">
              End-to-End Pipeline
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
              INTELLIGENCE BEHIND EVERY SAFETY ACTION.
            </h2>
            <p className="text-satark-muted text-base">
              How signals flow from physical phone sensors to distributed guardian dispatch:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left relative">
            {SYSTEM_WORKFLOW_STEPS.map((wf, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-2xl relative space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-satark-cyan bg-satark-cyan/10 px-2 py-0.5 rounded border border-satark-cyan/30">
                    STEP {wf.step}
                  </span>
                  <span className="text-[11px] font-mono text-satark-muted">0{idx + 1}/04</span>
                </div>
                <h4 className="text-lg font-bold text-white font-display">{wf.title}</h4>
                <div className="text-[11px] font-semibold text-satark-blue font-mono">{wf.tagline}</div>
                <p className="text-xs text-satark-muted leading-relaxed">
                  {wf.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Node Connection Flow Banner */}
          <div className="p-6 rounded-2xl bg-[#071525]/80 border border-satark-blue/20 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-300">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-satark-green" />
              <span>Mobile Ingestion: Kotlin Coroutines</span>
            </div>
            <span className="text-satark-cyan">→</span>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-satark-blue" />
              <span>Risk Inference: On-Device TFLite</span>
            </div>
            <span className="text-satark-cyan">→</span>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-satark-red" />
              <span>Cloud Relay: Node.js & MongoDB</span>
            </div>
            <span className="text-satark-cyan">→</span>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span>Guardian Dispatch: SMS & WebSockets</span>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 6: TECHNOLOGY STACK
      ────────────────────────────────────────────────────────── */}
      <section id="tech" className="py-24 px-6 lg:px-12 border-t border-satark-blue/10 bg-[#071525]/90">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase">
              Production Stack
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
              ENGINEERED WITH MODERN TECHNOLOGY.
            </h2>
            <p className="text-satark-muted text-base">
              The verified technologies powering the SATARK personal safety platform:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {TECHNOLOGIES.map((tech, idx) => (
              <div key={idx} className="glass-panel p-8 rounded-3xl space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-satark-cyan bg-satark-cyan/10 px-3 py-1 rounded-full border border-satark-cyan/30 uppercase">
                    {tech.badge}
                  </span>
                  <span className="font-display font-bold text-slate-500 text-sm">0{idx + 1}</span>
                </div>

                <h3 className="text-xl font-bold text-white font-display">{tech.category}</h3>

                <div className="space-y-3 pt-2">
                  {tech.items.map((item, i) => (
                    <div key={i} className="p-3 rounded-xl bg-[#040D1A] border border-white/5 space-y-1">
                      <div className="text-xs font-bold text-satark-cyan font-mono">{item.name}</div>
                      <div className="text-[11px] text-satark-muted">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 7: EXPERIENCE THE APP (SHOWCASE)
      ────────────────────────────────────────────────────────── */}
      <section id="showcase" className="py-24 px-6 lg:px-12 border-t border-satark-blue/10 bg-[#030B16]">
        <div className="max-w-7xl mx-auto">
          <AppShowcase />
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 8: DOWNLOAD SATARK (APK & SOURCE CODE)
      ────────────────────────────────────────────────────────── */}
      <section id="download" className="py-24 px-6 lg:px-12 border-t border-satark-blue/10 bg-[#071525]/90 relative">
        <div className="max-w-5xl mx-auto glass-panel p-8 sm:p-14 rounded-[36px] border border-satark-cyan/40 text-center relative overflow-hidden shadow-neon-blue">
          
          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <div className="w-20 h-20 mx-auto">
              <SatarkLogo className="w-full h-full" glowing />
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
              YOUR SAFETY STARTS WITH ONE TAP.
            </h2>

            <p className="text-satark-muted text-base leading-relaxed">
              Take smarter safety tools with you. Download SATARK and explore a more aware approach to personal defense, risk assessment, and emergency response.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
              <a
                href={SATARK_CONFIG.apkDownloadUrl}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-satark-blue to-satark-cyan text-[#030B16] font-bold text-xs uppercase tracking-wider shadow-neon-blue hover:brightness-110 active:scale-95 transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download SATARK for Android</span>
              </a>

              <button
                onClick={handleExportZip}
                disabled={isExportingZip}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-satark-navy border border-satark-cyan/50 text-satark-cyan font-mono font-bold text-xs uppercase tracking-wider hover:bg-satark-cyan/15 active:scale-95 transition flex items-center justify-center gap-2"
              >
                <FileArchive className="w-4 h-4" />
                <span>{isExportingZip ? 'Generating ZIP...' : 'Download Project .ZIP'}</span>
              </button>

              <button
                onClick={() => setQrModalOpen(true)}
                className="w-full sm:w-auto px-5 py-4 rounded-xl glass-panel text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 active:scale-95 transition flex items-center justify-center gap-2"
              >
                <span>QR Code</span>
              </button>
            </div>

            {/* Specs bar */}
            <div className="text-xs text-satark-muted pt-4 flex flex-wrap items-center justify-center gap-4 font-mono">
              <span>Version: <strong className="text-satark-cyan">{SATARK_CONFIG.version}</strong></span>
              <span>•</span>
              <span>Size: <strong className="text-white">{SATARK_CONFIG.apkSize}</strong></span>
              <span>•</span>
              <span>Target: <strong className="text-white">{SATARK_CONFIG.targetAndroid}</strong></span>
            </div>
          </div>
        </div>

        {/* QR Code Modal */}
        {qrModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#071525] border border-satark-cyan/40 p-6 rounded-3xl max-w-sm w-full text-center space-y-4 shadow-2xl relative">
              <button
                onClick={() => setQrModalOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-full bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <SatarkLogo className="w-10 h-10 mx-auto" />
              <h3 className="text-lg font-bold text-white font-display">Scan to Download</h3>
              <p className="text-xs text-satark-muted">Scan with your Android camera to download SATARK APK</p>

              {/* Procedural High-Contrast QR Code Visual */}
              <div className="w-48 h-48 mx-auto bg-white p-3 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="w-full h-full border-4 border-slate-900 p-2 flex flex-col justify-between">
                  <div className="flex justify-between">
                    <div className="w-10 h-10 bg-slate-900 border-2 border-white" />
                    <div className="w-10 h-10 bg-slate-900 border-2 border-white" />
                  </div>
                  <div className="text-center font-mono font-black text-[11px] text-slate-900">
                    SATARK • APK
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="w-10 h-10 bg-slate-900 border-2 border-white" />
                    <div className="w-6 h-6 bg-slate-900" />
                  </div>
                </div>
              </div>

              <div className="text-[11px] font-mono text-satark-cyan">
                Version {SATARK_CONFIG.version} (arm64-v8a)
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 9: ABOUT THE DEVELOPERS
      ────────────────────────────────────────────────────────── */}
      <section id="team" className="py-24 px-6 lg:px-12 border-t border-satark-blue/10 bg-[#030B16]">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase">
              The Engineering Team
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
              THE MINDS BEHIND SATARK.
            </h2>
            <p className="text-satark-muted text-base">
              Three developers. One vision. A safer tomorrow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {DEVELOPERS.map((dev, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className="glass-panel p-8 rounded-3xl border border-satark-blue/20 hover:border-satark-cyan/40 transition flex flex-col justify-between"
              >
                <div className="space-y-5">
                  {/* Avatar / Portrait Badge */}
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${dev.gradient} p-0.5 shadow-md`}>
                    <div className="w-full h-full bg-[#071525] rounded-2xl flex items-center justify-center font-display font-black text-2xl text-white">
                      {dev.avatarText}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white font-display">{dev.name}</h3>
                    <div className="text-xs font-semibold text-satark-cyan uppercase tracking-wider mt-0.5 font-mono">
                      {dev.role}
                    </div>
                    <div className="text-[11px] text-satark-muted mt-1 leading-snug">
                      {dev.primaryArea}
                    </div>
                  </div>

                  <p className="text-xs text-satark-muted leading-relaxed">
                    {dev.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {dev.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx} 
                        className="text-[10px] font-mono font-semibold bg-white/5 text-slate-300 px-2.5 py-1 rounded-md border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social and Contact Links */}
                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-white/5">
                  {dev.github && (
                    <a 
                      href={dev.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="p-2 rounded-lg bg-white/5 text-satark-muted hover:text-white hover:bg-white/10 transition"
                      title={`${dev.name} on GitHub`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {dev.linkedin && (
                    <a 
                      href={dev.linkedin} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="p-2 rounded-lg bg-white/5 text-satark-muted hover:text-white hover:bg-white/10 transition"
                      title={`${dev.name} on LinkedIn`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {dev.email && (
                    <a 
                      href={`mailto:${dev.email}`}
                      className="p-2 rounded-lg bg-white/5 text-satark-muted hover:text-satark-cyan hover:bg-white/10 transition"
                      title={`Email ${dev.name}`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Team Mission Statement */}
          <div className="p-6 rounded-2xl bg-[#071525]/90 border border-satark-blue/20 text-center max-w-2xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-slate-300 font-display">
              "WE BUILT SATARK WITH ONE GOAL — MAKING SAFETY MORE ACCESSIBLE THROUGH TECHNOLOGY."
            </p>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 10: FUTURE VISION & RESEARCH ROADMAP
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-12 border-t border-satark-blue/10 bg-[#071525]/80">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase">
              Looking Forward
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
              THE FUTURE OF PERSONAL SAFETY.
            </h2>
            <p className="text-satark-muted text-base">
              Planned architectural enhancements currently undergoing technical evaluation:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {FUTURE_ROADMAP.map((item, idx) => (
              <div key={idx} className="glass-panel p-7 rounded-2xl border-dashed border-satark-cyan/30 space-y-3">
                <span className="text-[10px] font-mono font-bold text-satark-cyan bg-satark-cyan/10 px-2.5 py-1 rounded-full border border-satark-cyan/30 uppercase">
                  {item.status}
                </span>
                <div className="text-xs font-mono text-satark-muted">{item.quarter}</div>
                <h4 className="text-lg font-bold text-white font-display">{item.title}</h4>
                <p className="text-xs text-satark-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 11: FINAL CINEMATIC CALL TO ACTION
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-12 border-t border-satark-blue/10 bg-gradient-to-b from-[#030B16] to-[#061224] text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-8 relative z-10">
          <div className="w-24 h-24 mx-auto">
            <SatarkLogo className="w-full h-full" glowing />
          </div>

          <h2 className="text-4xl sm:text-6xl font-black text-white font-display tracking-tight">
            STAY AWARE. STAY PREPARED. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-satark-cyan via-satark-blue to-satark-red">
              STAY SATARK.
            </span>
          </h2>

          <p className="text-satark-muted text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Technology cannot eliminate every risk, but the right tools can help people make more informed safety decisions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a 
              href="#download"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-satark-blue to-satark-cyan text-[#030B16] font-bold text-xs uppercase tracking-wider shadow-neon-blue hover:brightness-110 active:scale-95 transition"
            >
              DOWNLOAD SATARK FOR ANDROID
            </a>

            <button
              onClick={handleExportZip}
              disabled={isExportingZip}
              className="px-8 py-4 rounded-xl bg-satark-navy border border-satark-cyan/50 text-satark-cyan font-mono font-bold text-xs uppercase tracking-wider hover:bg-satark-cyan/15 active:scale-95 transition flex items-center gap-2"
            >
              <FileArchive className="w-4 h-4" />
              <span>{isExportingZip ? 'PACKAGING...' : 'EXPORT PROJECT (.ZIP)'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 12: PREMIUM FOOTER
      ────────────────────────────────────────────────────────── */}
      <footer className="border-t border-satark-blue/15 bg-[#02070F] py-12 px-6 lg:px-12 text-xs text-satark-muted">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <SatarkLogo className="w-8 h-8" />
            <div className="text-left">
              <span className="font-display font-bold text-white tracking-wider">PROJECT SATARK</span>
              <span className="block text-[10px] text-satark-muted">"You Are Safer With Awareness"</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-satark-muted font-mono text-[11px]">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#architecture" className="hover:text-white transition">Architecture</a>
            <a href="#tech" className="hover:text-white transition">Technologies</a>
            <a href="#team" className="hover:text-white transition">Developers</a>
            <a href="#download" className="hover:text-white transition">APK Download</a>
          </div>

          <div className="text-satark-muted/70 text-center md:text-right font-mono text-[11px]">
            © {new Date().getFullYear()} SATARK Project. Developed by Dirgh Dewa, Ayush Yadav & Disha Tomar.
          </div>
        </div>
      </footer>

    </div>
  );
}
