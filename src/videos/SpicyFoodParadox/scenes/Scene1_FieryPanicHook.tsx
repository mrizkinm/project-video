import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { WarungDiningBackground, WarungTableSurface } from '../../../shared/environments/WarungDiningBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';

export const Scene1_FieryPanicHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampPop = spring({
    frame: frame - 4,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  const bowlPop = spring({
    frame: frame - 8,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  // Pulsating fire flames from mouth
  const flamePulse = 1 + Math.sin(frame * 0.4) * 0.12;
  const flameWave = Math.sin(frame * 0.3) * 15;

  return (
    <AbsoluteFill>
      {/* 1. Realistic Warung Dining Environment (Wall, Subway Tiles, Menu Board, Shelf, Lamp, Floor) */}
      <WarungDiningBackground lightingTheme="fiery" />

      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 10,
          fontFamily: "'Fredoka', 'Plus Jakarta Sans', sans-serif",
        }}
      >
        <defs>
          <linearGradient id="fireGrad1" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>
          <linearGradient id="fireGradCore" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="60%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <radialGradient id="heatAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
          <filter id="fireGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 2. Dramatic Warning Stamp at Top (Safe at Y=195, above lamp) */}
        <g transform={`translate(540, 195) rotate(-1.5) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-280"
            y="-38"
            width="560"
            height="76"
            rx="28"
            fill="#450a0a"
            stroke="#ef4444"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(239, 68, 68, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#fecaca"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            LEVEL PEDAS MAKSIMAL!
          </text>
        </g>

        {/* 3. Fiery Heat Aura Behind Character */}
        <ellipse cx="540" cy="830" rx="360" ry="240" fill="url(#heatAura)" />

        {/* 4. Main Character Seated at Dining Table */}
        <g transform="translate(540, 930)">
          <MainCharacter
            mood="shocked"
            scale={1.60}
            sweatDrop={true}
          />

          {/* Steaming Red Cheeks / Heat Flush */}
          <ellipse cx="-45" cy="-210" rx="22" ry="12" fill="#ef4444" opacity="0.6" />
          <ellipse cx="45" cy="-210" rx="22" ry="12" fill="#ef4444" opacity="0.6" />

          {/* Steam from ears */}
          <path
            d="M -90 -230 Q -110 -260 -130 -250"
            fill="none"
            stroke="#fecaca"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="8 6"
            strokeDashoffset={-frame * 3}
          />
          <path
            d="M 90 -230 Q 110 -260 130 -250"
            fill="none"
            stroke="#fecaca"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="8 6"
            strokeDashoffset={-frame * 3}
          />

          {/* 5. Giant Fiery Breath / Comic Fire Shooting from Mouth */}
          <g
            transform={`translate(15, -170) rotate(${15 + flameWave * 0.2}) scale(${flamePulse})`}
            filter="url(#fireGlow)"
          >
            {/* Outer Red/Orange Flame */}
            <path
              d="M 0 0
                 C 50 -30 110 -60 170 -40
                 C 210 -25 240 -65 290 -35
                 C 260 15 240 45 280 80
                 C 220 70 170 110 110 70
                 C 60 50 20 25 0 0 Z"
              fill="url(#fireGrad1)"
            />
            {/* Inner Core Flame (Intense Yellow/White) */}
            <path
              d="M 10 0
                 C 45 -18 90 -35 140 -20
                 C 175 -8 200 -35 230 -15
                 C 210 20 190 35 220 55
                 C 175 45 135 70 90 45
                 C 50 30 20 15 10 0 Z"
              fill="url(#fireGradCore)"
            />
            {/* Flying Fire Sparks */}
            {[1, 2, 3].map((spIdx) => {
              const spX = 180 + Math.sin(frame * 0.3 + spIdx) * 60;
              const spY = -60 - ((frame * 4 + spIdx * 25) % 70);
              return <circle key={spIdx} cx={spX} cy={spY} r="5" fill="#fef08a" opacity="0.85" />;
            })}
          </g>
        </g>

        {/* 6. Foreground Dining Table with Warung Props & Steaming Noodle Bowl */}
        <WarungTableSurface>
          {/* Steaming Fiery Bowl of Spicy Noodles (Resting on Table Surface at x=0, y=-42) */}
          <g transform={`translate(0, -42) scale(${Math.max(0, bowlPop) * 1.25})`}>
            {/* Bowl Shadow on Table */}
            <ellipse cx="0" cy="10" rx="145" ry="20" fill="#1c0a00" opacity="0.6" />

            {/* Bowl Outer Ceramic Rim */}
            <path
              d="M -125 -42
                 C -115 12 115 12 125 -42
                 C 75 -54 -75 -54 -125 -42 Z"
              fill="#1e293b"
              stroke="#cbd5e1"
              strokeWidth="4"
            />

            {/* Fiery Red Chili Broth */}
            <ellipse cx="0" cy="-40" rx="108" ry="26" fill="#b91c1c" stroke="#dc2626" strokeWidth="3.5" />

            {/* Floating Curly Noodles */}
            <path
              d="M -70 -42 Q -25 -26 15 -42 Q 60 -54 82 -36"
              fill="none"
              stroke="#facc15"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M -80 -34 Q -32 -20 18 -32 Q 60 -42 76 -28"
              fill="none"
              stroke="#fde047"
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* Red Chili Slices & Seeds */}
            {[-50, -12, 38, 68].map((cx, ci) => (
              <ellipse key={ci} cx={cx} cy={-36 + (ci % 2) * 7} rx="13" ry="8" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
            ))}

            {/* Wooden Chopsticks resting across rim */}
            <line x1="-120" y1="-50" x2="110" y2="-62" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
            <line x1="-115" y1="-44" x2="115" y2="-56" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />

            {/* Steam Wafts Rising from Bowl */}
            {[1, 2, 3].map((stIdx) => {
              const stProg = ((frame * 2 + stIdx * 35) % 80) / 80;
              return (
                <path
                  key={stIdx}
                  d={`M ${-45 + stIdx * 45} -55 Q ${-35 + stIdx * 45 + Math.sin(frame * 0.2 + stIdx) * 15} -120 ${-50 + stIdx * 45} -180`}
                  fill="none"
                  stroke="#fecaca"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity={1 - stProg}
                />
              );
            })}
          </g>
        </WarungTableSurface>
      </svg>
    </AbsoluteFill>
  );
};
