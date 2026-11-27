import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene4_TheCulprits: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Header Stamp Pop
  const stampPop = spring({
    frame: frame - 2,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  // 2. Staggered Card Springs (Cards 1 to 4)
  const card1Spring = spring({ frame: frame - 5, fps, config: { damping: 12, stiffness: 150 } });
  const card2Spring = spring({ frame: frame - 9, fps, config: { damping: 12, stiffness: 150 } });
  const card3Spring = spring({ frame: frame - 13, fps, config: { damping: 12, stiffness: 150 } });
  const card4Spring = spring({ frame: frame - 17, fps, config: { damping: 12, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ backgroundColor: '#050b14' }}>
      {/* ✨ 1. Animated Floating Particles (Indigo Theme) */}
      <ParticleBackground theme="indigo" />

      {/* 2. Main Visual Canvas */}
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          fontFamily: "'Fredoka', 'Plus Jakarta Sans', sans-serif",
        }}
      >
        <defs>
          <filter id="cardShadow4" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Header Stamp (Safe at Y=180) */}
        <g transform={`translate(540, 180) rotate(1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-310"
            y="-38"
            width="620"
            height="76"
            rx="28"
            fill="#082f49"
            stroke="#38bdf8"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(56, 189, 248, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#e0f2fe"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            4 PEMICU UTAMA KEDUTAN
          </text>
        </g>

        {/* ══════════════════════════════════════════════════════════════
            2x2 CULPRIT CARDS (Roomy 480px x 300px, Sits Closer to Captions)
            Left Col: X=280, Right Col: X=800
            Row 1: Y=520, Row 2: Y=860
            ══════════════════════════════════════════════════════════════ */}

        {/* CARD 1: MATA LELAH - Top Left */}
        <g transform={`translate(280, 520) scale(${Math.max(0, card1Spring)})`}>
          <rect
            x="-235"
            y="-150"
            width="470"
            height="300"
            rx="30"
            fill="#0c1e36"
            stroke="#0284c7"
            strokeWidth="4"
            filter="url(#cardShadow4)"
          />

          {/* Tag Pill */}
          <rect x="-75" y="-132" width="150" height="32" rx="16" fill="#0369a1" />
          <text x="0" y="-111" fontSize="18" fontWeight="800" fill="#bae6fd" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            PEMICU #1
          </text>

          {/* Icon: Smartphone with Blue Radiation Waves */}
          <g transform="translate(0, -50)">
            <rect x="-24" y="-36" width="48" height="72" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
            <rect x="-18" y="-28" width="36" height="54" rx="6" fill="#38bdf8" fillOpacity="0.85" />
            <circle cx="0" cy="30" r="3" fill="#94a3b8" />
            {/* Radiation waves */}
            <path d="M 32 -18 Q 44 -5 32 8" fill="none" stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round" />
            <path d="M 42 -28 Q 58 -5 42 18" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Text Content (Centered, Roomy) */}
          <text x="0" y="24" fontSize="28" fontWeight="900" fill="#38bdf8" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            MATA LELAH
          </text>
          <text x="0" y="60" fontSize="22" fontWeight="700" fill="#e2e8f0" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            Menatap Layar Gadget
          </text>
          <text x="0" y="92" fontSize="20" fontWeight="600" fill="#94a3b8" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            Terlalu Lama Tanpa Kedip
          </text>
        </g>

        {/* CARD 2: KURANG TIDUR - Top Right */}
        <g transform={`translate(800, 520) scale(${Math.max(0, card2Spring)})`}>
          <rect
            x="-235"
            y="-150"
            width="470"
            height="300"
            rx="30"
            fill="#191338"
            stroke="#6366f1"
            strokeWidth="4"
            filter="url(#cardShadow4)"
          />

          {/* Tag Pill */}
          <rect x="-75" y="-132" width="150" height="32" rx="16" fill="#4338ca" />
          <text x="0" y="-111" fontSize="18" fontWeight="800" fill="#e0e7ff" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            PEMICU #2
          </text>

          {/* Icon: Battery Drop & Crescent Moon */}
          <g transform="translate(0, -50)">
            <rect x="-36" y="-22" width="72" height="42" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="3" />
            <rect x="38" y="-10" width="6" height="18" rx="2" fill="#818cf8" />
            <rect x="-30" y="-16" width="20" height="30" rx="4" fill="#ef4444" />
            <text x="6" y="3" fontSize="18" fontWeight="900" fill="#f87171" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              15%
            </text>
            <path d="M -12 -34 A 16 16 0 1 0 12 -50 A 12 12 0 0 1 -12 -34 Z" fill="#fbbf24" />
          </g>

          {/* Text Content */}
          <text x="0" y="24" fontSize="28" fontWeight="900" fill="#a5b4fc" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            KURANG TIDUR
          </text>
          <text x="0" y="60" fontSize="22" fontWeight="700" fill="#e2e8f0" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            Begadang Semalaman
          </text>
          <text x="0" y="92" fontSize="20" fontWeight="600" fill="#94a3b8" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            Baterai Saraf Drop Total
          </text>
        </g>

        {/* CARD 3: STRES TINGGI - Bottom Left */}
        <g transform={`translate(280, 860) scale(${Math.max(0, card3Spring)})`}>
          <rect
            x="-235"
            y="-150"
            width="470"
            height="300"
            rx="30"
            fill="#2c1a06"
            stroke="#f59e0b"
            strokeWidth="4"
            filter="url(#cardShadow4)"
          />

          {/* Tag Pill */}
          <rect x="-75" y="-132" width="150" height="32" rx="16" fill="#b45309" />
          <text x="0" y="-111" fontSize="18" fontWeight="800" fill="#fef3c7" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            PEMICU #3
          </text>

          {/* Icon: Pressure Gauge Overload */}
          <g transform="translate(0, -50)">
            <ellipse cx="0" cy="5" rx="36" ry="36" fill="#1e1b4b" stroke="#f59e0b" strokeWidth="3" />
            <path d="M -26 5 A 26 26 0 0 1 26 5" fill="none" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
            <line x1="0" y1="5" x2="18" y2="-15" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="0" cy="5" r="6" fill="#f59e0b" />
          </g>

          {/* Text Content */}
          <text x="0" y="24" fontSize="28" fontWeight="900" fill="#fbbf24" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            STRES TINGGI
          </text>
          <text x="0" y="60" fontSize="22" fontWeight="700" fill="#e2e8f0" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            Hormon Kortisol Naik
          </text>
          <text x="0" y="92" fontSize="20" fontWeight="600" fill="#94a3b8" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            Bikin Saraf Wajah Tegang
          </text>
        </g>

        {/* CARD 4: BANYAK KAFEIN - Bottom Right */}
        <g transform={`translate(800, 860) scale(${Math.max(0, card4Spring)})`}>
          <rect
            x="-235"
            y="-150"
            width="470"
            height="300"
            rx="30"
            fill="#2a080c"
            stroke="#ef4444"
            strokeWidth="4"
            filter="url(#cardShadow4)"
          />

          {/* Tag Pill */}
          <rect x="-75" y="-132" width="150" height="32" rx="16" fill="#b91c1c" />
          <text x="0" y="-111" fontSize="18" fontWeight="800" fill="#fee2e2" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            PEMICU #4
          </text>

          {/* Icon: Steaming Coffee Mug */}
          <g transform="translate(0, -50)">
            <rect x="-24" y="-15" width="48" height="46" rx="8" fill="#78350f" stroke="#ef4444" strokeWidth="2.5" />
            <path d="M 24 -7 C 38 -7 38 18 24 18" fill="none" stroke="#ef4444" strokeWidth="3" />
            <path d="M -10 -22 Q -4 -30 -10 -38" fill="none" stroke="#fca5a5" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 4 -22 Q 10 -30 4 -38" fill="none" stroke="#fca5a5" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="-3,-4 3,-4 0,4 5,4 -4,14 -1,6 -6,6" fill="#facc15" />
          </g>

          {/* Text Content */}
          <text x="0" y="24" fontSize="28" fontWeight="900" fill="#f87171" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            BANYAK KAFEIN
          </text>
          <text x="0" y="60" fontSize="22" fontWeight="700" fill="#e2e8f0" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            Kelebihan Minum Kopi
          </text>
          <text x="0" y="92" fontSize="20" fontWeight="600" fill="#94a3b8" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            Over-stimulasi Saraf Otot
          </text>
        </g>

        {/* ── BOTTOM FLOATING RIBBON: SUMMARY CALLOUT (Y=1115, Closer to captions) ── */}
        <g transform={`translate(540, 1115) scale(${Math.max(0, card4Spring)})`}>
          <rect
            x="-460"
            y="-42"
            width="920"
            height="84"
            rx="22"
            fill="#1e1b4b"
            stroke="#818cf8"
            strokeWidth="3.5"
            filter="drop-shadow(0 12px 30px rgba(129, 140, 248, 0.4))"
          />
          <text
            x="0"
            y="12"
            fontFamily="'Fredoka', sans-serif"
            fontSize="24"
            fontWeight="900"
            fill="#e0e7ff"
            textAnchor="middle"
            letterSpacing="0.5px"
          >
            Kombinasi Pemicu Ini Bikin Saraf Mata Menegang! ⚡
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
