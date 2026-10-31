import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  MapPin, 
  AlertOctagon, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Radio, 
  AlertTriangle,
  Compass,
  Building
} from 'lucide-react';
import { SATARK_ASSETS } from '../data/satarkData';

export type ShowcaseTab = 'home' | 'sos' | 'map';

interface ScreenData {
  id: ShowcaseTab;
  tabLabel: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  imageSrc?: string;
  isCustomScreen?: boolean;
}

const SCREENS: ScreenData[] = [
  {
    id: 'home',
    tabLabel: 'Home',
    title: 'Safety Hub & Protection Status',
    subtitle: 'Primary Android Application Dashboard',
    badge: 'LIVE STATUS: 18/100',
    description: 'The real-time command dashboard of SATARK. Displays the on-device safety index (18/100 Low Risk), active threat advisories (Cyber Threat & Device Security, Crime Area Notification), instant one-tap Emergency SOS trigger, and quick safety action shortcuts.',
    highlights: [
      'Live safety status gauge with real-time risk classification',
      'Active background protection indicator and threat notification feeds',
      'Tactile one-tap emergency SOS dispatch banner',
      'Quick action shortcuts for Safe Places, Bluff Call, and Shake SOS triggers'
    ],
    imageSrc: SATARK_ASSETS.screenshots.home
  },
  {
    id: 'sos',
    tabLabel: 'SOS',
    title: 'Emergency SOS Countdown Protocol',
    subtitle: '5-Second Cancelable Dispatch Interface',
    badge: 'EMERGENCY PROTOCOL',
    description: 'The critical emergency trigger workflow. Whether activated via on-screen button, pocket shake gestures, or physical hardware button sequences, a 5-second circular countdown activates with high-contrast pulsing red visuals, allowing users to avert false alarms or immediately override to dispatch help.',
    highlights: [
      'High-visibility 5-second circular countdown timer with pulsating red halo',
      'Immediate alert dispatch override button for zero-second emergency panic',
      'Cancel alert button to prevent accidental false dispatches',
      'Automated background SMS transmission and encrypted GPS coordinate trail'
    ],
    imageSrc: SATARK_ASSETS.screenshots.sos,
    isCustomScreen: true
  },
  {
    id: 'map',
    tabLabel: 'Map',
    title: 'Live Safe Map & Active Tracking',
    subtitle: 'Geospatial Intelligence & Verified Safe Havens',
    badge: 'OPTIMAL ROUTE: 831M',
    description: 'The geospatial tracking interface of SATARK. Utilizes Android Location Services and vector mapping to display the user\'s real-time position, calculated illuminated route, and nearby verified safe sanctuaries: Sanskar Hospital (831m), CISF Security Post (1.6km), Police Station (720m), and Metro Station (1.1km).',
    highlights: [
      'High-precision GPS active tracking corridor with live speed and location breadcrumbs',
      'Dynamic spatial ranking to nearest 24/7 hospitals, CISF security posts, and police booths',
      'Categorized place filters: Hospitals, Police & CISF, Safe Spots, Transport, Pharmacies',
      'Direct one-tap navigation guidance and emergency phone contact hotlines'
    ],
    imageSrc: SATARK_ASSETS.screenshots.map
  }
];

export const AppShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('home');
  const [sosTimer, setSosTimer] = useState(5);

  const activeScreenIndex = SCREENS.findIndex((s) => s.id === activeTab);
  const currentScreen = SCREENS[activeScreenIndex];

  const handleNext = () => {
    const nextIdx = (activeScreenIndex + 1) % SCREENS.length;
    setActiveTab(SCREENS[nextIdx].id);
  };

  const handlePrev = () => {
    const prevIdx = (activeScreenIndex - 1 + SCREENS.length) % SCREENS.length;
    setActiveTab(SCREENS[prevIdx].id);
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12 border border-satark-cyan/30 text-left relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-satark-blue/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Header bar */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-satark-navy border border-satark-cyan/30 text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5 text-satark-cyan" />
          <span>Actual Application Interface</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
          EXPLORE SATARK IN ACTION.
        </h2>
        <p className="text-satark-muted text-base leading-relaxed">
          Inspect the latest genuine Android application screens designed for speed, clarity, and decisive action during emergency conditions.
        </p>

        {/* 3 Navigation Tabs: Home, SOS, Map */}
        <div className="pt-4 flex items-center justify-center gap-2 sm:gap-3">
          {SCREENS.map((screen) => {
            const isSelected = activeTab === screen.id;
            return (
              <button
                key={screen.id}
                onClick={() => setActiveTab(screen.id)}
                className={`px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 active:scale-95 flex items-center gap-2 ${
                  isSelected
                    ? 'bg-gradient-to-r from-satark-blue to-satark-cyan text-[#030B16] shadow-neon-blue'
                    : 'bg-[#071525] text-satark-muted hover:text-white border border-white/10 hover:border-satark-cyan/30'
                }`}
              >
                {screen.id === 'home' && <Shield className="w-3.5 h-3.5" />}
                {screen.id === 'sos' && <AlertOctagon className="w-3.5 h-3.5" />}
                {screen.id === 'map' && <MapPin className="w-3.5 h-3.5" />}
                <span>{screen.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Side: Screenshot Details & Workflow Highlights */}
        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.25 }}
              className="space-y-5 bg-[#05101E]/95 p-6 sm:p-8 rounded-3xl border border-satark-blue/20 shadow-xl"
            >
              {/* Badge & Subtitle */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[10px] font-mono font-bold text-satark-cyan bg-satark-cyan/15 border border-satark-cyan/40 px-3 py-1 rounded-full uppercase tracking-wider">
                  {currentScreen.badge}
                </span>
                <span className="text-xs text-satark-muted font-mono">
                  {currentScreen.subtitle}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-black text-white font-display">
                {currentScreen.title}
              </h3>

              {/* Description */}
              <p className="text-satark-muted text-sm sm:text-base leading-relaxed">
                {currentScreen.description}
              </p>

              {/* Architectural Highlights */}
              <div className="pt-2 space-y-3">
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider block">
                  Interface & Engineering Highlights:
                </span>
                <ul className="space-y-2.5">
                  {currentScreen.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-satark-cyan flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Screen Stepper Controls */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-satark-muted">
                  Screen {activeScreenIndex + 1} of {SCREENS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition active:scale-95 flex items-center gap-1"
                    title="Previous Screen"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2 rounded-lg bg-satark-blue/20 hover:bg-satark-blue/30 text-satark-cyan hover:text-white transition active:scale-95 flex items-center gap-1 font-bold"
                    title="Next Screen"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Realistic Smartphone Mockup Displaying Genuine Screenshots */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-[320px] sm:w-[350px] h-[670px] sm:h-[710px] bg-[#071322] rounded-[48px] p-2.5 shadow-2xl border-4 border-slate-700/70 shadow-cyan-500/20 flex flex-col justify-between overflow-hidden select-none">
            
            {/* Ambient chassis reflection */}
            <div className="absolute top-0 right-0 w-32 h-64 bg-white/5 rounded-bl-full pointer-events-none" />

            {/* Smartphone Top Speaker & Camera Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-[#040913] rounded-b-2xl z-40 flex items-center justify-center">
              <div className="w-10 h-1 bg-slate-700 rounded-full" />
            </div>

            {/* Internal Screen Viewport: 100% genuine aspect ratio, no cropping */}
            <div className="relative w-full h-full rounded-[40px] overflow-hidden bg-[#030914] flex items-center justify-center">
              <AnimatePresence mode="wait">
                
                {/* 1. HOME SCREEN: Real Screenshot */}
                {activeTab === 'home' && (
                  <motion.div
                    key="screen-home"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full flex items-center justify-center bg-white"
                  >
                    <img
                      src={currentScreen.imageSrc}
                      alt="SATARK Android Home Screen / Safety Hub"
                      className="w-full h-full object-contain select-none"
                    />
                  </motion.div>
                )}

                {/* 2. SOS SCREEN: High-Fidelity SATARK SOS Countdown Interface */}
                {activeTab === 'sos' && (
                  <motion.div
                    key="screen-sos"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full bg-[#050005] flex flex-col justify-between p-6 pt-9 text-white font-sans text-center"
                  >
                    {/* Top status bar */}
                    <div className="flex justify-between items-center text-[10px] font-semibold text-slate-400">
                      <span>7:00</span>
                      <span>5.99 KB/s • 📶 36%</span>
                    </div>

                    <div className="space-y-4 my-auto">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/50 text-red-400 text-[10px] font-mono font-bold uppercase tracking-wider">
                        <AlertOctagon className="w-3.5 h-3.5 animate-pulse" />
                        <span>EMERGENCY PROTOCOL ENGAGED</span>
                      </div>

                      {/* Pulsing circular countdown */}
                      <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full border-4 border-red-500/30 animate-ping" />
                        <div className="absolute inset-2 rounded-full border-2 border-red-500/60" />
                        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-red-600 to-rose-700 flex flex-col items-center justify-center shadow-neon-red">
                          <span className="text-5xl font-black font-display text-white">{sosTimer}</span>
                          <span className="text-[10px] font-mono tracking-widest text-red-100 uppercase">SECONDS</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-lg font-bold text-white">Alerting Emergency Guardians</h4>
                        <p className="text-xs text-slate-300 max-w-xs mx-auto leading-relaxed">
                          Broadcasting encrypted GPS coordinates, active movement trail, and battery telemetry.
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/20 text-[11px] text-red-200 text-left space-y-1">
                        <div className="font-bold flex items-center gap-1.5">
                          <Radio className="w-3 h-3 text-red-400 animate-pulse" />
                          <span>Emergency Contacts: 3 Configured</span>
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Automated SMS dispatch scheduled on countdown zero.
                        </div>
                      </div>
                    </div>

                    {/* Cancel button */}
                    <div className="space-y-2 pb-2">
                      <button
                        onClick={() => setSosTimer(sosTimer > 1 ? sosTimer - 1 : 5)}
                        className="w-full py-3.5 rounded-2xl bg-white text-red-600 font-black text-xs uppercase tracking-wider shadow-lg active:scale-95 transition"
                      >
                        CANCEL ALERT
                      </button>
                      <span className="text-[10px] text-slate-500 font-mono block">
                        Tap button above to simulate cancellation
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* 3. MAP SCREEN: Real Screenshot */}
                {activeTab === 'map' && (
                  <motion.div
                    key="screen-map"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full flex items-center justify-center bg-[#071322]"
                  >
                    <img
                      src={currentScreen.imageSrc}
                      alt="SATARK Android Live Safe Map Screenshot"
                      className="w-full h-full object-contain select-none"
                    />
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Bottom Home Indicator Bar */}
            <div className="w-32 h-1 bg-slate-600/70 rounded-full mx-auto my-1" />
          </div>
        </div>

      </div>
    </div>
  );
};
