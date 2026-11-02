import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, X, CheckCircle2, Sparkles, Terminal, Code2, Cpu } from 'lucide-react';
import { DEVELOPERS, Developer } from '../data/satarkData';

export const DevelopersSection: React.FC = () => {
  const [selectedDevId, setSelectedDevId] = useState<string | null>(null);
  const selectedDev = DEVELOPERS.find((d) => d.id === selectedDevId) || null;

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDevId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedDevId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedDevId]);

  return (
    <section 
      id="team" 
      className="py-24 px-6 lg:px-12 border-t border-satark-blue/15 bg-[#030B16] relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-satark-blue/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-satark-navy border border-satark-cyan/30 text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase shadow-sm">
            <Cpu className="w-3.5 h-3.5 text-satark-cyan animate-pulse" />
            <span>The Minds Behind SATARK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight">
            ENGINEERING EXCELLENCE.
          </h2>
          <p className="text-satark-muted text-base">
            Three Computer Science & Engineering (CSE) developers. One vision. A safer tomorrow through accessible intelligence.
          </p>
          <p className="text-xs font-mono text-satark-cyan">
            Click or tap any developer card to view credentials & project contributions
          </p>
        </div>

        {/* Initial Minimal Showcase: 3 Balanced Horizontal Portraits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {DEVELOPERS.map((dev) => {
            const isSelected = selectedDevId === dev.id;

            return (
              <motion.div
                key={dev.id}
                tabIndex={0}
                role="button"
                aria-haspopup="dialog"
                aria-expanded={isSelected}
                aria-label={`Open profile for ${dev.name}`}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedDevId(dev.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedDevId(dev.id);
                  }
                }}
                className="group relative rounded-3xl bg-[#071525]/90 border border-satark-blue/25 hover:border-satark-cyan/60 hover:bg-[#0A1D36] transition-all duration-300 p-8 flex flex-col items-center text-center cursor-pointer select-none outline-none focus:ring-2 focus:ring-satark-cyan shadow-lg hover:shadow-neon-blue"
              >
                {/* Developer Portrait Frame */}
                <div className="relative mb-5">
                  {/* Glowing border ring on hover */}
                  <div
                    className="absolute -inset-1.5 rounded-full blur-md opacity-30 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: dev.glowColor }}
                  />

                  {/* Circular Portrait Image Container */}
                  <div 
                    className="relative w-32 h-32 rounded-full overflow-hidden bg-[#040B16] border-2 shadow-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                    style={{ borderColor: dev.borderColor }}
                  >
                    {/* Fallback stylized avatar with gradient initials */}
                    <div className={`w-full h-full bg-gradient-to-tr ${dev.gradient} flex items-center justify-center text-3xl font-display font-black text-white`}>
                      {dev.avatarText}
                    </div>

                    {/* Developer Photo with graceful error handling */}
                    {dev.image && (
                      <img
                        src={dev.image}
                        alt={dev.name}
                        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    )}
                  </div>

                  {/* Active indicator dot */}
                  <div className="absolute bottom-1 right-2 w-4 h-4 rounded-full bg-satark-cyan border-2 border-[#071525] shadow-sm flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                </div>

                {/* Developer Name */}
                <h3 className="text-xl font-bold text-white font-display tracking-wide group-hover:text-satark-cyan transition-colors">
                  {dev.name}
                </h3>

                {/* Role label */}
                <span className="text-xs font-mono font-semibold text-satark-cyan mt-1 block">
                  {dev.role}
                </span>

                {/* Degree Badge */}
                <span className="text-[11px] text-slate-400 font-sans mt-1">
                  {dev.degree}
                </span>

                {/* Action Hint */}
                <div className="mt-4 pt-3 border-t border-white/10 w-full flex items-center justify-center gap-1.5 text-[10px] font-mono text-satark-muted/80 group-hover:text-satark-cyan transition-colors">
                  <Sparkles className="w-3 h-3 text-satark-cyan" />
                  <span>CLICK TO VIEW CREDENTIALS</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Team Goal Statement */}
        <div className="p-6 rounded-2xl bg-[#071525]/90 border border-satark-blue/25 text-center max-w-2xl mx-auto shadow-sm">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-slate-300 font-display">
            "WE BUILT SATARK WITH ONE GOAL — MAKING SAFETY MORE ACCESSIBLE THROUGH TECHNOLOGY."
          </p>
        </div>

      </div>

      {/* ──────────────────────────────────────────────────────────
          CLICK-ONLY EXPANDED DEVELOPER PROFILE MODAL WINDOW
      ────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedDev && (
          <div 
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedDevId(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="dev-modal-title"
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.94 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()} // Prevent backdrop click when clicking inside
              className="max-w-3xl w-full rounded-3xl bg-[#071525]/98 border p-6 sm:p-10 shadow-2xl relative overflow-y-auto max-h-[90vh]"
              style={{
                borderColor: selectedDev.borderColor,
                boxShadow: `0 0 60px -10px ${selectedDev.glowColor}, 0 25px 50px -12px rgba(0, 0, 0, 0.8)`
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDevId(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition active:scale-95 z-20"
                aria-label="Close profile card"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                
                {/* Left Column: Substantially Larger Portrait & Info */}
                <div className="md:col-span-5 flex flex-col items-center text-center space-y-4">
                  {/* Expanded Profile Portrait */}
                  <div className="relative">
                    <div
                      className="absolute -inset-2.5 rounded-full blur-xl opacity-70 animate-pulse"
                      style={{ background: selectedDev.glowColor }}
                    />
                    <div 
                      className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden bg-[#040B16] border-4 shadow-2xl flex items-center justify-center"
                      style={{ borderColor: selectedDev.borderColor }}
                    >
                      <div className={`w-full h-full bg-gradient-to-tr ${selectedDev.gradient} flex items-center justify-center text-5xl font-display font-black text-white`}>
                        {selectedDev.avatarText}
                      </div>

                      {selectedDev.image && (
                        <img
                          src={selectedDev.image}
                          alt={selectedDev.name}
                          className="absolute inset-0 w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      )}
                    </div>
                  </div>

                  {/* Name and Designation */}
                  <div>
                    <h3 id="dev-modal-title" className="text-2xl font-black text-white font-display tracking-wide">
                      {selectedDev.name}
                    </h3>
                    <div className="text-xs font-mono font-bold text-satark-cyan mt-1">
                      {selectedDev.role}
                    </div>
                    <div className="text-xs text-slate-400 mt-1 font-sans">
                      {selectedDev.degree}
                    </div>
                  </div>

                  {/* Social & Contact Links */}
                  <div className="flex items-center gap-3 pt-2">
                    {selectedDev.github && (
                      <a
                        href={selectedDev.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition active:scale-95"
                        title="GitHub Profile"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {selectedDev.linkedin && (
                      <a
                        href={selectedDev.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-satark-cyan transition active:scale-95"
                        title="LinkedIn Profile"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {selectedDev.email && (
                      <a
                        href={`mailto:${selectedDev.email}`}
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-satark-cyan transition active:scale-95"
                        title="Email Developer"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: Introduction, Contributions & Technical Skills */}
                <div className="md:col-span-7 space-y-5 text-left border-t md:border-t-0 md:border-l border-white/10 md:pl-8 pt-4 md:pt-0">
                  
                  {/* Short Introduction */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-satark-cyan font-bold block">
                      Professional Overview
                    </span>
                    <p className="text-sm text-slate-200 leading-relaxed font-sans">
                      "{selectedDev.shortIntro}"
                    </p>
                  </div>

                  {/* Actual Contributions to SATARK */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-satark-cyan font-bold block flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Project Contributions to SATARK</span>
                    </span>
                    <ul className="space-y-2 text-xs text-slate-300">
                      {selectedDev.contributions.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-satark-cyan flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Relevant Technical Skills */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-satark-cyan font-bold block flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Technical Skill Set</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedDev.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 rounded-lg bg-[#040D1A] border border-satark-blue/30 text-[11px] font-mono text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
