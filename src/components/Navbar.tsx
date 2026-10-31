import React, { useState, useEffect } from 'react';
import { Download, Menu, X, FileArchive, Shield } from 'lucide-react';
import { SatarkLogo } from './SatarkLogo';
import { exportSatarkProjectZip } from './ZipExporter';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleZipDownload = async () => {
    try {
      setIsExporting(true);
      await exportSatarkProjectZip();
    } catch (e) {
      console.error(e);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030B16]/90 backdrop-blur-xl border-b border-satark-blue/20 py-3 shadow-2xl'
          : 'bg-transparent py-4 border-b border-transparent'
      } px-6 lg:px-12`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand / Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <SatarkLogo className="w-9 h-9 transition-transform group-hover:scale-105" />
          <div className="flex flex-col text-left">
            <span className="font-display font-black text-xl tracking-wider text-white">
              SATARK
            </span>
            <span className="text-[9px] tracking-widest text-satark-cyan font-mono uppercase">
              AI SAFETY PLATFORM
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7 text-xs font-semibold text-satark-muted uppercase tracking-wider">
          <a href="#about" className="hover:text-satark-cyan transition">About</a>
          <a href="#problem" className="hover:text-satark-cyan transition">Problem</a>
          <a href="#features" className="hover:text-satark-cyan transition">Features</a>
          <a href="#architecture" className="hover:text-satark-cyan transition">Architecture</a>
          <a href="#tech" className="hover:text-satark-cyan transition">Tech Stack</a>
          <a href="#showcase" className="hover:text-satark-cyan transition">Showcase</a>
          <a href="#team" className="hover:text-satark-cyan transition">Developers</a>
          <a href="#download" className="hover:text-satark-cyan transition">Download</a>
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {/* Download ZIP Button */}
          <button
            onClick={handleZipDownload}
            disabled={isExporting}
            className="px-3.5 py-2 rounded-xl bg-satark-navy/90 border border-satark-cyan/40 text-satark-cyan font-mono text-xs font-bold hover:bg-satark-blue/20 hover:border-satark-cyan transition flex items-center gap-1.5 shadow-sm active:scale-95"
            title="Download full project source code as a ZIP file"
          >
            <FileArchive className="w-3.5 h-3.5 text-satark-cyan" />
            <span>{isExporting ? 'Zipping...' : 'Export ZIP'}</span>
          </button>

          {/* Android APK Button */}
          <a
            href="#download"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-satark-blue to-satark-cyan text-[#030B16] font-bold text-xs uppercase tracking-wider shadow-neon-blue hover:brightness-110 active:scale-95 transition flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Get APK</span>
          </a>
        </div>

        {/* Mobile menu hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={handleZipDownload}
            disabled={isExporting}
            className="p-2 rounded-xl bg-satark-navy border border-satark-cyan/40 text-satark-cyan text-xs font-mono font-bold"
            title="Download ZIP"
          >
            <FileArchive className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 p-5 rounded-2xl bg-[#071525]/98 border border-satark-blue/30 backdrop-blur-2xl flex flex-col gap-3 text-sm text-left shadow-2xl">
          <a onClick={() => setMobileMenuOpen(false)} href="#about" className="py-1 text-slate-300 hover:text-satark-cyan">About SATARK</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#problem" className="py-1 text-slate-300 hover:text-satark-cyan">The Problem</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#features" className="py-1 text-slate-300 hover:text-satark-cyan">Layers of Protection</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#architecture" className="py-1 text-slate-300 hover:text-satark-cyan">System Architecture</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#tech" className="py-1 text-slate-300 hover:text-satark-cyan">Tech Stack</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#showcase" className="py-1 text-slate-300 hover:text-satark-cyan">App Showcase</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#team" className="py-1 text-slate-300 hover:text-satark-cyan">Engineering Team</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#download" className="py-1 text-satark-cyan font-bold">Download Android APK</a>
          <div className="pt-2 border-t border-white/10 flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleZipDownload();
              }}
              className="w-full py-2.5 rounded-xl bg-satark-navy border border-satark-cyan/40 text-satark-cyan font-mono text-xs font-bold flex items-center justify-center gap-2"
            >
              <FileArchive className="w-4 h-4" /> Download Complete ZIP
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
