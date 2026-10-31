import React from 'react';
import { SATARK_ASSETS } from '../data/satarkData';

interface SatarkLogoProps {
  className?: string;
  glowing?: boolean;
  alt?: string;
}

export const SatarkLogo: React.FC<SatarkLogoProps> = ({ 
  className = "w-10 h-10",
  glowing = false,
  alt = "SATARK Logo"
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center flex-shrink-0 select-none ${className}`}>
      {glowing && (
        <div 
          className="absolute inset-0 rounded-full blur-xl pointer-events-none opacity-70 animate-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(34,211,238,0.55) 0%, rgba(22,140,255,0.45) 45%, rgba(255,48,79,0.3) 80%, transparent 100%)'
          }} 
        />
      )}
      <img
        src={SATARK_ASSETS.logo}
        alt={alt}
        className="w-full h-full object-contain relative z-10 drop-shadow-md"
        loading="eager"
      />
    </div>
  );
};
