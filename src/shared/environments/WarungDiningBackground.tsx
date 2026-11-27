import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

interface WarungDiningBackgroundProps {
  lightingTheme?: 'fiery' | 'chilled' | 'neutral';
}

export const WarungDiningBackground: React.FC<WarungDiningBackgroundProps> = ({
  lightingTheme = 'fiery',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle pendant lamp swing
  const lampSway = Math.sin((frame / fps) * Math.PI * 1.5) * 1.6;

  // Ambient lighting tint based on theme
  const wallTopColor =
    lightingTheme === 'fiery'
      ? '#2d0a0a'
      : lightingTheme === 'chilled'
      ? '#082f49'
      : '#1e1e2f';

  const wallBottomColor =
    lightingTheme === 'fiery'
      ? '#170404'
      : lightingTheme === 'chilled'
      ? '#0c1a29'
      : '#0f172a';

  const spotlightColor =
    lightingTheme === 'fiery'
      ? 'rgba(251, 146, 60, 0.22)'
      : lightingTheme === 'chilled'
      ? 'rgba(56, 189, 248, 0.20)'
      : 'rgba(253, 224, 71, 0.16)';

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{
          width: '100%',
          height: '100%',
          fontFamily: "'Fredoka', 'Plus Jakarta Sans', sans-serif",
        }}
      >
        <defs>
          {/* Wall gradient */}
          <linearGradient id="warungWallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={wallTopColor} />
            <stop offset="65%" stopColor={wallBottomColor} />
            <stop offset="100%" stopColor="#050508" />
          </linearGradient>

          {/* Floor gradient */}
          <linearGradient id="warungFloorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#291508" />
            <stop offset="100%" stopColor="#120904" />
          </linearGradient>

          {/* Pendant lamp cone light */}
          <linearGradient id="lampConeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={spotlightColor} />
            <stop offset="85%" stopColor={spotlightColor} />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          {/* Blackboard frame */}
          <linearGradient id="boardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* ── 1. BACKGROUND WALL (Y=0 to Y=1060) ── */}
        <rect x="0" y="0" width="1080" height="1060" fill="url(#warungWallGrad)" />

        {/* Subway Tile Texture on Wall (subtle bistro tiles) */}
        {Array.from({ length: 14 }).map((_, rowIndex) => {
          const yPos = rowIndex * 65 + 100;
          const isOffset = rowIndex % 2 === 1;
          const xOffset = isOffset ? 60 : 0;
          return (
            <g key={rowIndex} opacity="0.14">
              <line x1="0" y1={yPos} x2="1080" y2={yPos} stroke="#cbd5e1" strokeWidth="1.5" />
              {Array.from({ length: 10 }).map((_, colIndex) => {
                const xPos = colIndex * 120 + xOffset;
                return (
                  <line
                    key={colIndex}
                    x1={xPos}
                    y1={yPos}
                    x2={xPos}
                    y2={yPos + 65}
                    stroke="#cbd5e1"
                    strokeWidth="1.5"
                  />
                );
              })}
            </g>
          );
        })}

        {/* ── 2. WALL DECORATIONS ── */}

        {/* Left Side: Blackboard Warung Menu Signboard */}
        <g transform="translate(140, 520) rotate(-2)">
          {/* Wood Frame */}
          <rect
            x="-110"
            y="-140"
            width="220"
            height="280"
            rx="16"
            fill="#78350f"
            stroke="#451a03"
            strokeWidth="5"
            filter="drop-shadow(0px 8px 18px rgba(0,0,0,0.5))"
          />
          {/* Inner Blackboard */}
          <rect x="-96" y="-126" width="192" height="252" rx="10" fill="url(#boardGrad)" />

          {/* Chalk Text & Graphics */}
          <text
            x="0"
            y="-88"
            fill="#facc15"
            fontSize="18"
            fontWeight="900"
            textAnchor="middle"
            fontFamily="'Fredoka', sans-serif"
          >
            SPESIAL PEDAS 🔥
          </text>
          <line x1="-75" y1="-75" x2="75" y2="-75" stroke="#fef08a" strokeWidth="2" strokeDasharray="5 3" />

          <text x="-80" y="-45" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="'Fredoka', sans-serif">
            • Mie Pedas
          </text>
          <text x="-80" y="-18" fill="#f87171" fontSize="14" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
            Level 1 - 50 🌶️
          </text>

          <text x="-80" y="16" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="'Fredoka', sans-serif">
            • Ayam Geprek
          </text>
          <text x="-80" y="42" fill="#fb923c" fontSize="14" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
            Sambal Bawang 💥
          </text>

          <rect x="-70" y="68" width="140" height="34" rx="10" fill="#dc2626" opacity="0.9" />
          <text x="0" y="91" fill="#fef08a" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            SUPER PEDAS!
          </text>
        </g>

        {/* Right Side: Kitchen / Warung Shelf & Chili Garland */}
        <g transform="translate(930, 510)">
          {/* Wooden Shelf */}
          <rect
            x="-110"
            y="20"
            width="220"
            height="22"
            rx="6"
            fill="#78350f"
            stroke="#451a03"
            strokeWidth="3"
            filter="drop-shadow(0px 6px 12px rgba(0,0,0,0.5))"
          />
          {/* Shelf Metal Brackets */}
          <polygon points="-80,42 -65,42 -80,75" fill="#334155" />
          <polygon points="65,42 80,42 80,75" fill="#334155" />

          {/* Jars on Shelf */}
          {/* Jar 1: Red Chili Flakes / Sambal */}
          <g transform="translate(-65, -15)">
            <rect x="-20" y="-35" width="40" height="55" rx="8" fill="#ef4444" opacity="0.85" stroke="#ffffff" strokeWidth="2" />
            <rect x="-14" y="-44" width="28" height="10" rx="3" fill="#f59e0b" />
            <circle cx="0" cy="-6" r="6" fill="#fef08a" />
          </g>
          {/* Jar 2: Pickles / Green Condiment */}
          <g transform="translate(-15, -12)">
            <rect x="-18" y="-30" width="36" height="48" rx="8" fill="#10b981" opacity="0.85" stroke="#ffffff" strokeWidth="2" />
            <rect x="-12" y="-38" width="24" height="9" rx="3" fill="#f59e0b" />
          </g>
          {/* Jar 3: Kecap Manis Bottle */}
          <g transform="translate(45, -24)">
            <path d="M -12 24 L -12 0 Q -12 -18 -4 -25 L -4 -38 L 4 -38 L 4 -25 Q 12 -18 12 0 L 12 24 Z" fill="#1e1b4b" stroke="#ffffff" strokeWidth="1.5" />
            <rect x="-8" y="2" width="16" height="15" fill="#facc15" />
          </g>

          {/* Hanging Red Chili Garland (Untaian Cabai Merah) */}
          <g transform="translate(0, -90)">
            {/* Garland String */}
            <path d="M 0 -30 Q -15 25 5 70" fill="none" stroke="#65a30d" strokeWidth="3" />
            {/* Hanging Chili Peppers */}
            {[
              { x: -10, y: -15, rot: 25 },
              { x: 12, y: 10, rot: -30 },
              { x: -8, y: 35, rot: 35 },
              { x: 6, y: 60, rot: -20 },
            ].map((ch, ci) => (
              <g key={ci} transform={`translate(${ch.x}, ${ch.y}) rotate(${ch.rot})`}>
                {/* Green Stem */}
                <path d="M 0 -10 Q 3 -16 6 -14" fill="none" stroke="#4d7c0f" strokeWidth="3" strokeLinecap="round" />
                <path d="M -4 -8 L 4 -8 L 0 -3 Z" fill="#65a30d" />
                {/* Curved Chili Body */}
                <path
                  d="M -5 -6 Q -8 15 2 26 Q 5 15 5 -6 Z"
                  fill="#dc2626"
                  stroke="#991b1b"
                  strokeWidth="1.5"
                />
              </g>
            ))}
          </g>
        </g>

        {/* ── 3. HANGING PENDANT LAMP OVER TABLE (Clear of top header stamp) ── */}
        <g transform={`translate(540, 310) rotate(${lampSway})`}>
          {/* Ceiling Cord */}
          <line x1="0" y1="-310" x2="0" y2="40" stroke="#0f172a" strokeWidth="4" />

          {/* Translucent Light Spotlight Beam Shining Down Onto Table */}
          <polygon
            points="0,60 -360,780 360,780"
            fill="url(#lampConeGrad)"
            style={{ mixBlendMode: 'screen' }}
          />

          {/* Metal Lamp Shade / Dome */}
          <path
            d="M -55 55
               C -45 20 -20 10 0 10
               C 20 10 45 20 55 55
               Z"
            fill="#0f172a"
            stroke="#f59e0b"
            strokeWidth="3.5"
          />
          {/* Lamp Rim & Socket */}
          <ellipse cx="0" cy="55" rx="55" ry="12" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
          <rect x="-10" y="0" width="20" height="12" rx="3" fill="#d97706" />

          {/* Glowing Light Bulb */}
          <circle cx="0" cy="58" r="14" fill="#fef08a" filter="drop-shadow(0px 0px 12px #facc15)" />
        </g>

        {/* ── 4. TILED FLOOR (From Y=1060 down to Y=1920) ── */}
        <rect x="0" y="1060" width="1080" height="860" fill="url(#warungFloorGrad)" />
        {/* Floor perspective grout lines */}
        {[1150, 1260, 1390, 1540, 1710].map((fy, fi) => (
          <line key={fi} x1="0" y1={fy} x2="1080" y2={fy} stroke="#0c0603" strokeWidth="3" opacity="0.7" />
        ))}
        {[120, 320, 540, 760, 960].map((fx, fi) => (
          <line
            key={fi}
            x1={fx + 25}
            y1="1060"
            x2={fx - 35}
            y2="1920"
            stroke="#0c0603"
            strokeWidth="3"
            opacity="0.5"
          />
        ))}
      </svg>
    </div>
  );
};

interface WarungTableSurfaceProps {
  children?: React.ReactNode;
}

export const WarungTableSurface: React.FC<WarungTableSurfaceProps> = ({ children }) => {
  return (
    <g transform="translate(540, 1070)">
      <defs>
        <linearGradient id="woodTableGradShared" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9a3412" />
          <stop offset="25%" stopColor="#7c2d12" />
          <stop offset="100%" stopColor="#431407" />
        </linearGradient>
      </defs>

      {/* ── 1. UNDER-TABLE STURDY LEGS & DEEP SHADOW ── */}
      {/* Deep Shadow under table (covers floating feet naturally) */}
      <rect x="-480" y="70" width="960" height="150" fill="#000000" opacity="0.82" />

      {/* Sturdy Table Legs */}
      <rect x="-470" y="70" width="40" height="160" rx="4" fill="#3b1306" stroke="#1c0a00" strokeWidth="3" />
      <rect x="430" y="70" width="40" height="160" rx="4" fill="#3b1306" stroke="#1c0a00" strokeWidth="3" />
      {/* Crossbeam Stretcher */}
      <rect x="-440" y="110" width="880" height="24" rx="4" fill="#2a0d04" stroke="#1c0a00" strokeWidth="2.5" />

      {/* Table Shadow on Floor */}
      <ellipse cx="0" cy="180" rx="520" ry="35" fill="#000000" opacity="0.7" />

      {/* ── 2. WOOD TABLE TOP SLAB ── */}
      <rect
        x="-510"
        y="-40"
        width="1020"
        height="110"
        rx="18"
        fill="url(#woodTableGradShared)"
        stroke="#431407"
        strokeWidth="5"
        filter="drop-shadow(0px 16px 30px rgba(0,0,0,0.7))"
      />
      {/* Wood Grain Highlight Line */}
      <line x1="-480" y1="-25" x2="480" y2="-25" stroke="#ea580c" strokeWidth="3" opacity="0.45" />
      <line x1="-450" y1="5" x2="450" y2="5" stroke="#431407" strokeWidth="2.5" opacity="0.6" />

      {/* ── 3. LEFT TABLE PROPS: TISSUE BOX & SAMBAL BOTTLE ── */}
      <g transform="translate(-390, -42)">
        {/* Red Napkin Box (Kotak Tisu Warung) */}
        <rect x="-32" y="-36" width="64" height="42" rx="8" fill="#dc2626" stroke="#991b1b" strokeWidth="2.5" />
        <ellipse cx="0" cy="-36" rx="18" ry="6" fill="#991b1b" />
        {/* White Tissue peaking out */}
        <path d="M -10 -36 Q 0 -54 12 -44 Q 16 -36 10 -36 Z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
      </g>

      {/* Condiment: Sambal Bottle with nozzle */}
      <g transform="translate(-310, -42)">
        <rect x="-14" y="-48" width="28" height="54" rx="6" fill="#ea580c" stroke="#c2410c" strokeWidth="2" />
        <rect x="-6" y="-60" width="12" height="14" fill="#facc15" />
        <polygon points="-3,-60 3,-60 0,-74" fill="#ef4444" />
      </g>

      {/* ── 4. RIGHT TABLE PROPS: KERUPUK KALENG & CUTLERY HOLDER ── */}
      {/* Cutlery Holder (Tempat Sendok Garpu) */}
      <g transform="translate(300, -42)">
        <rect x="-20" y="-45" width="40" height="50" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="2.5" />
        {/* Spoon Handle */}
        <line x1="-6" y1="-45" x2="-10" y2="-72" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="-10" cy="-76" rx="6" ry="8" fill="#e2e8f0" />
        {/* Fork Handle */}
        <line x1="8" y1="-45" x2="12" y2="-72" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Classic Kerupuk Kaleng (Warung Tin Can) */}
      <g transform="translate(400, -42)">
        {/* Blue Metal Tin Can */}
        <rect
          x="-44"
          y="-80"
          width="88"
          height="86"
          rx="8"
          fill="#0284c7"
          stroke="#0369a1"
          strokeWidth="3.5"
        />
        {/* Glass Front Window */}
        <rect x="-30" y="-64" width="60" height="52" rx="6" fill="#e0f2fe" opacity="0.65" stroke="#bae6fd" strokeWidth="2" />
        {/* Swirled Kerupuk Cracker visible inside */}
        <circle cx="0" cy="-38" r="17" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" strokeDasharray="6 4" />
        {/* Metal Lid Handle */}
        <rect x="-24" y="-90" width="48" height="10" rx="4" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
        <path d="M -10 -90 Q 0 -102 10 -90" fill="none" stroke="#0f172a" strokeWidth="3" />
      </g>

      {/* ── 5. CENTER TABLE CHILDREN (Noodle Bowl or Ice Glass) ── */}
      {children}
    </g>
  );
};
