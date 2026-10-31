import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, MapPin, Building, Hospital, Radio, Eye, Navigation, Crosshair } from 'lucide-react';

interface MapMarker {
  id: string;
  name: string;
  type: 'police' | 'cisf' | 'hospital' | 'blindspot' | 'user';
  x: number; // percentage
  y: number; // percentage
  distance: string;
  desc: string;
  status: string;
}

const INITIAL_MARKERS: MapMarker[] = [
  {
    id: '1',
    name: 'You (Active Telemetry)',
    type: 'user',
    x: 48,
    y: 52,
    distance: 'Current',
    desc: 'Encrypted GPS location broadcasting to emergency guardians.',
    status: 'Tracking Active',
  },
  {
    id: '2',
    name: 'CISF Metro Security Station',
    type: 'cisf',
    x: 28,
    y: 35,
    distance: '350m (4 min walk)',
    desc: 'Government armed security personnel on 24/7 duty.',
    status: 'Open 24/7 • High Security',
  },
  {
    id: '3',
    name: 'Central Police Assistance Post',
    type: 'police',
    x: 72,
    y: 40,
    distance: '620m (7 min walk)',
    desc: 'Direct rapid response police vehicle and hotline.',
    status: 'Active Patrol Staff',
  },
  {
    id: '4',
    name: 'Apollo 24/7 Emergency Hospital',
    type: 'hospital',
    x: 64,
    y: 75,
    distance: '850m (10 min walk)',
    desc: 'Emergency trauma center with lit entrance and ambulances.',
    status: 'Emergency Ward Open',
  },
  {
    id: '5',
    name: 'Unlit Industrial Underpass (Blindspot)',
    type: 'blindspot',
    x: 22,
    y: 72,
    distance: '480m',
    desc: 'Reported zero street lighting and low pedestrian traffic after 9 PM.',
    status: 'Caution Advised',
  },
  {
    id: '6',
    name: 'Subway Footbridge (Low CCTV)',
    type: 'blindspot',
    x: 78,
    y: 20,
    distance: '910m',
    desc: 'Reported non-functional streetlights and isolated footbridge.',
    status: 'Avoid at Night',
  },
];

export const UrbanSafetyMap: React.FC = () => {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker>(INITIAL_MARKERS[0]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'safe' | 'threats'>('all');

  const filteredMarkers = INITIAL_MARKERS.filter((m) => {
    if (activeFilter === 'safe') return m.type === 'cisf' || m.type === 'police' || m.type === 'hospital' || m.type === 'user';
    if (activeFilter === 'threats') return m.type === 'blindspot' || m.type === 'user';
    return true;
  });

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 border border-satark-blue/20 text-left relative overflow-hidden">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-satark-cyan uppercase tracking-wider mb-1">
            <Radio className="w-4 h-4 text-satark-cyan animate-pulse" />
            <span>Tactical Night Urban Spatial Grid</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
            REAL-TIME GEOSPATIAL INTELLIGENCE
          </h3>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 bg-[#05101E] p-1.5 rounded-xl border border-white/10 text-xs">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1 rounded-lg font-medium transition ${
              activeFilter === 'all' ? 'bg-satark-blue text-white font-bold' : 'text-satark-muted hover:text-white'
            }`}
          >
            All Points
          </button>
          <button
            onClick={() => setActiveFilter('safe')}
            className={`px-3 py-1 rounded-lg font-medium transition ${
              activeFilter === 'safe' ? 'bg-emerald-600 text-white font-bold' : 'text-satark-muted hover:text-white'
            }`}
          >
            Safe Hubs
          </button>
          <button
            onClick={() => setActiveFilter('threats')}
            className={`px-3 py-1 rounded-lg font-medium transition ${
              activeFilter === 'threats' ? 'bg-rose-600 text-white font-bold' : 'text-satark-muted hover:text-white'
            }`}
          >
            Blindspots
          </button>
        </div>
      </div>

      {/* Main Map Canvas Area */}
      <div className="relative w-full h-[380px] sm:h-[440px] rounded-2xl bg-[#030914] overflow-hidden border border-satark-blue/30 shadow-inner">
        {/* Night city vector road grid */}
        <div className="absolute inset-0 cyber-grid opacity-40" />

        {/* Diagonal Arterial Avenues */}
        <div className="absolute top-0 left-1/4 w-1.5 h-full bg-slate-800/80 -rotate-12" />
        <div className="absolute top-1/3 left-0 w-full h-1.5 bg-slate-800/80 rotate-6" />
        <div className="absolute top-2/3 left-0 w-full h-2 bg-satark-blue/20" />
        <div className="absolute top-0 right-1/3 w-2 h-full bg-slate-800/80" />

        {/* Simulated Safe Path Corridor connecting User to CISF station */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <line
            x1="48%"
            y1="52%"
            x2="28%"
            y2="35%"
            stroke="#22D3EE"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="opacity-70 animate-pulse"
          />
        </svg>

        {/* Radar Circular Scan Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-satark-blue/15 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full border border-satark-cyan/15 pointer-events-none" />

        {/* Markers */}
        {filteredMarkers.map((marker) => {
          const isSelected = selectedMarker.id === marker.id;
          return (
            <motion.button
              key={marker.id}
              onClick={() => setSelectedMarker(marker)}
              style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group transition-transform ${
                isSelected ? 'z-30 scale-110' : ''
              }`}
            >
              {marker.type === 'user' ? (
                <div className="relative flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-satark-cyan/30 animate-ping absolute" />
                  <div className="w-6 h-6 rounded-full bg-satark-blue border-2 border-white shadow-neon-blue flex items-center justify-center text-white">
                    <Crosshair className="w-3.5 h-3.5" />
                  </div>
                </div>
              ) : marker.type === 'cisf' ? (
                <div className="w-8 h-8 rounded-xl bg-sky-500/90 border border-sky-300 text-white shadow-lg flex items-center justify-center">
                  <Building className="w-4 h-4" />
                </div>
              ) : marker.type === 'police' ? (
                <div className="w-8 h-8 rounded-xl bg-emerald-600/90 border border-emerald-400 text-white shadow-lg flex items-center justify-center">
                  <Shield className="w-4 h-4" />
                </div>
              ) : marker.type === 'hospital' ? (
                <div className="w-8 h-8 rounded-xl bg-rose-600/90 border border-rose-400 text-white shadow-lg flex items-center justify-center">
                  <Hospital className="w-4 h-4" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-xl bg-amber-600/90 border border-amber-400 text-white shadow-lg flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
              )}

              {/* Tooltip on hover */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#071525]/95 text-white text-[10px] font-mono whitespace-nowrap px-2.5 py-1 rounded-md border border-satark-cyan/30 pointer-events-none shadow-xl">
                {marker.name}
              </div>
            </motion.button>
          );
        })}

        {/* Map Coordinates HUD watermark */}
        <div className="absolute bottom-3 left-4 pointer-events-none font-mono text-[10px] text-satark-cyan/70 bg-[#071525]/80 px-2.5 py-1 rounded-md border border-white/5">
          LAT: 28.6139° N • LNG: 77.2090° E • ZOOM: 16x
        </div>
      </div>

      {/* Selected Marker Detail Card */}
      <div className="mt-4 p-4 rounded-2xl bg-[#071525]/90 border border-satark-blue/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-satark-cyan uppercase">
              {selectedMarker.status}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-xs text-white font-bold">{selectedMarker.distance}</span>
          </div>
          <h4 className="text-base font-bold text-white">{selectedMarker.name}</h4>
          <p className="text-xs text-satark-muted">{selectedMarker.desc}</p>
        </div>

        <button 
          onClick={() => alert(`Simulating turn-by-turn guidance to: ${selectedMarker.name}`)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-satark-blue to-satark-cyan text-[#030B16] font-bold text-xs uppercase tracking-wider hover:brightness-110 transition active:scale-95 flex items-center justify-center gap-1.5 flex-shrink-0"
        >
          <Navigation className="w-4 h-4" /> Navigate To Shelter
        </button>
      </div>
    </div>
  );
};
