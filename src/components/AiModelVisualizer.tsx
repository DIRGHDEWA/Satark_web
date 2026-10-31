import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Activity, ShieldCheck, AlertCircle, Compass, Zap, CheckCircle2, ShieldAlert } from 'lucide-react';

export const AiModelVisualizer: React.FC = () => {
  const [timeContext, setTimeContext] = useState<'day' | 'evening' | 'night'>('night');
  const [density, setDensity] = useState<'crowded' | 'transit' | 'isolated'>('isolated');
  const [motionSensor, setMotionSensor] = useState<'stationary' | 'steady_walk' | 'erratic_run'>('erratic_run');
  const [batteryState, setBatteryState] = useState<'normal' | 'critical'>('critical');

  // Realistic feature weighting representative of SATARK's context inference
  const computeRisk = () => {
    let score = 12; // baseline confidence
    if (timeContext === 'evening') score += 18;
    if (timeContext === 'night') score += 32;

    if (density === 'transit') score += 12;
    if (density === 'isolated') score += 34;

    if (motionSensor === 'steady_walk') score += 8;
    if (motionSensor === 'erratic_run') score += 26;

    if (batteryState === 'critical') score += 8;

    score = Math.min(score, 98);

    if (score < 40) {
      return {
        level: 'LOW RISK',
        score,
        badge: 'NORMAL STATE',
        color: 'text-emerald-400',
        border: 'border-emerald-500/40',
        bg: 'bg-emerald-500/10',
        desc: 'Sensory patterns indicate typical ambient surroundings. Normal emergency readiness active.',
      };
    }
    if (score < 75) {
      return {
        level: 'MEDIUM RISK',
        score,
        badge: 'HEIGHTENED AWARENESS',
        color: 'text-amber-400',
        border: 'border-amber-500/40',
        bg: 'bg-amber-500/10',
        desc: 'Unusual environment or isolated hour detected. Silent SOS shortcuts pre-warmed for instant access.',
      };
    }
    return {
      level: 'HIGH RISK',
      score,
      badge: 'PROACTIVE CAUTION',
      color: 'text-rose-500',
      border: 'border-rose-500/50',
      bg: 'bg-rose-500/15',
      desc: 'Significant environmental indicators aligned (isolated setting + erratic motion). Rapid SOS ready.',
    };
  };

  const currentRisk = computeRisk();

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-10 border border-satark-cyan/30 text-left relative overflow-hidden">
      {/* Background cyber circuit accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-satark-blue/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 relative z-10">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-satark-blue/20 border border-satark-cyan/40 text-satark-cyan text-xs font-mono font-bold uppercase tracking-wider">
            <Cpu className="w-4 h-4 text-satark-cyan animate-spin-slow" />
            <span>On-Device Neural Risk Inference Sandbox</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white font-display">
            SIMULATE SITUATIONAL RISK PREDICTION
          </h3>
          <p className="text-satark-muted text-sm leading-relaxed">
            Toggle simulated sensor and environment inputs below to witness how SATARK’s multi-feature model derives on-device risk scores without streaming private user data.
          </p>
        </div>

        {/* Output Pill */}
        <div className={`p-5 rounded-2xl border ${currentRisk.border} ${currentRisk.bg} backdrop-blur-md flex items-center gap-5 shadow-xl`}>
          <div>
            <div className="text-[10px] font-mono uppercase font-bold tracking-widest text-satark-muted">
              CLASSIFICATION
            </div>
            <div className={`text-2xl font-black font-display ${currentRisk.color}`}>
              {currentRisk.level}
            </div>
            <div className="text-[10px] text-slate-300 font-semibold mt-0.5">
              {currentRisk.badge}
            </div>
          </div>
          <div className="text-right pl-4 border-l border-white/10">
            <div className="text-3xl font-black text-white font-display">
              {currentRisk.score}
              <span className="text-xs font-sans text-satark-muted font-normal"> / 100</span>
            </div>
            <div className="text-[10px] font-mono text-satark-cyan">RISK INDEX</div>
          </div>
        </div>
      </div>

      {/* Input Feature Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 relative z-10">
        
        {/* Feature 1: Time of Day */}
        <div className="bg-[#071525]/90 p-4 rounded-2xl border border-white/5 space-y-2.5">
          <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
            <Compass className="w-4 h-4 text-satark-cyan" /> Time Context
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {(['day', 'evening', 'night'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeContext(t)}
                className={`py-2 px-1 text-[11px] font-semibold rounded-lg capitalize transition active:scale-95 ${
                  timeContext === t 
                    ? 'bg-satark-blue text-white shadow-md font-bold' 
                    : 'bg-white/5 text-satark-muted hover:bg-white/10 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Feature 2: Crowd Density */}
        <div className="bg-[#071525]/90 p-4 rounded-2xl border border-white/5 space-y-2.5">
          <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
            <Activity className="w-4 h-4 text-satark-cyan" /> Environment Density
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {(['crowded', 'transit', 'isolated'] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDensity(d)}
                className={`py-2 px-1 text-[11px] font-semibold rounded-lg capitalize transition active:scale-95 ${
                  density === d 
                    ? 'bg-satark-blue text-white shadow-md font-bold' 
                    : 'bg-white/5 text-satark-muted hover:bg-white/10 hover:text-white'
                }`}
              >
                {d === 'crowded' ? 'Public' : d}
              </button>
            ))}
          </div>
        </div>

        {/* Feature 3: Motion Sensor */}
        <div className="bg-[#071525]/90 p-4 rounded-2xl border border-white/5 space-y-2.5">
          <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-satark-cyan" /> Accelerometer Motion
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {(['stationary', 'steady_walk', 'erratic_run'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMotionSensor(m)}
                className={`py-2 px-1 text-[11px] font-semibold rounded-lg capitalize transition active:scale-95 ${
                  motionSensor === m 
                    ? 'bg-satark-blue text-white shadow-md font-bold' 
                    : 'bg-white/5 text-satark-muted hover:bg-white/10 hover:text-white'
                }`}
              >
                {m === 'stationary' ? 'Still' : m === 'steady_walk' ? 'Walking' : 'Erratic'}
              </button>
            ))}
          </div>
        </div>

        {/* Feature 4: Battery & Device */}
        <div className="bg-[#071525]/90 p-4 rounded-2xl border border-white/5 space-y-2.5">
          <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
            <Zap className="w-4 h-4 text-satark-cyan" /> Device Battery Level
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {(['normal', 'critical'] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBatteryState(b)}
                className={`py-2 px-1 text-[11px] font-semibold rounded-lg capitalize transition active:scale-95 ${
                  batteryState === b 
                    ? 'bg-satark-blue text-white shadow-md font-bold' 
                    : 'bg-white/5 text-satark-muted hover:bg-white/10 hover:text-white'
                }`}
              >
                {b === 'normal' ? 'Normal (>20%)' : 'Critical (<15%)'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visual Neural Network Architecture Diagram */}
      <div className="bg-[#040D1A]/95 p-6 rounded-2xl border border-satark-blue/20 mb-6">
        <div className="flex items-center justify-between text-xs font-mono text-satark-cyan mb-4">
          <span>NEURAL NETWORK PIPELINE ARCHITECTURE</span>
          <span className="text-satark-muted">FEEDFORWARD 4-12-8-3 NODES</span>
        </div>

        <div className="grid grid-cols-4 gap-4 items-center text-center text-xs">
          {/* Layer 1: Inputs */}
          <div className="space-y-2">
            <span className="text-[10px] text-satark-muted font-mono uppercase block">1. Input Layer</span>
            <div className="space-y-1.5">
              <div className="bg-satark-navy p-2 rounded-lg border border-satark-cyan/30 text-[11px] font-mono text-slate-200">
                TimeOfDay: {timeContext}
              </div>
              <div className="bg-satark-navy p-2 rounded-lg border border-satark-cyan/30 text-[11px] font-mono text-slate-200">
                Density: {density}
              </div>
              <div className="bg-satark-navy p-2 rounded-lg border border-satark-cyan/30 text-[11px] font-mono text-slate-200">
                Motion: {motionSensor}
              </div>
              <div className="bg-satark-navy p-2 rounded-lg border border-satark-cyan/30 text-[11px] font-mono text-slate-200">
                Battery: {batteryState}
              </div>
            </div>
          </div>

          {/* Layer 2: Hidden 1 */}
          <div className="space-y-2">
            <span className="text-[10px] text-satark-muted font-mono uppercase block">2. Feature Weighting</span>
            <div className="h-40 rounded-xl bg-satark-blue/10 border border-satark-blue/20 flex flex-col justify-around p-2">
              {[0, 1, 2, 3].map((n) => (
                <div key={n} className="flex items-center justify-center gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-satark-cyan animate-pulse" />
                  <span className="text-[9px] font-mono text-satark-cyan">Neuron_{n + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Layer 3: Risk Aggregator */}
          <div className="space-y-2">
            <span className="text-[10px] text-satark-muted font-mono uppercase block">3. Probability Calc</span>
            <div className="h-40 rounded-xl bg-satark-navy/90 border border-satark-blue/20 flex flex-col justify-center items-center p-3">
              <div className="w-12 h-12 rounded-full border-2 border-satark-cyan flex items-center justify-center text-satark-cyan font-display font-bold text-sm">
                Σ Wx
              </div>
              <span className="text-[10px] text-slate-300 mt-2 font-mono">Softmax Act</span>
            </div>
          </div>

          {/* Layer 4: Output */}
          <div className="space-y-2">
            <span className="text-[10px] text-satark-muted font-mono uppercase block">4. Classified State</span>
            <div className={`h-40 rounded-xl border ${currentRisk.border} ${currentRisk.bg} flex flex-col justify-center items-center p-3`}>
              <div className={`text-base font-extrabold font-display ${currentRisk.color}`}>
                {currentRisk.level}
              </div>
              <span className="text-xl font-black text-white font-display mt-1">
                {currentRisk.score}%
              </span>
              <span className="text-[9px] text-slate-400 mt-2">
                Trigger Readiness
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Honesty & Safety Disclaimer */}
      <div className="p-4 rounded-xl bg-satark-navy/60 border border-satark-blue/20 flex items-start gap-3 text-xs text-satark-muted">
        <AlertCircle className="w-5 h-5 text-satark-cyan flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-white">Scientific Context:</strong> The SATARK risk inference model evaluates situational readiness based on available device sensors and context attributes. It does not claim to predict actual criminal activities or guarantee absolute personal safety. It is designed to empower individuals with timely proactive alerts and rapid SOS access.
        </div>
      </div>
    </div>
  );
};
