import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  MapPin, 
  AlertTriangle, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  Bell, 
  User, 
  AlertOctagon, 
  PhoneCall, 
  X,
  Phone,
  PhoneOff,
  Navigation,
  Compass,
  Radio,
  Building,
  Hospital
} from 'lucide-react';
import { SatarkLogo } from './SatarkLogo';

interface PhoneAppMockupProps {
  onSosTriggered?: (active: boolean) => void;
}

export const PhoneAppMockup: React.FC<PhoneAppMockupProps> = ({ onSosTriggered }) => {
  const [activeTab, setActiveTab] = useState<'hub' | 'map' | 'reports'>('hub');
  const [sosActive, setSosActive] = useState<boolean>(false);
  const [sosTimer, setSosTimer] = useState<number>(5);
  const [bluffCallActive, setBluffCallActive] = useState<boolean>(false);
  const [bluffCallAccepted, setBluffCallAccepted] = useState<boolean>(false);
  const [callDuration, setCallDuration] = useState<number>(0);

  // SOS Countdown timer
  useEffect(() => {
    let interval: any;
    if (sosActive) {
      interval = setInterval(() => {
        setSosTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [sosActive]);

  // Call duration timer
  useEffect(() => {
    let callTimer: any;
    if (bluffCallAccepted) {
      callTimer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(callTimer);
  }, [bluffCallAccepted]);

  const triggerSos = () => {
    setSosActive(true);
    setSosTimer(5);
    onSosTriggered?.(true);
  };

  const cancelSos = () => {
    setSosActive(false);
    setSosTimer(5);
    onSosTriggered?.(false);
  };

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="relative mx-auto w-[330px] sm:w-[360px] h-[700px] bg-[#0A1626] rounded-[48px] p-3 shadow-2xl border-4 border-slate-700/60 shadow-cyan-500/15 select-none transition-all">
      {/* Phone Hardware Bezel Speaker & Camera Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-6 bg-[#040913] rounded-b-2xl z-40 flex items-center justify-center">
        <div className="w-12 h-1 bg-slate-700 rounded-full mb-1" />
      </div>

      {/* Internal Screen Container */}
      <div className="relative w-full h-full bg-[#F8FAFC] text-slate-800 rounded-[40px] overflow-hidden flex flex-col justify-between pt-7 font-sans">
        
        {/* Android Status Bar */}
        <div className="px-5 pt-1 flex justify-between items-center text-[11px] font-semibold text-slate-600">
          <span>6:59</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-slate-500">5.99 KB/s</span>
            <span>📶</span>
            <span>36%</span>
          </div>
        </div>

        {/* SATARK Header Section */}
        <div className="px-5 py-2 flex items-center justify-between border-b border-slate-100 bg-white">
          <div className="flex flex-col items-center flex-1">
            <div className="flex items-center gap-1.5">
              <SatarkLogo className="w-5 h-5" />
              <h1 className="text-xl font-black tracking-wider text-slate-900 font-display">SATARK</h1>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              PROTECTION ACTIVE
            </div>
          </div>
          <button className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-satark-blue hover:bg-sky-200 transition">
            <User className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Screen Views Based on Tab */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3.5 text-left text-slate-800 relative">
          
          {/* TAB 1: SAFETY HUB */}
          {activeTab === 'hub' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3.5"
            >
              {/* Main Card: Safety Status 18/100 */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-600 font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    SAFETY STATUS
                  </div>
                  <span className="bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-emerald-200">
                    ● LIVE
                  </span>
                </div>

                <div className="flex items-baseline justify-between mt-2">
                  <div>
                    <span className="text-4xl font-extrabold text-slate-900 font-display">18</span>
                    <span className="text-slate-400 font-medium text-lg"> / 100</span>
                    <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide mt-0.5">LOW RISK</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                </div>

                {/* Progress bar matching uploaded image */}
                <div className="w-full bg-slate-100 h-2 rounded-full mt-3 overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[22%] rounded-full" />
                </div>
              </div>

              {/* Live Alerts Section */}
              <div>
                <div className="flex justify-between items-center mb-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">Live alerts</span>
                    <span className="bg-rose-100 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      4 active
                    </span>
                  </div>
                  <button onClick={() => setActiveTab('reports')} className="text-xs font-semibold text-satark-blue hover:underline">
                    View all
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between h-20">
                    <div className="w-7 h-7 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500">
                      <Shield className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-800 leading-tight">Cyber Threat & Device Security</span>
                  </div>
                  <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between h-20">
                    <div className="w-7 h-7 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-800 leading-tight">Crime Area Notification</span>
                  </div>
                </div>
              </div>

              {/* Emergency SOS Banner (Interactive!) */}
              <motion.div 
                whileTap={{ scale: 0.98 }}
                onClick={triggerSos}
                className="cursor-pointer bg-gradient-to-r from-red-600 to-rose-500 text-white p-3.5 rounded-2xl shadow-md flex items-center justify-between transition hover:brightness-105"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                    <AlertOctagon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm leading-tight">Emergency SOS</h4>
                    <p className="text-[11px] text-white/80">Tap to dispatch help & share GPS</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/80" />
              </motion.div>

              {/* Quick Actions List */}
              <div>
                <span className="font-bold text-slate-900 text-xs">Quick safety actions</span>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <button 
                    onClick={() => setActiveTab('map')}
                    className="bg-white p-2.5 rounded-xl border border-slate-100 flex flex-col items-center text-center hover:bg-slate-50 transition active:scale-95"
                  >
                    <MapPin className="w-4 h-4 text-sky-600 mb-1" />
                    <span className="text-[10px] font-semibold text-slate-700">Safe Places</span>
                  </button>
                  <button 
                    onClick={() => setBluffCallActive(true)}
                    className="bg-white p-2.5 rounded-xl border border-slate-100 flex flex-col items-center text-center hover:bg-slate-50 transition active:scale-95"
                  >
                    <PhoneCall className="w-4 h-4 text-purple-600 mb-1" />
                    <span className="text-[10px] font-semibold text-slate-700">Bluff Call</span>
                  </button>
                  <button 
                    onClick={triggerSos}
                    className="bg-white p-2.5 rounded-xl border border-slate-100 flex flex-col items-center text-center hover:bg-slate-50 transition active:scale-95"
                  >
                    <Bell className="w-4 h-4 text-amber-600 mb-1" />
                    <span className="text-[10px] font-semibold text-slate-700">Shake SOS</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: INTERACTIVE MAP FRAGMENT */}
          {activeTab === 'map' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">Nearby Verified Hubs</span>
                <span className="text-emerald-600 text-[11px] font-semibold">GPS Active ±3m</span>
              </div>

              {/* Simulated Map Graphic with Pin Points */}
              <div className="relative w-full h-44 rounded-2xl bg-[#071525] overflow-hidden border border-slate-200 flex items-center justify-center">
                {/* Background grid */}
                <div className="absolute inset-0 cyber-grid opacity-30" />
                {/* Simulated roads */}
                <div className="absolute w-full h-2 bg-slate-700/50 top-1/2 -translate-y-1/2" />
                <div className="absolute h-full w-2 bg-slate-700/50 left-1/3" />
                <div className="absolute h-full w-2 bg-slate-700/50 left-2/3 rotate-12" />

                {/* User Current Position Pulse */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-satark-blue border-2 border-white shadow-lg animate-ping absolute" />
                  <div className="w-4 h-4 rounded-full bg-satark-blue border-2 border-white shadow-lg relative z-10" />
                  <span className="text-[9px] bg-slate-900/90 text-white px-1.5 py-0.5 rounded mt-1 font-mono">You are here</span>
                </div>

                {/* Nearby CISF / Police Pin */}
                <div className="absolute top-4 left-6 flex items-center gap-1 bg-white/90 backdrop-blur-sm text-slate-800 px-2 py-0.5 rounded-full text-[9px] font-bold shadow-md">
                  <Building className="w-3 h-3 text-satark-blue" />
                  <span>CISF Post (350m)</span>
                </div>

                {/* Nearby Hospital Pin */}
                <div className="absolute bottom-4 right-5 flex items-center gap-1 bg-white/90 backdrop-blur-sm text-slate-800 px-2 py-0.5 rounded-full text-[9px] font-bold shadow-md">
                  <Hospital className="w-3 h-3 text-rose-500" />
                  <span>City Hospital (700m)</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="bg-white p-3 rounded-xl border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-sky-50 text-satark-blue flex items-center justify-center font-bold text-xs">
                      <Building className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">Metro Station Security & CISF</div>
                      <div className="text-[10px] text-slate-500">Open 24/7 • Well-lit public zone</div>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-satark-blue">350m</span>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">Central Police Assistance Booth</div>
                      <div className="text-[10px] text-slate-500">Emergency Staff on Duty</div>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-600">550m</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: REPORTS & DEVICE AUDIT */}
          {activeTab === 'reports' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="bg-white rounded-2xl p-4 border border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Device Security Health</span>
                  <span className="text-xs font-extrabold text-emerald-600">SECURE</span>
                </div>
                <div className="space-y-2 mt-3 text-xs">
                  <div className="flex items-center justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-600">Location Permissions</span>
                    <span className="font-bold text-emerald-600">Always Allowed</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-600">Shake Detection Sensor</span>
                    <span className="font-bold text-satark-blue">Active</span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="text-slate-600">Emergency SMS Gateway</span>
                    <span className="font-bold text-emerald-600">Verified</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-slate-100">
                <span className="text-xs font-bold text-slate-800 block mb-2">Community Incident Feeds</span>
                <div className="space-y-2 text-[11px]">
                  <div className="p-2 bg-amber-50 text-amber-900 rounded-lg border border-amber-200">
                    <strong>Caution:</strong> Poorly lit pedestrian underpass reported 1.2km North. Alternate route active.
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* SOS Countdown Modal Simulator */}
        <AnimatePresence>
          {sosActive && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-red-950/98 text-white p-6 z-50 flex flex-col items-center justify-between"
            >
              <div className="w-full flex justify-end">
                <button 
                  onClick={cancelSos} 
                  className="p-1 rounded-full bg-white/20 hover:bg-white/30 transition"
                  title="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="text-center space-y-3">
                <span className="text-[10px] font-bold tracking-widest text-red-300 uppercase">Emergency Protocol Engaged</span>
                
                {/* Circular pulsing countdown */}
                <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-red-500/40 animate-ping" />
                  <div className="w-24 h-24 rounded-full border-4 border-red-500 bg-red-900/60 flex items-center justify-center text-4xl font-extrabold font-display">
                    {sosTimer}s
                  </div>
                </div>

                <h3 className="text-lg font-bold">
                  {sosTimer > 0 ? "Dispatching Emergency Alerts" : "ALERT BROADCASTED"}
                </h3>
                <p className="text-xs text-red-200 max-w-xs mx-auto leading-relaxed">
                  {sosTimer > 0 
                    ? "Notifying emergency contacts with GPS breadcrumb trail in seconds..." 
                    : "Live coordinates and emergency SMS sent to 3 trusted guardians."}
                </p>
              </div>

              <button 
                onClick={cancelSos}
                className="w-full py-3.5 rounded-xl bg-white text-red-600 font-bold text-xs uppercase tracking-wider shadow-lg active:scale-95 transition"
              >
                CANCEL ALERT
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bluff Call Modal Simulator */}
        <AnimatePresence>
          {bluffCallActive && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="absolute inset-0 bg-[#071322] text-white p-6 z-50 flex flex-col justify-between"
            >
              <div className="text-center pt-8 space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-satark-cyan uppercase">
                  {bluffCallAccepted ? "CALL IN PROGRESS" : "INCOMING SIMULATED CALL"}
                </span>
                <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-satark-cyan/40 mx-auto flex items-center justify-center text-2xl font-bold font-display text-satark-cyan">
                  HM
                </div>
                <h3 className="text-xl font-bold">Home / Mom</h3>
                <p className="text-xs text-slate-400">
                  {bluffCallAccepted ? formatSeconds(callDuration) : "Calling..."}
                </p>
              </div>

              {/* Sound wave audio visualizer when accepted */}
              {bluffCallAccepted ? (
                <div className="flex items-center justify-center gap-1.5 h-12">
                  {[24, 38, 18, 48, 30, 16, 42, 28, 50, 20].map((h, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: [h * 0.4, h, h * 0.3] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.08 }}
                      className="w-1 bg-satark-cyan rounded-full"
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center text-xs text-satark-muted/80">
                  Swipe or tap to answer and create an exit opportunity.
                </div>
              )}

              {/* Accept / Decline controls */}
              <div className="flex items-center justify-around pb-6">
                <button
                  onClick={() => {
                    setBluffCallActive(false);
                    setBluffCallAccepted(false);
                  }}
                  className="w-14 h-14 rounded-full bg-rose-600 flex items-center justify-center text-white shadow-lg active:scale-95 transition"
                  title="Decline Call"
                >
                  <PhoneOff className="w-6 h-6" />
                </button>

                {!bluffCallAccepted && (
                  <button
                    onClick={() => setBluffCallAccepted(true)}
                    className="w-14 h-14 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-lg active:scale-95 transition"
                    title="Accept Call"
                  >
                    <Phone className="w-6 h-6" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Bottom Navigation Bar (Faithfully styled from screenshot) */}
        <div className="p-3 bg-white/95 backdrop-blur-md border-t border-slate-200">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-1.5 flex items-center justify-around shadow-sm">
            <button 
              onClick={() => setActiveTab('hub')}
              className={`flex flex-col items-center px-2 py-1 rounded-2xl transition ${
                activeTab === 'hub' ? 'bg-sky-100 text-satark-blue font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span className="text-[9px] mt-0.5">Safety Hub</span>
            </button>
            <button 
              onClick={() => setActiveTab('map')}
              className={`flex flex-col items-center px-2 py-1 rounded-2xl transition ${
                activeTab === 'map' ? 'bg-sky-100 text-satark-blue font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span className="text-[9px] mt-0.5">Map</span>
            </button>
            
            {/* Center Elevated SATARK Logo Button */}
            <div className="-mt-6">
              <button 
                onClick={triggerSos}
                className="w-12 h-12 rounded-full bg-white shadow-lg p-1.5 border-2 border-satark-blue/30 active:scale-95 transition hover:scale-105"
                title="Tap for Emergency SOS"
              >
                <SatarkLogo className="w-full h-full" />
              </button>
            </div>

            <button 
              onClick={() => setActiveTab('reports')}
              className={`flex flex-col items-center px-2 py-1 rounded-2xl transition ${
                activeTab === 'reports' ? 'bg-sky-100 text-satark-blue font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              <span className="text-[9px] mt-0.5">Reports</span>
            </button>
            <button 
              onClick={() => setActiveTab('hub')}
              className="flex flex-col items-center px-2 py-1 rounded-2xl text-slate-400 hover:text-slate-600"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-[9px] mt-0.5">AI Assist</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
