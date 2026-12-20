import React, { useState, useEffect } from 'react';
import { Compass, Layers, CheckCircle2, Ruler, Boxes } from 'lucide-react';

const stages = [
  { id: 'planning', label: '2D Plan', icon: Compass },
  { id: 'structure', label: 'Structure', icon: Layers },
  { id: 'elevation', label: 'BIM Elevation', icon: Boxes },
];

export const HeroBuildingAnimation = () => {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stages.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const currentMode = stages[activeStage].id;

  return (
    <div className="relative w-full max-w-xl mx-auto">
      {/* Ambient outer glow */}
      <div className="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-blue-600/25 via-cyan-400/15 to-amber-400/20 blur-2xl rounded-3xl opacity-80 dark:opacity-100" />

      {/* Main CAD Showcase Frame */}
      <div className="relative rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0D1A2F] shadow-2xl overflow-hidden transition-colors duration-300">
        {/* Window Top Chrome */}
        <div className="px-4 py-2.5 bg-slate-100 dark:bg-[#091324] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 text-[10px] font-mono font-semibold text-slate-500 dark:text-slate-400">
              BPD-ECO-TOWER.bim
            </span>
          </div>

          {/* Interactive Stage Tabs */}
          <div className="flex items-center space-x-1 bg-slate-200/80 dark:bg-slate-800/80 p-0.5 rounded-lg">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`flex items-center space-x-1 px-2 py-1 rounded-md text-[10px] font-semibold transition-all ${
                    isActive
                      ? 'bg-bpd-blue text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span className="hidden sm:inline">{stage.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated SVG Canvas */}
        <div className="relative h-[340px] sm:h-[370px] w-full overflow-hidden blueprint-grid dark:blueprint-grid-dark bg-gradient-to-b from-sky-50 via-white to-slate-100 dark:from-[#0B172B] dark:via-[#0D1A2F] dark:to-[#07101F]">
          <svg
            viewBox="0 0 540 360"
            className="w-full h-full"
            role="img"
            aria-label="Animated building planning and construction blueprint"
          >
            <defs>
              <linearGradient id="bpdGlassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="bpdTowerSide" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="bpdScanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="bpdSunGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Ambient Sun Halo & Drifting Clouds */}
            <circle cx="445" cy="70" r="46" fill="url(#bpdSunGlow)" />
            <circle cx="445" cy="70" r="18" fill="#FBBF24" fillOpacity="0.25" stroke="#F59E0B" strokeWidth="1" strokeOpacity="0.4" />
            <g className="bpd-cloud" opacity="0.35">
              <rect x="60" y="54" width="68" height="14" rx="7" fill="#60A5FA" />
              <rect x="78" y="45" width="38" height="12" rx="6" fill="#93C5FD" />
            </g>
            <g className="bpd-cloud" style={{ animationDelay: '3s' }} opacity="0.28">
              <rect x="310" y="40" width="54" height="12" rx="6" fill="#60A5FA" />
              <rect x="322" y="33" width="28" height="10" rx="5" fill="#93C5FD" />
            </g>

            {/* Sweeping CAD Blueprint Scanline */}
            <g className="bpd-scanline">
              <rect x="0" y="0" width="540" height="24" fill="url(#bpdScanGrad)" />
              <line x1="0" y1="24" x2="540" y2="24" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.8" />
            </g>

            {/* Ground Base Datum Line & Foundation */}
            <line x1="25" y1="304" x2="515" y2="304" stroke="#2563EB" strokeWidth="2" strokeOpacity="0.55" />
            <line x1="25" y1="312" x2="515" y2="312" stroke="#64748B" strokeWidth="1" strokeDasharray="6 6" strokeOpacity="0.4" />
            {/* Foundation Raft Footing */}
            <rect x="172" y="304" width="186" height="14" rx="2" fill="#334155" stroke="#60A5FA" strokeWidth="1" />
            <rect x="182" y="318" width="24" height="14" fill="#1E293B" stroke="#475569" strokeWidth="0.8" />
            <rect x="253" y="318" width="24" height="14" fill="#1E293B" stroke="#475569" strokeWidth="0.8" />
            <rect x="324" y="318" width="24" height="14" fill="#1E293B" stroke="#475569" strokeWidth="0.8" />

            {/* Left Mini Architectural 2D Floor Plan Blueprint Card */}
            <g
              transform="translate(26, 178)"
              opacity={currentMode === 'planning' ? '1' : '0.68'}
              className="transition-opacity duration-500"
            >
              <rect x="0" y="0" width="122" height="114" rx="8" fill="#0F1D35" fillOpacity="0.92" stroke="#3B82F6" strokeWidth="1.2" />
              <text x="10" y="16" fill="#60A5FA" fontSize="8" fontFamily="monospace" fontWeight="bold">
                FLOOR PLAN L1
              </text>
              {/* Rooms */}
              <rect x="12" y="25" width="48" height="36" fill="#2563EB" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="1" className="bpd-blueprint-stroke" />
              <text x="36" y="46" textAnchor="middle" fill="#E2E8F0" fontSize="6.5" fontFamily="monospace">ATRIUM</text>

              <rect x="64" y="25" width="46" height="24" fill="#10B981" fillOpacity="0.2" stroke="#34D399" strokeWidth="1" className="bpd-blueprint-stroke" />
              <text x="87" y="40" textAnchor="middle" fill="#D1FAE5" fontSize="6" fontFamily="monospace">OFFICE</text>

              <rect x="12" y="65" width="38" height="36" fill="#F59E0B" fillOpacity="0.18" stroke="#FBBF24" strokeWidth="1" className="bpd-blueprint-stroke" />
              <text x="31" y="86" textAnchor="middle" fill="#FEF3C7" fontSize="6" fontFamily="monospace">CORE</text>

              <rect x="54" y="53" width="56" height="48" fill="#2563EB" fillOpacity="0.18" stroke="#60A5FA" strokeWidth="1" className="bpd-blueprint-stroke" />
              <text x="82" y="79" textAnchor="middle" fill="#E2E8F0" fontSize="6" fontFamily="monospace">CONF. HALL</text>

              {/* Door Swing Arc */}
              <path d="M 60 61 A 10 10 0 0 1 70 71" fill="none" stroke="#FBBF24" strokeWidth="1" strokeDasharray="2 1" />
              {/* Window Line */}
              <line x1="20" y1="25" x2="46" y2="25" stroke="#10B981" strokeWidth="2.5" />
              <text x="61" y="109" textAnchor="middle" fill="#94A3B8" fontSize="6" fontFamily="monospace">
                SCALE 1:100 • 1,420 m²
              </text>
            </g>

            {/* Right Animated Dimension Line */}
            <g opacity="0.85">
              <line x1="382" y1="100" x2="382" y2="304" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="4 3" />
              <line x1="375" y1="100" x2="389" y2="100" stroke="#F59E0B" strokeWidth="1.5" />
              <line x1="375" y1="304" x2="389" y2="304" stroke="#F59E0B" strokeWidth="1.5" />
              <rect x="389" y="191" width="54" height="20" rx="4" fill="#F59E0B" fillOpacity="0.16" stroke="#F59E0B" strokeWidth="0.8" />
              <text x="416" y="204" textAnchor="middle" fill="#F59E0B" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                24.5 m
              </text>
            </g>

            {/* Main Animated Building Tower (Center: 6 Floors Rising Sequentially) */}
            <g>
              {/* Side 3D Perspective Wing */}
              <polygon
                points="324,132 356,148 356,304 324,304"
                fill="url(#bpdTowerSide)"
                stroke="#3B82F6"
                strokeWidth="1"
                strokeOpacity="0.5"
              />
              {[0, 1, 2, 3, 4].map((i) => (
                <line
                  key={`side-l-${i}`}
                  x1="324"
                  y1={164 + i * 28}
                  x2="356"
                  y2={176 + i * 26}
                  stroke="#60A5FA"
                  strokeWidth="0.8"
                  strokeOpacity="0.35"
                />
              ))}

              {/* Blueprint Outer Wireframe Ghost */}
              <rect
                x="196"
                y="102"
                width="128"
                height="202"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="1.4"
                strokeDasharray="6 4"
                className="bpd-blueprint-stroke"
                opacity="0.7"
              />

              {/* Floor-by-Floor Animated Construction */}
              {[0, 1, 2, 3, 4, 5].map((floorIdx) => {
                const floorH = 32;
                const y = 304 - (floorIdx + 1) * floorH;
                const delay = `${floorIdx * 0.48}s`;
                const isBlueprint = currentMode === 'planning';
                const isStructure = currentMode === 'structure';

                return (
                  <g
                    key={`floor-${floorIdx}`}
                    className="bpd-floor"
                    style={{ animationDelay: delay }}
                  >
                    {/* Floor Slab & Core Body */}
                    <rect
                      x="196"
                      y={y}
                      width="128"
                      height={floorH}
                      fill={isBlueprint ? 'rgba(37,99,235,0.12)' : isStructure ? 'rgba(15,23,42,0.55)' : '#102A56'}
                      stroke="#60A5FA"
                      strokeWidth="1.2"
                    />
                    {/* Concrete Slab Beam Edge */}
                    <rect
                      x="194"
                      y={y + floorH - 5}
                      width="132"
                      height="5"
                      fill="#94A3B8"
                    />

                    {/* Structural Columns */}
                    <rect x="200" y={y + 1} width="5" height={floorH - 6} fill="#CBD5E1" opacity={isStructure ? '1' : '0.55'} />
                    <rect x="242" y={y + 1} width="5" height={floorH - 6} fill="#CBD5E1" opacity={isStructure ? '1' : '0.55'} />
                    <rect x="276" y={y + 1} width="5" height={floorH - 6} fill="#CBD5E1" opacity={isStructure ? '1' : '0.55'} />
                    <rect x="315" y={y + 1} width="5" height={floorH - 6} fill="#CBD5E1" opacity={isStructure ? '1' : '0.55'} />

                    {/* Structural Seismic Bracing (visible prominently in Structure stage) */}
                    {isStructure && (
                      <>
                        <line x1="205" y1={y + 2} x2="242" y2={y + floorH - 5} stroke="#F59E0B" strokeWidth="1.1" strokeOpacity="0.85" />
                        <line x1="242" y1={y + 2} x2="205" y2={y + floorH - 5} stroke="#F59E0B" strokeWidth="1.1" strokeOpacity="0.85" />
                        <line x1="281" y1={y + 2} x2="315" y2={y + floorH - 5} stroke="#F59E0B" strokeWidth="1.1" strokeOpacity="0.85" />
                      </>
                    )}

                    {/* Illuminated Curtain-Wall Windows (BIM Elevation mode) */}
                    {!isStructure && (
                      <g>
                        {[0, 1, 2, 3, 4].map((wIdx) => (
                          <rect
                            key={`win-${floorIdx}-${wIdx}`}
                            x={208 + wIdx * 21}
                            y={y + 6}
                            width="16"
                            height="16"
                            rx="1.5"
                            fill={wIdx % 2 === 0 ? 'url(#bpdGlassGrad)' : '#38BDF8'}
                            className="bpd-window-glow"
                            style={{ animationDelay: `${(floorIdx * 0.35 + wIdx * 0.25).toFixed(2)}s` }}
                          />
                        ))}
                      </g>
                    )}

                    {/* Floor Level Marker Tag on Left */}
                    <text
                      x="189"
                      y={y + 20}
                      textAnchor="end"
                      fill="#94A3B8"
                      fontSize="7"
                      fontFamily="monospace"
                    >
                      L{floorIdx + 1}
                    </text>
                  </g>
                );
              })}

              {/* Rooftop Parapet, Core Penthouse & Solar PV Canopy */}
              <g className="bpd-floor" style={{ animationDelay: '2.9s' }}>
                <rect x="194" y="106" width="132" height="6" rx="1" fill="#3B82F6" />
                <rect x="234" y="88" width="44" height="18" rx="1" fill="#1E293B" stroke="#60A5FA" strokeWidth="1" />
                {/* Solar PV Panels */}
                <polygon points="282,102 318,92 322,96 286,106" fill="#2563EB" stroke="#93C5FD" strokeWidth="1" />
                {/* Antenna Mast */}
                <line x1="256" y1="88" x2="256" y2="68" stroke="#94A3B8" strokeWidth="1.5" />
                <circle cx="256" cy="68" r="2.5" fill="#EF4444" className="animate-pulse" />
              </g>
            </g>

            {/* Animated Tower Crane on Right Side */}
            <g>
              {/* Mast Tower */}
              <line x1="458" y1="68" x2="458" y2="304" stroke="#F59E0B" strokeWidth="4" />
              <line x1="468" y1="68" x2="468" y2="304" stroke="#F59E0B" strokeWidth="4" />
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <path
                  key={`crane-x-${i}`}
                  d={`M 458 ${76 + i * 25} L 468 ${96 + i * 25} M 468 ${76 + i * 25} L 458 ${96 + i * 25}`}
                  stroke="#F59E0B"
                  strokeWidth="1.2"
                  strokeOpacity="0.8"
                />
              ))}
              {/* Horizontal Jib & Counter-jib */}
              <polygon points="300,66 498,66 463,46" fill="none" stroke="#FBBF24" strokeWidth="1.6" />
              <rect x="296" y="65" width="206" height="5" rx="1" fill="#F59E0B" />
              {/* Counterweight Block */}
              <rect x="484" y="60" width="22" height="14" rx="1" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
              {/* Operator Cab */}
              <rect x="451" y="72" width="12" height="12" rx="1" fill="#38BDF8" fillOpacity="0.7" stroke="#F59E0B" strokeWidth="1" />

              {/* Moving Trolley + Hoist Cable + Beam Load */}
              <g className="bpd-crane-trolley">
                <rect x="338" y="69" width="14" height="5" rx="1" fill="#E2E8F0" />
                <g className="bpd-hoist">
                  <line x1="345" y1="74" x2="345" y2="112" stroke="#CBD5E1" strokeWidth="1.2" />
                  <path d="M 342 112 Q 345 118 348 112" fill="none" stroke="#FBBF24" strokeWidth="1.8" />
                  {/* Suspended Steel Beam */}
                  <rect x="323" y="116" width="44" height="5" rx="1" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="0.6" />
                </g>
              </g>
            </g>

            {/* Secondary Background Skyline Silhouette */}
            <g opacity="0.2">
              <rect x="148" y="218" width="38" height="86" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="0.8" />
              <rect x="364" y="236" width="44" height="68" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="0.8" />
              <rect x="414" y="254" width="34" height="50" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="0.8" />
            </g>
          </svg>

          {/* Floating Top-Left HUD Badge */}
          <div className="bpd-float absolute top-3.5 left-3.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 shadow-lg flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Compliance</p>
              <p className="text-[11px] font-bold text-slate-800 dark:text-white font-mono">IS 456 • NBC 2016</p>
            </div>
          </div>

          {/* Floating Top-Right Telemetry Badge */}
          <div className="bpd-float-delayed absolute top-14 right-3.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 shadow-lg flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-blue-500/15 text-bpd-blue dark:text-blue-400 flex items-center justify-center">
              <Ruler className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">FSI / Floors</p>
              <p className="text-[11px] font-bold text-slate-800 dark:text-white font-mono">2.85 • G+5 SMRF</p>
            </div>
          </div>
        </div>

        {/* Bottom Progress Strip */}
        <div className="px-4 py-3 bg-slate-50 dark:bg-[#091324] border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 font-medium whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Live Planning Engine</span>
          </div>
          <div className="flex-1 max-w-[180px] h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="bpd-progress-fill h-full bg-gradient-to-r from-bpd-blue via-cyan-400 to-emerald-400 rounded-full" />
          </div>
          <span className="font-mono font-bold text-bpd-blue dark:text-blue-400 whitespace-nowrap">
            {currentMode === 'planning' ? 'CAD DRAFT' : currentMode === 'structure' ? 'REBAR QA' : '3D BIM'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default HeroBuildingAnimation;
