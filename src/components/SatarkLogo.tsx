import React from 'react';

interface SatarkLogoProps {
  className?: string;
  glowing?: boolean;
}

export const SatarkLogo: React.FC<SatarkLogoProps> = ({ 
  className = "w-10 h-10",
  glowing = false 
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center flex-shrink-0 ${className}`}>
      {glowing && (
        <div 
          className="absolute inset-0 rounded-full blur-xl pointer-events-none opacity-60"
          style={{
            background: 'radial-gradient(circle, rgba(34,211,238,0.5) 0%, rgba(22,140,255,0.4) 40%, rgba(255,48,79,0.3) 80%, transparent 100%)'
          }} 
        />
      )}
      <svg
        viewBox="0 0 500 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 drop-shadow-md select-none"
      >
        <defs>
          <linearGradient id="satarkBlueWing" x1="180" y1="20" x2="480" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="35%" stopColor="#168CFF" />
            <stop offset="100%" stopColor="#0B3C91" />
          </linearGradient>

          <linearGradient id="satarkRedWing" x1="40" y1="100" x2="300" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF4B63" />
            <stop offset="50%" stopColor="#E6002A" />
            <stop offset="100%" stopColor="#7A0012" />
          </linearGradient>

          <linearGradient id="shieldBase" x1="250" y1="15" x2="250" y2="545" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0A182E" />
            <stop offset="100%" stopColor="#040914" />
          </linearGradient>

          <filter id="neonShieldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#168CFF" floodOpacity="0.35" />
          </filter>
        </defs>

        {/* Outer Shield Hexagon Silhouette */}
        <path
          d="M250 16 L475 112 V378 L250 544 L25 378 V112 Z"
          fill="url(#shieldBase)"
          stroke="rgba(34, 211, 238, 0.4)"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Inner subtle cyber-tech grid line */}
        <path
          d="M250 36 L455 124 V366 L250 522 L45 366 V124 Z"
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="2"
        />

        {/* Blue Right Swirl (Top-Right to Center 'S') */}
        <path
          d="M250 24 L470 118 C470 262 436 368 330 458 C260 408 322 312 380 272 C412 242 402 172 352 132 C292 88 242 102 172 142 C192 72 222 34 250 24 Z"
          fill="url(#satarkBlueWing)"
        />

        {/* Red Left Swirl (Left-Bottom to Center 'S') */}
        <path
          d="M250 536 L30 372 C30 228 66 142 170 52 C236 112 176 192 120 232 C92 266 100 336 150 380 C210 434 270 410 330 370 C310 440 280 516 250 536 Z"
          fill="url(#satarkRedWing)"
        />

        {/* Central Sweeping 'S' White Pipeline Track */}
        <path
          d="M 334 182 C 274 116 172 142 178 222 C 184 282 342 282 342 372 C 342 456 214 462 162 386"
          stroke="#FFFFFF"
          strokeWidth="40"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        {/* Sleek central core highlight */}
        <circle cx="250" cy="277" r="9" fill="#22D3EE" opacity="0.9" />
      </svg>
    </div>
  );
};
