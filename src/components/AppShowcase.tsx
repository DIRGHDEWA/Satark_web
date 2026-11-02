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
  PhoneCall,
  Phone,
  PhoneOff,
  CloudRain,
  Wind,
  ShieldCheck,
  Send,
  Navigation,
  ExternalLink,
  Cpu,
  Layers,
  Compass,
  Building,
  Volume2
} from 'lucide-react';
import { SATARK_FEATURES, FeatureCategory, SatarkFeature, SATARK_ASSETS } from '../data/satarkData';
import { SatarkLogo } from './SatarkLogo';

export const AppShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FeatureCategory>('all');
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>('sos');
  const [sosCountdown, setSosCountdown] = useState<number>(5);
  const [isSosActive, setIsSosActive] = useState<boolean>(false);
  const [callAnswered, setCallAnswered] = useState<boolean>(false);
  const [analyzedHazard, setAnalyzedHazard] = useState<boolean>(false);

  // Filter features based on category tab
  const filteredFeatures = selectedCategory === 'all' 
    ? SATARK_FEATURES 
    : SATARK_FEATURES.filter(f => f.category === selectedCategory);

  // Current active feature
  const currentFeature = SATARK_FEATURES.find(f => f.id === selectedFeatureId) || SATARK_FEATURES[0];
  const currentIndex = filteredFeatures.findIndex(f => f.id === selectedFeatureId);

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % filteredFeatures.length;
    setSelectedFeatureId(filteredFeatures[nextIdx].id);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + filteredFeatures.length) % filteredFeatures.length;
    setSelectedFeatureId(filteredFeatures[prevIdx].id);
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12 border border-satark-cyan/30 text-left relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-satark-blue/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-satark-red/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header bar */}
      <div className="text-center max-w-4xl mx-auto space-y-4 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-satark-navy border border-satark-cyan/30 text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5 text-satark-cyan" />
          <span>Interactive Application Gallery</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight">
          EXPLORE SATARK IN ACTION.
        </h2>
        <p className="text-satark-muted text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          Explore all 9 core capabilities of the SATARK personal safety Android application across emergency dispatch, geospatial intelligence, and on-device cybersecurity.
        </p>

        {/* 3 Categories + All Filter Tabs */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedFeatureId(SATARK_FEATURES[0].id);
            }}
            className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 active:scale-95 ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-satark-blue to-satark-cyan text-[#030B16] shadow-neon-blue'
                : 'bg-[#071525] text-satark-muted hover:text-white border border-white/10'
            }`}
          >
            All Features (9)
          </button>
          <button
            onClick={() => {
              setSelectedCategory('emergency');
              setSelectedFeatureId('sos');
            }}
            className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 active:scale-95 flex items-center gap-1.5 ${
              selectedCategory === 'emergency'
                ? 'bg-satark-red text-white shadow-neon-red'
                : 'bg-[#071525] text-satark-muted hover:text-white border border-white/10'
            }`}
          >
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>Emergency & Safety (4)</span>
          </button>
          <button
            onClick={() => {
              setSelectedCategory('location');
              setSelectedFeatureId('safe-map');
            }}
            className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 active:scale-95 flex items-center gap-1.5 ${
              selectedCategory === 'location'
                ? 'bg-satark-cyan text-[#030B16] shadow-neon-blue font-black'
                : 'bg-[#071525] text-satark-muted hover:text-white border border-white/10'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Location & Environment (3)</span>
          </button>
          <button
            onClick={() => {
              setSelectedCategory('intelligence');
              setSelectedFeatureId('ai-assistant');
            }}
            className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 active:scale-95 flex items-center gap-1.5 ${
              selectedCategory === 'intelligence'
                ? 'bg-satark-blue text-white shadow-neon-blue'
                : 'bg-[#071525] text-satark-muted hover:text-white border border-white/10'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>AI & Device Security (2)</span>
          </button>
        </div>

        {/* Feature Selector Chips Grid */}
        <div className="pt-3 flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
          {filteredFeatures.map((feat) => {
            const isSelected = selectedFeatureId === feat.id;
            return (
              <button
                key={feat.id}
                onClick={() => setSelectedFeatureId(feat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 active:scale-95 flex items-center gap-1.5 border ${
                  isSelected
                    ? 'bg-[#0E2749] border-satark-cyan text-satark-cyan shadow-sm font-bold'
                    : 'bg-[#040D1A]/90 border-white/10 text-slate-300 hover:border-satark-cyan/40 hover:text-white'
                }`}
              >
                {feat.id === 'sos' && <AlertOctagon className="w-3 h-3 text-red-400" />}
                {feat.id === 'crime-alerts' && <AlertTriangle className="w-3 h-3 text-red-400" />}
                {feat.id === 'bluff-call' && <PhoneCall className="w-3 h-3 text-emerald-400" />}
                {feat.id === 'report-hazard' && <Sparkles className="w-3 h-3 text-cyan-400" />}
                {feat.id === 'safe-map' && <MapPin className="w-3 h-3 text-cyan-400" />}
                {feat.id === 'aqi-alerts' && <Wind className="w-3 h-3 text-amber-400" />}
                {feat.id === 'weather-advisory' && <CloudRain className="w-3 h-3 text-blue-400" />}
                {feat.id === 'ai-assistant' && <Sparkles className="w-3 h-3 text-cyan-400" />}
                {feat.id === 'cyber-threat' && <ShieldCheck className="w-3 h-3 text-red-400" />}
                <span>{feat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Details on Left, Smartphone on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Side: Feature Breakdown & Safety Value */}
        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFeature.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.25 }}
              className="space-y-5 bg-[#05101E]/95 p-6 sm:p-8 rounded-3xl border border-satark-blue/20 shadow-xl"
            >
              {/* Category, Status Badge & Tagline */}
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider border ${
                  currentFeature.statusColor === 'red'
                    ? 'text-red-400 bg-red-950/60 border-red-500/40'
                    : currentFeature.statusColor === 'green'
                    ? 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40'
                    : currentFeature.statusColor === 'amber'
                    ? 'text-amber-400 bg-amber-950/60 border-amber-500/40'
                    : 'text-satark-cyan bg-satark-cyan/15 border-satark-cyan/40'
                }`}>
                  {currentFeature.statusBadge}
                </span>
                <span className="text-xs text-satark-muted font-mono">
                  {currentFeature.categoryLabel}
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white font-display">
                  {currentFeature.name}
                </h3>
                <div className="text-xs font-mono font-semibold text-satark-cyan mt-1">
                  {currentFeature.tagline}
                </div>
              </div>

              {/* Description */}
              <p className="text-satark-muted text-sm sm:text-base leading-relaxed">
                {currentFeature.description}
              </p>

              {/* Real-World Safety Rationale */}
              <div className="p-4 rounded-2xl bg-[#07182E] border border-satark-blue/30 space-y-1.5">
                <div className="text-xs font-mono font-bold text-satark-cyan uppercase tracking-wider flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-satark-cyan" />
                  <span>Real-World Safety Rationale</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {currentFeature.safetyImpact}
                </p>
              </div>

              {/* Architectural Highlights */}
              <div className="pt-1 space-y-2.5">
                <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider block">
                  Engineering & Operational Highlights:
                </span>
                <ul className="space-y-2">
                  {currentFeature.keyHighlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-satark-cyan flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technology Tags */}
              <div className="pt-2">
                <span className="text-[10px] font-mono text-satark-muted uppercase tracking-widest block mb-2">
                  Technologies Utilized
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentFeature.engineeringTech.map((tech, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#040913] border border-satark-blue/30 text-[11px] font-mono text-satark-cyan"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stepper Navigation */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-satark-muted">
                  Feature {currentIndex + 1} of {filteredFeatures.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition active:scale-95 flex items-center gap-1"
                    title="Previous Feature"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2 rounded-lg bg-satark-blue/20 hover:bg-satark-blue/30 text-satark-cyan hover:text-white transition active:scale-95 flex items-center gap-1 font-bold"
                    title="Next Feature"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: High-Fidelity Smartphone Chassis Rendering Exact App Screen */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-[320px] sm:w-[350px] h-[670px] sm:h-[720px] bg-[#071322] rounded-[48px] p-2.5 shadow-2xl border-4 border-slate-700/80 shadow-cyan-500/20 flex flex-col justify-between overflow-hidden select-none">
            
            {/* Ambient chassis reflection */}
            <div className="absolute top-0 right-0 w-32 h-64 bg-white/5 rounded-bl-full pointer-events-none" />

            {/* Smartphone Top Speaker & Camera Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-[#040913] rounded-b-2xl z-40 flex items-center justify-center">
              <div className="w-10 h-1 bg-slate-700 rounded-full" />
            </div>

            {/* Internal Screen Viewport */}
            <div className="relative w-full h-full rounded-[40px] overflow-hidden bg-[#030914] flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                
                {/* 1. SOS SCREEN */}
                {currentFeature.id === 'sos' && (
                  <motion.div
                    key="screen-sos"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full bg-[#050005] flex flex-col justify-between p-6 pt-9 text-white font-sans text-center relative overflow-hidden"
                  >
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
                          <span className="text-5xl font-black font-display text-white">{sosCountdown}</span>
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

                    <div className="space-y-2 pb-2">
                      <button
                        onClick={() => setSosCountdown(sosCountdown > 1 ? sosCountdown - 1 : 5)}
                        className="w-full py-3.5 rounded-2xl bg-white text-red-600 font-black text-xs uppercase tracking-wider shadow-lg active:scale-95 transition"
                      >
                        CANCEL ALERT
                      </button>
                      <button
                        onClick={() => setSosCountdown(0)}
                        className="w-full py-2.5 rounded-xl bg-red-600 text-white font-bold text-[10px] uppercase tracking-wider hover:bg-red-500 active:scale-95 transition"
                      >
                        OVERRIDE & DISPATCH NOW
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 2. CRIME & HARASSMENT ALERTS (Exact match to screenshot) */}
                {currentFeature.id === 'crime-alerts' && (
                  <motion.div
                    key="screen-crime"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full bg-[#050D1A] flex flex-col justify-between p-5 pt-8 text-white font-sans text-left relative overflow-y-auto"
                  >
                    <div className="space-y-4">
                      {/* Top Bar */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
                            <AlertTriangle className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-base font-bold text-white">Crime & Harassment Alerts</h4>
                            <div className="text-[11px] font-semibold text-red-400">Severity Level: High</div>
                          </div>
                        </div>
                      </div>

                      {/* Summary Banner */}
                      <div className="p-3.5 rounded-2xl bg-[#09182E] border border-white/5 space-y-1">
                        <p className="text-xs text-slate-200 leading-snug">
                          2 verified incident reports flagged in the past 3 hours near industrial crossings and unlit corridors.
                        </p>
                        <span className="text-[10px] text-satark-muted font-mono block">Updated 12m ago</span>
                      </div>

                      {/* Recent Incidents Nearby */}
                      <div className="space-y-2.5">
                        <div className="text-xs font-bold text-white tracking-wide">Recent Incidents Nearby</div>
                        
                        {/* Incident 1 */}
                        <div className="p-3 rounded-2xl bg-[#081527] border border-red-500/20 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-bold text-slate-100">Harassment & Group Stalking</div>
                            <div className="text-[10px] text-satark-muted mt-0.5">420m away • 2h ago</div>
                          </div>
                          <span className="text-[9px] font-bold text-red-400 bg-red-950/70 border border-red-500/40 px-2 py-0.5 rounded-full uppercase">
                            High Threat
                          </span>
                        </div>

                        {/* Incident 2 */}
                        <div className="p-3 rounded-2xl bg-[#081527] border border-rose-500/20 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-bold text-slate-100">Pitch-black Streetlight Outage</div>
                            <div className="text-[10px] text-satark-muted mt-0.5">650m away • 35m ago</div>
                          </div>
                          <span className="text-[9px] font-bold text-rose-300 bg-rose-950/70 border border-rose-500/40 px-2 py-0.5 rounded-full uppercase">
                            Environmental Risk
                          </span>
                        </div>

                        {/* Incident 3 */}
                        <div className="p-3 rounded-2xl bg-[#081527] border border-amber-500/20 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-bold text-slate-100">Desolate Pedestrian Subway</div>
                            <div className="text-[10px] text-satark-muted mt-0.5">1.1 km away • 5h ago</div>
                          </div>
                          <span className="text-[9px] font-bold text-amber-300 bg-amber-950/70 border border-amber-500/40 px-2 py-0.5 rounded-full uppercase">
                            Caution
                          </span>
                        </div>
                      </div>

                      {/* Active Patrol Banner */}
                      <div className="p-3.5 rounded-2xl bg-satark-blue/15 border border-satark-blue/40 text-[11px] text-satark-cyan space-y-1">
                        <div className="font-bold flex items-center gap-1.5">
                          <Radio className="w-3.5 h-3.5 text-satark-cyan animate-pulse" />
                          <span>Active Patrol: PCR Van Eagle-6 dispatched</span>
                        </div>
                        <div className="text-[10px] text-slate-300">
                          Nearest: Sector 4 Metro Police Outpost (350m) • Peak risk: 20:30 - 05:00 IST
                        </div>
                      </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="grid grid-cols-2 gap-2 pt-4">
                      <button className="py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold transition">
                        Dismiss
                      </button>
                      <button className="py-2.5 rounded-xl bg-[#0A2548] border border-satark-blue/50 text-satark-cyan text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition">
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Call 112</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 3. TACTICAL BLUFF CALL */}
                {currentFeature.id === 'bluff-call' && (
                  <motion.div
                    key="screen-bluff"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full bg-[#030A14] flex flex-col justify-between p-6 pt-10 text-white font-sans text-center relative overflow-hidden"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-satark-cyan tracking-widest uppercase">
                        INCOMING TACTICAL CALL
                      </span>
                      <h3 className="text-2xl font-black text-white font-display">Dad (Family)</h3>
                      <div className="text-xs text-satark-muted font-mono">+91 98765 43210</div>
                    </div>

                    {/* Avatar with pulsing caller ring */}
                    <div className="relative w-32 h-32 mx-auto flex items-center justify-center my-auto">
                      <div className="absolute inset-0 rounded-full border-2 border-emerald-400/40 animate-ping" />
                      <div className="absolute -inset-3 rounded-full border border-emerald-500/20" />
                      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-700 flex items-center justify-center shadow-neon-blue">
                        <Phone className="w-10 h-10 text-white animate-bounce" />
                      </div>
                    </div>

                    {/* Tip Card */}
                    <div className="p-3 rounded-xl bg-[#081525] border border-emerald-500/20 text-[10px] text-emerald-200 text-left space-y-1">
                      <div className="font-bold flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-emerald-400" />
                        <span>Discreet Exit Tip:</span>
                      </div>
                      <p className="text-slate-300 leading-snug">
                        Answer this realistic call to comfortably excuse yourself from any unsafe social gathering or taxi.
                      </p>
                    </div>

                    {/* Call Actions */}
                    <div className="flex items-center justify-around pt-4 pb-2">
                      <div className="flex flex-col items-center gap-1">
                        <button 
                          onClick={() => setCallAnswered(false)}
                          className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center shadow-lg active:scale-95 transition"
                        >
                          <PhoneOff className="w-6 h-6 text-white" />
                        </button>
                        <span className="text-[10px] text-slate-400">Decline</span>
                      </div>

                      <div className="flex flex-col items-center gap-1">
                        <button 
                          onClick={() => setCallAnswered(true)}
                          className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center shadow-neon-blue active:scale-95 transition"
                        >
                          <Phone className="w-6 h-6 text-white" />
                        </button>
                        <span className="text-[10px] text-emerald-400 font-bold">
                          {callAnswered ? 'Connected' : 'Answer'}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 4. REPORT COMMUNITY HAZARD (Exact match to screenshot) */}
                {currentFeature.id === 'report-hazard' && (
                  <motion.div
                    key="screen-report"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full bg-[#050E1B] flex flex-col justify-between p-5 pt-8 text-white font-sans text-left relative overflow-y-auto"
                  >
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-lg font-bold text-white">Report Community Hazard</h4>
                        <div className="text-[10px] text-satark-muted">Verified crowd intelligence helps protect solo commuters</div>
                      </div>

                      {/* Precise Location Field */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-satark-cyan">Precise Location / Landmark</label>
                        <div className="p-2.5 rounded-xl bg-[#09192F] border border-satark-blue/30 flex items-center gap-2 text-xs text-white">
                          <MapPin className="w-3.5 h-3.5 text-satark-cyan" />
                          <span className="truncate">Near University North Gate & C</span>
                        </div>
                      </div>

                      {/* Description Textarea */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-satark-muted">Incident Description</label>
                        <div className="p-2.5 rounded-xl bg-[#09192F] border border-white/10 text-xs text-slate-300 min-h-[50px]">
                          {analyzedHazard 
                            ? 'High-mast streetlamps completely unpowered for 400m along railway pedestrian corridor.' 
                            : 'Pitch black road with 4 broken streetlamps. People gathering suspiciously...'}
                        </div>
                      </div>

                      {/* Gemini AI Action Pill */}
                      <button 
                        onClick={() => setAnalyzedHazard(!analyzedHazard)}
                        className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-satark-blue to-satark-cyan text-[#030B16] font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Analyze & Structure with Gemini AI</span>
                      </button>

                      {/* Incident Title */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-satark-muted">Incident Title / Headline</label>
                        <div className="p-2 rounded-xl bg-[#09192F] border border-white/10 text-xs text-slate-200">
                          {analyzedHazard ? 'Broken High-Mast Streetlights (400m Corridor)' : 'Unlit street near gate'}
                        </div>
                      </div>

                      {/* Category Pills */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-satark-muted">INCIDENT CATEGORY</label>
                        <div className="flex flex-wrap gap-1.5">
                          {['Harassment', 'Physical Threat', 'Stalking', 'Suspicious Activity', 'Poor Lighting / Broken Streetlight', 'Desolate Area', 'Road Hazard'].map((cat, i) => (
                            <span 
                              key={i} 
                              className={`text-[9px] px-2 py-1 rounded-md border ${
                                cat.includes('Lighting') 
                                  ? 'bg-satark-blue/30 border-satark-cyan text-satark-cyan font-bold' 
                                  : 'bg-[#081525] border-white/10 text-slate-300'
                              }`}
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button className="w-full py-2.5 rounded-xl bg-satark-cyan text-[#030B16] font-bold text-xs uppercase tracking-wider mt-3 active:scale-95 transition">
                      Submit Verified Report
                    </button>
                  </motion.div>
                )}

                {/* 5. LIVE SAFE MAP SCREEN (Real Screenshot) */}
                {currentFeature.id === 'safe-map' && (
                  <motion.div
                    key="screen-map"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full flex items-center justify-center bg-[#071322]"
                  >
                    <img
                      src={currentFeature.imageSrc}
                      alt="SATARK Android Live Safe Map Screenshot"
                      className="w-full h-full object-contain select-none"
                    />
                  </motion.div>
                )}

                {/* 6. HIGH AQI & RESPIRATORY ALERTS */}
                {currentFeature.id === 'aqi-alerts' && (
                  <motion.div
                    key="screen-aqi"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full bg-[#0E150F] flex flex-col justify-between p-5 pt-8 text-white font-sans text-left relative overflow-y-auto"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500">
                          <Wind className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-white">High AQI Respiratory Zone</h4>
                          <div className="text-[11px] font-semibold text-amber-400">Severity Level: Moderate</div>
                        </div>
                      </div>

                      {/* AQI Score Card */}
                      <div className="p-4 rounded-2xl bg-[#192215] border border-amber-500/30 text-center space-y-1">
                        <span className="text-[10px] font-mono uppercase text-amber-400 font-bold">Current Air Quality</span>
                        <div className="text-4xl font-black text-amber-400 font-display">184 <span className="text-xs text-slate-300 font-normal">/ 500</span></div>
                        <span className="text-xs font-bold text-amber-300 bg-amber-950/60 px-2.5 py-0.5 rounded-full inline-block">
                          Unhealthy (Orange Alert)
                        </span>
                      </div>

                      {/* Telemetry Metrics */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-3 rounded-xl bg-[#121A0F] border border-white/5">
                          <span className="text-[10px] text-satark-muted block">PM2.5 Sensor</span>
                          <strong className="text-amber-300 text-sm">118.4 µg/m³</strong>
                        </div>
                        <div className="p-3 rounded-xl bg-[#121A0F] border border-white/5">
                          <span className="text-[10px] text-satark-muted block">PM10 Sensor</span>
                          <strong className="text-amber-300 text-sm">214.2 µg/m³</strong>
                        </div>
                      </div>

                      {/* Health Advisory */}
                      <div className="p-3.5 rounded-2xl bg-amber-950/20 border border-amber-500/30 text-[11px] text-amber-200 space-y-1">
                        <div className="font-bold flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                          <span>Transit Health Advisory</span>
                        </div>
                        <p className="text-slate-300 text-[10px] leading-relaxed">
                          Solo pedestrians and asthmatic commuters are advised to wear N95/FFP2 protective masks and board the underground Metro rather than open transit.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-4">
                      <button className="py-2.5 rounded-xl bg-white/5 text-slate-300 text-xs font-bold">
                        Dismiss
                      </button>
                      <button className="py-2.5 rounded-xl bg-amber-600/80 text-white text-xs font-bold">
                        Safe Route
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 7. NATURAL DISASTER & WEATHER ADVISORY */}
                {currentFeature.id === 'weather-advisory' && (
                  <motion.div
                    key="screen-weather"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full bg-[#05101E] flex flex-col justify-between p-5 pt-8 text-white font-sans text-left relative overflow-y-auto"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-satark-cyan">
                          <CloudRain className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-white">Weather & Flood Advisory</h4>
                          <div className="text-[11px] font-semibold text-satark-cyan">Flash Flood Warning • Heavy Rain</div>
                        </div>
                      </div>

                      {/* Inundation Warning Card */}
                      <div className="p-4 rounded-2xl bg-[#091D38] border border-satark-blue/40 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-satark-cyan font-bold">WATERLOGGING REPORT</span>
                          <span className="text-[10px] font-bold text-red-400 bg-red-950/80 px-2 py-0.5 rounded">1.5 ft Water</span>
                        </div>
                        <p className="text-xs text-slate-200">
                          Railway Underpass 3 and Ring Road Junction are heavily submerged. Motorized two-wheelers unable to pass.
                        </p>
                      </div>

                      {/* Relief Shelter Info */}
                      <div className="p-3.5 rounded-2xl bg-[#071527] border border-emerald-500/30 text-[11px] space-y-1">
                        <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                          <Building className="w-3.5 h-3.5" />
                          <span>Sector 4 Relief Shelter (550m away)</span>
                        </div>
                        <p className="text-slate-300 text-[10px]">
                          Dry transit hub with power backup, medical triage, and NDRF rescue boats available.
                        </p>
                      </div>

                      {/* NDRF Contact */}
                      <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-500/30 text-[11px] text-blue-200 flex items-center justify-between">
                        <span>Emergency NDRF Helpline:</span>
                        <strong className="text-satark-cyan font-mono text-sm">1078</strong>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-4">
                      <button className="py-2.5 rounded-xl bg-white/5 text-slate-300 text-xs font-bold">
                        Dismiss
                      </button>
                      <button className="py-2.5 rounded-xl bg-[#0A2548] border border-satark-blue/50 text-satark-cyan text-xs font-bold flex items-center justify-center gap-1.5">
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Call 1078</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 8. SATARK AI SAFETY ASSISTANT (Exact match to screenshot) */}
                {currentFeature.id === 'ai-assistant' && (
                  <motion.div
                    key="screen-ai"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full bg-[#040C18] flex flex-col justify-between p-4 pt-7 text-white font-sans text-left relative overflow-hidden"
                  >
                    {/* Top Header */}
                    <div className="border-b border-white/10 pb-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-satark-cyan" />
                        <h4 className="text-sm font-bold text-white">SATARK AI Assistant</h4>
                      </div>
                      <span className="text-[9px] text-satark-muted">Real-time Personal Safety Intelligence</span>
                    </div>

                    {/* Chat Body */}
                    <div className="space-y-3 my-2 overflow-y-auto max-h-[460px] pr-1">
                      
                      {/* Red Immediate Danger Banner */}
                      <div className="p-2.5 rounded-2xl bg-red-950/60 border border-red-500/40 flex items-center justify-between gap-2">
                        <div className="text-[10px] text-red-200 leading-tight">
                          <strong className="text-red-400 block font-bold">In Immediate Danger?</strong>
                          Do not wait for chat. Tap SOS to alert contacts.
                        </div>
                        <button className="px-2.5 py-1 rounded-lg bg-red-600 text-white font-bold text-[10px] uppercase shadow-sm flex-shrink-0">
                          SOS NOW
                        </button>
                      </div>

                      {/* Quick Prompt Chips */}
                      <div className="flex gap-1.5 overflow-x-auto pb-1 text-[10px]">
                        <span className="px-2.5 py-1 rounded-full bg-satark-blue/20 border border-satark-cyan/40 text-satark-cyan whitespace-nowrap">
                          ✨ Someone is following me
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#081525] border border-white/10 text-slate-300 whitespace-nowrap">
                          ✨ Late-night travel precautions
                        </span>
                      </div>

                      {/* User message */}
                      <div className="flex justify-end">
                        <div className="p-2.5 rounded-2xl bg-satark-blue text-white text-xs max-w-[75%] rounded-tr-sm">
                          I need Help
                        </div>
                      </div>

                      {/* Assistant Response */}
                      <div className="flex items-start gap-2">
                        <div className="w-6 h-6 rounded-full bg-satark-cyan/20 flex items-center justify-center flex-shrink-0 mt-1">
                          <Shield className="w-3.5 h-3.5 text-satark-cyan" />
                        </div>
                        <div className="p-3 rounded-2xl bg-[#091A30] border border-satark-blue/30 text-xs text-slate-200 max-w-[85%] space-y-2 rounded-tl-sm">
                          <p className="leading-snug">
                            I am right here with you. Please try to take a deep breath and stay calm.
                          </p>
                          <ul className="space-y-1.5 text-[11px] text-slate-300">
                            <li>• <strong>If in physical danger:</strong> Move toward a well-lit, crowded area right away, trigger SATARK SOS, or call <strong>112</strong> immediately.</li>
                            <li>• <strong>Share live location:</strong> Send your real-time tracking link to a trusted family member.</li>
                            <li>• <strong>Tell me what is happening:</strong> Are you feeling followed or traveling alone?</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Chat Input */}
                    <div className="p-2 rounded-2xl bg-[#071527] border border-white/10 flex items-center gap-2">
                      <input 
                        type="text" 
                        readOnly 
                        placeholder="Ask safety guidance or emergency steps..."
                        className="bg-transparent text-xs text-white placeholder-slate-500 outline-none w-full px-2"
                      />
                      <button className="w-8 h-8 rounded-xl bg-satark-cyan text-[#030B16] flex items-center justify-center flex-shrink-0">
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Mini Bottom Nav */}
                    <div className="flex justify-around items-center pt-2 text-[9px] text-slate-400">
                      <span>Safety Hub</span>
                      <span>Map</span>
                      <div className="w-6 h-6 rounded-full bg-satark-blue/30 flex items-center justify-center">
                        <SatarkLogo className="w-4 h-4" />
                      </div>
                      <span>Reports</span>
                      <span className="text-satark-cyan font-bold">AI Assistant</span>
                    </div>
                  </motion.div>
                )}

                {/* 9. CYBER THREAT & DEVICE SECURITY (Exact match to screenshot) */}
                {currentFeature.id === 'cyber-threat' && (
                  <motion.div
                    key="screen-cyber"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full bg-[#06101F] flex flex-col justify-between p-5 pt-8 text-white font-sans text-left relative overflow-y-auto"
                  >
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-white">Cyber Threat & Device Security</h4>
                          <div className="text-[11px] font-semibold text-red-400">Severity Level: High</div>
                        </div>
                      </div>

                      {/* Audit Notice */}
                      <div className="text-[11px] text-slate-300">
                        3 security issue(s) require attention. Audited 72 third-party apps (7:58 pm, Oct 31).
                        <span className="text-[10px] text-satark-muted block">Audited Just Now</span>
                      </div>

                      {/* Device Security Score Card: 50 / 100 */}
                      <div className="p-4 rounded-2xl bg-[#091B33] border border-red-500/30 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-satark-muted uppercase">Device Security Score</span>
                          <div className="text-3xl font-black text-red-500 font-display">50 <span className="text-xs text-slate-400 font-normal">/ 100</span></div>
                          <span className="text-[10px] text-slate-300">72 Third-Party Apps Audited</span>
                        </div>
                        <span className="text-[10px] font-bold text-red-400 bg-red-950/70 border border-red-500/40 px-3 py-1.5 rounded-xl uppercase">
                          3 Actions Required
                        </span>
                      </div>

                      {/* Action Required Items */}
                      <div className="space-y-2.5">
                        <div className="text-xs font-bold text-red-400">Action Required (3)</div>

                        {/* Item 1 */}
                        <div className="p-3 rounded-2xl bg-[#071527] border border-amber-500/20 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-300">App Sideloading Permitted</span>
                            <span className="text-[9px] bg-amber-950/80 text-amber-400 px-1.5 py-0.5 rounded">Warning</span>
                          </div>
                          <p className="text-[10px] text-slate-400 leading-snug">
                            Installation of apps from unverified outside sources is allowed, exposing you to rogue packages.
                          </p>
                          <button className="w-full py-1.5 rounded-lg bg-amber-600/30 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/40">
                            Resolve in Android Settings
                          </button>
                        </div>

                        {/* Item 2 */}
                        <div className="p-3 rounded-2xl bg-[#071527] border border-amber-500/20 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-300">USB Debugging (ADB) Active</span>
                            <span className="text-[9px] bg-amber-950/80 text-amber-400 px-1.5 py-0.5 rounded">Warning</span>
                          </div>
                          <p className="text-[10px] text-slate-400 leading-snug">
                            Developer USB debugging is turned on. An attached computer could control your device without confirmation.
                          </p>
                          <button className="w-full py-1.5 rounded-lg bg-amber-600/30 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/40">
                            Resolve in Android Settings
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-4">
                      <button className="py-2.5 rounded-xl bg-white/5 text-slate-300 text-xs font-bold">
                        Close
                      </button>
                      <button className="py-2.5 rounded-xl bg-satark-blue text-white text-xs font-bold">
                        Security Settings
                      </button>
                    </div>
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
