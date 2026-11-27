import React from 'react';
import { AbsoluteFill } from 'remotion';
import { MainCharacter } from '../../shared/characters/MainCharacter';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';

/**
 * Cover / Thumbnail Episode 6: "Kenapa Minum Air Putih Pas Kepedasan Malah Makin Terbakar?"
 * Format: 9:16 Vertical (1080 x 1920), dioptimalkan untuk keterbacaan thumbnail mobile & grid 1:1/3:4.
 */
export const SpicyFoodParadoxCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070a12', overflow: 'hidden' }}>
      <ParticleBackground theme="rose" transparentBg={false} />

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <radialGradient id="ep6FireGlow" cx="24%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#ea580c" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#070a12" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ep6MilkGlow" cx="76%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#0284c7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#070a12" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="ep6StageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <linearGradient id="ep6FlameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="55%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>
        </defs>

        {/* Split-World Aura: Fiery Left vs Cooling Right */}
        <rect x="0" y="0" width="540" height="1920" fill="url(#ep6FireGlow)" />
        <rect x="540" y="0" width="540" height="1920" fill="url(#ep6MilkGlow)" />

        {/* Stylized Background Flames (Left) */}
        <g opacity="0.32" fill="url(#ep6FlameGrad)">
          <path d="M 40 1350 C 10 1180, 120 1120, 95 960 C 165 1040, 210 1130, 185 1230 C 225 1170, 260 1120, 255 1040 C 330 1130, 340 1250, 290 1350 Z" />
          <path d="M 270 1350 C 250 1220, 340 1160, 325 1060 C 390 1130, 420 1240, 390 1350 Z" />
        </g>

        {/* Stylized Cooling Wave & Drops (Right) */}
        <g opacity="0.28" fill="#38bdf8">
          <path d="M 590 1350 C 660 1160, 810 1210, 880 1070 C 960 1140, 1020 1230, 1080 1160 L 1080 1350 Z" />
          <circle cx="885" cy="690" r="18" />
          <circle cx="960" cy="760" r="12" />
          <circle cx="770" cy="650" r="10" />
        </g>

        {/* Subtle Center Divider */}
        <line
          x1="540"
          y1="610"
          x2="540"
          y2="1335"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="3"
          strokeDasharray="10 14"
        />

        {/* Grounded Stage Horizon (Y=1350) */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#090d18"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#ep6StageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* === LEFT FLOATING OBJECT: WATER GLASS + FLAMES + RED X === */}
        <g transform="translate(210, 890)">
          <circle cx="0" cy="0" r="118" fill="#450a0a" fillOpacity="0.72" stroke="#ef4444" strokeWidth="6" />
          {/* Water Glass */}
          <path d="M -40 -52 L 40 -52 L 30 58 L -30 58 Z" fill="#38bdf8" fillOpacity="0.35" stroke="#bae6fd" strokeWidth="6" strokeLinejoin="round" />
          <path d="M -34 -8 L 34 -8 L 27 52 L -27 52 Z" fill="#0ea5e9" opacity="0.85" />
          {/* Mini Flame on Top (Backfire!) */}
          <path d="M 0 -75 C -18 -52, -16 -32, 0 -22 C 16 -32, 18 -52, 0 -75 Z" fill="#facc15" />
          {/* Red Cross Badge */}
          <circle cx="74" cy="-72" r="32" fill="#dc2626" stroke="#ffffff" strokeWidth="5" />
          <path d="M 60 -86 L 88 -58 M 88 -86 L 60 -58" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
        </g>

        {/* Left Floating Ribbon (Min 24px!) */}
        <g transform="translate(210, 1055)">
          <rect x="-155" y="-30" width="310" height="60" rx="30" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text
            x="0"
            y="9"
            textAnchor="middle"
            fill="#fecaca"
            fontSize="24"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            AIR: MAKIN PEDAS!
          </text>
        </g>

        {/* === RIGHT FLOATING OBJECT: MILK GLASS + GREEN CHECK === */}
        <g transform="translate(870, 890)">
          <circle cx="0" cy="0" r="118" fill="#082f49" fillOpacity="0.72" stroke="#34d399" strokeWidth="6" />
          {/* Milk Glass */}
          <path d="M -42 -56 L 42 -56 L 32 58 L -32 58 Z" fill="#f8fafc" fillOpacity="0.3" stroke="#e2e8f0" strokeWidth="6" strokeLinejoin="round" />
          <path d="M -36 -14 L 36 -14 L 29 52 L -29 52 Z" fill="#ffffff" />
          {/* Green Check Badge */}
          <circle cx="74" cy="-72" r="32" fill="#10b981" stroke="#ffffff" strokeWidth="5" />
          <path d="M 58 -72 L 70 -60 L 92 -84" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Right Floating Ribbon (Min 24px!) */}
        <g transform="translate(870, 1055)">
          <rect x="-155" y="-30" width="310" height="60" rx="30" fill="#064e3b" stroke="#34d399" strokeWidth="4" />
          <text
            x="0"
            y="9"
            textAnchor="middle"
            fill="#a7f3d0"
            fontSize="24"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            SUSU: REDAKAN API!
          </text>
        </g>

        {/* === CENTER HERO: OFFICIAL MAIN CHARACTER === */}
        <ellipse cx="540" cy="1338" rx="165" ry="26" fill="#020617" opacity="0.7" />
        <g transform="translate(540, 1065)">
          <MainCharacter mood="shocked" scale={1.22} sweatDrop />
        </g>

        {/* === CHANNEL TAG BELOW STAGE HORIZON (Y=1500) === */}
        <text
          x="540"
          y="1505"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="28"
          fontWeight="700"
          fontFamily="'Fredoka', sans-serif"
          letterSpacing="1"
        >
          @tibatibapaham
        </text>
      </svg>

      {/* ── 3. HOOK TITLE & SUB-PILL (Top Padding: top 320px, ~65px head clearance) ── */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 48,
          right: 48,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 900,
            fontSize: 84,
            lineHeight: 1.03,
            color: '#ffffff',
            textShadow: '0 8px 0 #0f172a, 0 16px 32px rgba(0,0,0,0.75)',
          }}
        >
          MINUM AIR
        </div>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 900,
            fontSize: 88,
            lineHeight: 1.05,
            color: '#facc15',
            textShadow: '0 8px 0 #0f172a, 0 16px 32px rgba(0,0,0,0.75)',
            marginBottom: 22,
          }}
        >
          MAKIN PEDAS?!
        </div>

        {/* Sub-Pill */}
        <div
          style={{
            backgroundColor: '#0f172a',
            border: '4px solid #f97316',
            color: '#fed7aa',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: 26,
            padding: '12px 46px',
            borderRadius: 50,
            boxShadow: '0 10px 28px rgba(0,0,0,0.6)',
          }}
        >
          Minyak Cabai vs Susu Hangat
        </div>
      </div>
    </AbsoluteFill>
  );
};
