import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, MapPin, AlertOctagon, PhoneCall, Sparkles, FileText, CheckCircle2, ChevronRight, Building, Radio } from 'lucide-react';
import { SatarkLogo } from './SatarkLogo';

interface ShowcaseScreen {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  screenType: 'hub' | 'sos' | 'map' | 'places' | 'ai' | 'reports';
}

const SHOWCASE_SCREENS: ShowcaseScreen[] = [
  {
    id: 'hub',
    title: 'Safety Hub & Real-Time Status',
    subtitle: 'Primary Command Dashboard',
    badge: 'LIVE TELEMETRY',
    description: 'The core interface displaying real-time safety scores (e.g. 18/100 Low Risk), active threat advisories, device sensor status, and prominent emergency dispatch shortcuts.',
    highlights: [
      'Live risk index gauge with color-coded safety rating',
      'Device security and permission auditing banner',
      'One-tap tactile access to emergency SOS and safe tools'
    ],
    screenType: 'hub'
  },
  {
    id: 'sos',
    title: 'Emergency SOS Protocol',
    subtitle: '5-Second Cancelable Dispatch',
    badge: 'CRITICAL OVERRIDE',
    description: 'Triggered via UI tap, pocket shake gestures, or physical hardware button sequences. Provides a 5-second cancelable window to avert false alarms before multi-channel broadcasting.',
    highlights: [
      'Pulsing high-visibility circular countdown',
      'Instant override to dispatch immediately',
      'SMS alerts & live GPS coordinate trail dispatched to guardians'
    ],
    screenType: 'sos'
  },
  {
    id: 'map',
    title: 'Live Telemetry & Navigation',
    subtitle: 'Encrypted Geospatial Breadcrumbs',
    badge: 'ACCURACY ±3M',
    description: 'Combines Android FusedLocationProvider with OpenStreetMap vector rendering. Displays user breadcrumbs, path corridors, and accuracy indicators.',
    highlights: [
      'Low-battery consumption GPS streaming',
      'Continuous breadcrumb trail recording during active trips',
      'Dynamic day/night high-contrast tactical styling'
    ],
    screenType: 'map'
  },
  {
    id: 'places',
    title: 'Nearby Safe Places & CISF Hubs',
    subtitle: 'Verified Safe Havens',
    badge: 'VERIFIED SANCTUARY',
    description: 'Instant spatial discovery of nearest 24/7 facilities: Central Armed Police/CISF posts, hospitals, police booths, metro security, and well-lit shelters.',
    highlights: [
      'Sub-second Haversine distance calculation to nearest refuge',
      'Turn-by-turn guidance prioritizing populated routes',
      'Direct emergency facility contact hotlines'
    ],
    screenType: 'places'
  },
  {
    id: 'ai',
    title: 'Contextual AI Assistant',
    subtitle: 'Intelligent Risk Modeling',
    badge: 'ON-DEVICE ML',
    description: 'Context-aware neural classification engine analyzing ambient factors (time, isolated corridors, abnormal movement) to deliver proactive safety recommendations.',
    highlights: [
      'Completely on-device inference for total user privacy',
      'Categorizes situations into Low, Medium, and High risk',
      'Never uploads private sensor streams to external clouds'
    ],
    screenType: 'ai'
  },
  {
    id: 'reports',
    title: 'Community Incident Reports',
    subtitle: 'Crowdsourced Awareness',
    badge: 'COMMUNITY SAFETY',
    description: 'Enables users to review verified incident alerts such as broken street lighting, deserted construction zones, or suspicious activity within a 5km radius.',
    highlights: [
      'Community caution markers with verified timestamps',
      'Hardware and sensor self-test diagnostic tool',
      'Report submission with location privacy masking'
    ],
    screenType: 'reports'
  }
];

export const AppShowcase: React.FC = () => {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const activeScreen = SHOWCASE_SCREENS[activeScreenIndex];

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-12 border border-satark-cyan/30 text-left relative overflow-hidden">
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
        <span className="text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase">
          Tactical Interface
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
          EXPLORE SATARK IN ACTION.
        </h2>
        <p className="text-satark-muted text-base">
          Inspect key screens and workflows designed for clarity under high-stress emergency conditions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Side: Interactive Screen Switcher Navigation & Details */}
        <div className="lg:col-span-7 space-y-6">
          {/* Pills Selector */}
          <div className="flex flex-wrap gap-2">
            {SHOWCASE_SCREENS.map((screen, idx) => (
              <button
                key={screen.id}
                onClick={() => setActiveScreenIndex(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition active:scale-95 ${
                  activeScreenIndex === idx
                    ? 'bg-satark-blue text-white shadow-neon-blue font-bold border border-satark-cyan/50'
                    : 'bg-[#071525] text-satark-muted hover:text-white border border-white/5'
                }`}
              >
                {screen.title.split(' ')[0]} {screen.title.split(' ')[1] || ''}
              </button>
            ))}
          </div>

          {/* Active Screen Information Card */}
          <motion.div
            key={activeScreen.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4 bg-[#05101E]/90 p-6 sm:p-8 rounded-2xl border border-satark-blue/20"
          >
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono font-bold text-satark-cyan bg-satark-cyan/10 border border-satark-cyan/30 px-3 py-1 rounded-full uppercase">
                {activeScreen.badge}
              </span>
              <span className="text-xs text-satark-muted font-mono">{activeScreen.subtitle}</span>
            </div>

            <h3 className="text-2xl font-bold text-white font-display">
              {activeScreen.title}
            </h3>

            <p className="text-satark-muted text-sm sm:text-base leading-relaxed">
              {activeScreen.description}
            </p>

            <div className="pt-2 space-y-2.5">
              <span className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider block">
                Key Architectural Highlights:
              </span>
              {activeScreen.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-satark-cyan flex-shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Side: High-Fidelity Interactive Screen Preview Frame */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-[300px] sm:w-[330px] h-[600px] bg-[#0A1626] rounded-[44px] p-2.5 shadow-2xl border-4 border-slate-700/60 shadow-cyan-500/20 relative overflow-hidden select-none">
            {/* Phone notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-[#040913] rounded-b-xl z-40 flex items-center justify-center">
              <div className="w-10 h-1 bg-slate-700 rounded-full" />
            </div>

            {/* Screen inner */}
            <div className="w-full h-full bg-[#05101E] rounded-[36px] overflow-hidden flex flex-col justify-between pt-6 text-white font-sans text-xs">
              
              {/* Top header */}
              <div className="px-4 py-2 flex items-center justify-between border-b border-white/5 bg-[#071525]">
                <div className="flex items-center gap-1.5">
                  <SatarkLogo className="w-4 h-4" />
                  <span className="font-display font-bold text-sm tracking-wide text-white">SATARK</span>
                </div>
                <span className="text-[9px] font-mono text-satark-cyan bg-satark-cyan/15 px-2 py-0.5 rounded-full">
                  {activeScreen.badge}
                </span>
              </div>

              {/* Dynamic screen display */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {activeScreen.screenType === 'hub' && (
                  <div className="space-y-3">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-left">
                      <div className="text-[10px] text-emerald-400 font-bold uppercase">SAFETY STATUS • LIVE</div>
                      <div className="text-3xl font-black font-display text-white mt-1">18 <span className="text-sm text-slate-400">/ 100</span></div>
                      <div className="text-xs text-emerald-400 font-bold uppercase mt-0.5">LOW RISK</div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full mt-2">
                        <div className="w-1/5 bg-emerald-500 h-full rounded-full" />
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white p-3 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertOctagon className="w-5 h-5" />
                        <div>
                          <div className="font-bold text-xs">Emergency SOS</div>
                          <div className="text-[10px] text-white/80">Tap for instant dispatch</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                )}

                {activeScreen.screenType === 'sos' && (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8">
                    <div className="w-24 h-24 rounded-full border-4 border-satark-red bg-satark-red/20 flex items-center justify-center text-4xl font-black font-display text-satark-red animate-pulse">
                      5s
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-white">SOS Trigger Activated</h4>
                      <p className="text-[11px] text-slate-300">Sending encrypted GPS coordinates to emergency guardians...</p>
                    </div>
                    <div className="w-full py-2.5 rounded-xl bg-white text-satark-red font-bold text-xs uppercase">
                      Cancel Countdown
                    </div>
                  </div>
                )}

                {activeScreen.screenType === 'map' && (
                  <div className="space-y-3">
                    <div className="h-44 rounded-xl bg-slate-900 border border-satark-blue/30 relative overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 cyber-grid opacity-50" />
                      <div className="w-4 h-4 rounded-full bg-satark-cyan border-2 border-white animate-ping absolute" />
                      <div className="w-4 h-4 rounded-full bg-satark-cyan border-2 border-white relative z-10" />
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <div className="text-xs font-bold text-white">Active GPS Corridor</div>
                      <div className="text-[10px] text-satark-muted">Latitude: 28.6139° N • Speed: 4.2 km/h</div>
                    </div>
                  </div>
                )}

                {activeScreen.screenType === 'places' && (
                  <div className="space-y-2">
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4 text-satark-cyan" />
                        <div>
                          <div className="font-bold text-xs text-white">CISF Station 12</div>
                          <div className="text-[10px] text-satark-muted">Metro Line 3 Entry</div>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-satark-cyan">350m</span>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-emerald-400" />
                        <div>
                          <div className="font-bold text-xs text-white">City Police Booth</div>
                          <div className="text-[10px] text-satark-muted">Staff on Duty</div>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-400">580m</span>
                    </div>
                  </div>
                )}

                {activeScreen.screenType === 'ai' && (
                  <div className="space-y-3">
                    <div className="bg-satark-blue/15 p-4 rounded-xl border border-satark-cyan/30 text-left">
                      <div className="flex items-center gap-1.5 text-satark-cyan font-mono text-[10px] font-bold">
                        <Sparkles className="w-3.5 h-3.5" /> ON-DEVICE INFERENCE
                      </div>
                      <div className="text-sm font-bold text-white mt-1">Context Analysis</div>
                      <p className="text-[11px] text-slate-300 mt-1">
                        Ambient parameters calibrated. Acceleration steady, route populated. Risk status verified normal.
                      </p>
                    </div>
                  </div>
                )}

                {activeScreen.screenType === 'reports' && (
                  <div className="space-y-2">
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <div className="text-xs font-bold text-white">Community Alert</div>
                      <div className="text-[10px] text-amber-400 mt-0.5">⚠️ Unlit crossroad reported 900m East</div>
                      <div className="text-[9px] text-satark-muted mt-1">Reported 22m ago by verified user</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom bar preview */}
              <div className="p-3 bg-[#071525] border-t border-white/10 flex items-center justify-around text-slate-400 text-[10px]">
                <span className="text-satark-cyan font-bold">Hub</span>
                <span>Map</span>
                <span className="w-6 h-6 rounded-full bg-satark-blue/30 flex items-center justify-center text-white">S</span>
                <span>Reports</span>
                <span>AI</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
