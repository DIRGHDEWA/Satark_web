import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, X, CheckCircle2, Sparkles, Terminal, Code2, Layers, Cpu } from 'lucide-react';
import { DEVELOPERS, Developer } from '../data/satarkData';

export const DevelopersSection: React.FC = () => {
  const [hoveredDevId, setHoveredDevId] = useState<string | null>(null);
  const [pinnedDevId, setPinnedDevId] = useState<string | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Active developer is pinned (for touch/click) or hovered (for desktop mouse)
  const activeDevId = pinnedDevId || hoveredDevId;
  const activeDev = DEVELOPERS.find((d) => d.id === activeDevId) || null;

  // Detect touch devices
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();
  }, []);

  // Close on Escape key or clicking outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinnedDevId(null);
        setHoveredDevId(null);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setPinnedDevId(null);
        setHoveredDevId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleCardClick = (devId: string) => {
    if (pinnedDevId === devId) {
      setPinnedDevId(null);
      setHoveredDevId(null);
    } else {
      setPinnedDevId(devId);
    }
  };

  return (
    <section 
      id="team" 
      ref={containerRef}
      className="py-24 px-6 lg:px-12 border-t border-satark-blue/15 bg-[#030B16] relative overflow-visible"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-satark-blue/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10 overflow-visible">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-satark-navy border border-satark-cyan/30 text-satark-cyan text-xs font-mono font-bold tracking-widest uppercase">
            <Cpu className="w-3.5 h-3.5 text-satark-cyan animate-pulse" />
            <span>The Minds Behind SATARK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display">
            ENGINEERING EXCELLENCE.
          </h2>
          <p className="text-satark-muted text-base">
            Three Computer Science & Engineering (CSE) developers. One vision. A safer tomorrow through accessible intelligence.
          </p>
          <p className="text-xs font-mono text-satark-cyan/80">
            {isTouchDevice ? "Tap any developer portrait to inspect full credentials" : "Hover over any developer to reveal their profile, contributions & technical stack"}
          </p>
        </div>

        {/* Initial Minimal Showcase: 3 Balanced Horizontal Portraits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative overflow-visible">
          {DEVELOPERS.map((dev) => {
            const isActive = activeDevId === dev.id;

            return (
              <div
                key={dev.id}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                aria-label={`Developer profile for ${dev.name}`}
                onMouseEnter={() => {
                  if (!isTouchDevice) setHoveredDevId(dev.id);
                }}
                onMouseLeave={() => {
                  if (!isTouchDevice && pinnedDevId !== dev.id) {
                    setHoveredDevId(null);
                  }
                }}
                onClick={() => handleCardClick(dev.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(dev.id);
                  }
                }}
                className={`group relative rounded-3xl bg-[#071525]/90 border transition-all duration-300 p-8 flex flex-col items-center text-center cursor-pointer select-none outline-none focus:ring-2 focus:ring-satark-cyan/50 ${
                  isActive
                    ? 'border-satark-cyan shadow-neon-blue bg-[#0A1D36]'
                    : 'border-satark-blue/25 hover:border-satark-cyan/50 hover:bg-[#091C33]'
                }`}
              >
                {/* Developer Portrait Frame */}
                <div className="relative mb-5">
                  {/* Glowing border ring */}
                  <div
                    className={`absolute -inset-1.5 rounded-full blur-md opacity-40 transition-opacity duration-300 group-hover:opacity-100 ${
                      isActive ? 'opacity-100 scale-105' : ''
                    }`}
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
                          // If image file is not present yet, show the high-contrast stylized avatar
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    )}
                  </div>

                  {/* Subtle active indicator dot */}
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

                {/* Hint Pill */}
                <div className="mt-4 pt-3 border-t border-white/5 w-full flex items-center justify-center gap-1.5 text-[10px] font-mono text-satark-muted/70 group-hover:text-satark-cyan transition-colors">
                  <Sparkles className="w-3 h-3 text-satark-cyan" />
                  <span>{isActive ? 'CLICK TO CLOSE' : 'HOVER TO EXPAND'}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ──────────────────────────────────────────────────────────
            INTERACTIVE EXPANDED DEVELOPER PROFILE CARD
        ────────────────────────────────────────────────────────── */}
        <AnimatePresence>
          {activeDev && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl mx-auto rounded-3xl bg-[#071525]/98 backdrop-blur-2xl border p-7 sm:p-10 shadow-2xl relative z-40 overflow-hidden"
              style={{
                borderColor: activeDev.borderColor,
                boxShadow: `0 0 50px -10px ${activeDev.glowColor}, 0 25px 50px -12px rgba(0, 0, 0, 0.7)`
              }}
            >
              {/* Close button for touch / dismissal */}
              <button
                onClick={() => {
                  setPinnedDevId(null);
                  setHoveredDevId(null);
                }}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition active:scale-95 z-20"
                aria-label="Close profile card"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                
                {/* Left Column: Large Portrait & Core Info */}
                <div className="md:col-span-5 flex flex-col items-center text-center space-y-4">
                  {/* Large Profile Portrait */}
                  <div className="relative">
                    <div
                      className="absolute -inset-2 rounded-full blur-xl opacity-60"
                      style={{ background: activeDev.glowColor }}
                    />
                    <div 
                      className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden bg-[#040B16] border-4 shadow-2xl flex items-center justify-center"
                      style={{ borderColor: activeDev.borderColor }}
                    >
                      <div className={`w-full h-full bg-gradient-to-tr ${activeDev.gradient} flex items-center justify-center text-4xl sm:text-5xl font-display font-black text-white`}>
                        {activeDev.avatarText}
                      </div>

                      {activeDev.image && (
                        <img
                          src={activeDev.image}
                          alt={activeDev.name}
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
                    <h3 className="text-2xl font-black text-white font-display tracking-wide">
                      {activeDev.name}
                    </h3>
                    <div className="text-xs font-mono font-bold text-satark-cyan mt-0.5">
                      {activeDev.role}
                    </div>
                    <div className="text-xs text-slate-400 mt-1 font-sans">
                      {activeDev.degree}
                    </div>
                  </div>

                  {/* Social / Contact Links */}
                  <div className="flex items-center gap-3 pt-2">
                    {activeDev.github && (
                      <a
                        href={activeDev.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition"
                        title="GitHub Profile"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {activeDev.linkedin && (
                      <a
                        href={activeDev.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-satark-cyan transition"
                        title="LinkedIn Profile"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {activeDev.email && (
                      <a
                        href={`mailto:${activeDev.email}`}
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-satark-cyan transition"
                        title="Email Developer"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: Short Intro, Contributions & Skills */}
                <div className="md:col-span-7 space-y-5 text-left border-t md:border-t-0 md:border-l border-white/10 md:pl-8 pt-4 md:pt-0">
                  
                  {/* Professional Introduction */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-satark-cyan font-bold block">
                      Professional Overview
                    </span>
                    <p className="text-sm text-slate-200 leading-relaxed font-sans">
                      "{activeDev.shortIntro}"
                    </p>
                  </div>

                  {/* Key Contributions to SATARK */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-satark-cyan font-bold block flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Project Contributions to SATARK</span>
                    </span>
                    <ul className="space-y-2 text-xs text-slate-300">
                      {activeDev.contributions.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-satark-cyan flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies & Skills */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-satark-cyan font-bold block flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Technologies & Skill Set</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeDev.skills.map((skill, sIdx) => (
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
          )}
        </AnimatePresence>

        {/* Team Goal Statement */}
        <div className="p-6 rounded-2xl bg-[#071525]/90 border border-satark-blue/25 text-center max-w-2xl mx-auto shadow-sm">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-slate-300 font-display">
            "WE BUILT SATARK WITH ONE GOAL — MAKING SAFETY MORE ACCESSIBLE THROUGH TECHNOLOGY."
          </p>
        </div>

      </div>
    </section>
  );
};
