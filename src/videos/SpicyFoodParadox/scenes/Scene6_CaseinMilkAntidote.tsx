import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene6_CaseinMilkAntidote: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampPop = spring({
    frame: frame - 4,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  const cardPop = spring({
    frame: frame - 8,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const micelleRotate = frame * 1.2;

  return (
    <AbsoluteFill>
      <ParticleBackground theme="emerald" />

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
          <linearGradient id="milkBoxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#064e3b" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="milkCartonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <radialGradient id="mintReliefGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Header Stamp at Top */}
        <g transform={`translate(540, 230) rotate(1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-290"
            y="-38"
            width="580"
            height="76"
            rx="28"
            fill="#064e3b"
            stroke="#34d399"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(52, 211, 153, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#dcfce7"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            PENYELAMAT ILMIAH: SUSU DINGIN!
          </text>
        </g>

        {/* 2. Organic Kurzgesagt Casein Stage (Centered at y=845, Closer to Captions) */}
        <g transform={`translate(540, 845) scale(${Math.max(0, cardPop)})`}>
          {/* Calming Mint Aura Glow */}
          <circle cx="0" cy="-60" r="380" fill="rgba(16, 185, 129, 0.14)" />

          {/* Sci-Fi Orbit Guide Rings */}
          <ellipse cx="0" cy="-60" rx="360" ry="245" fill="none" stroke="#064e3b" strokeWidth="2" strokeDasharray="8 8" opacity="0.6" />
          <ellipse cx="0" cy="-60" rx="395" ry="275" fill="none" stroke="#022c22" strokeWidth="2.5" />

          {/* Subtitle Badge */}
          <g transform="translate(0, -325)">
            <rect x="-280" y="-24" width="560" height="48" rx="24" fill="#064e3b" stroke="#34d399" strokeWidth="2.5" />
            <text
              x="0"
              y="8"
              fill="#d1fae5"
              fontSize="22"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="0.5"
            >
              🥛 MEKANISME PROTEIN KASEIN
            </text>
          </g>

          {/* ── LEFT: MILK CARTON HERO (x=-220, y=-80) ── */}
          <g transform="translate(-220, -80)">
            {/* Milk Carton Body */}
            <path
              d="M -70 120 L -70 -70 L -40 -120 L 40 -120 L 70 -70 L 70 120 Z"
              fill="url(#milkCartonGrad)"
              stroke="#0f172a"
              strokeWidth="4"
            />
            {/* Blue Carton Accent */}
            <path d="M -70 20 L 70 20 L 70 120 L -70 120 Z" fill="#0284c7" />
            <text x="0" y="65" fill="#ffffff" fontSize="30" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              MILK
            </text>
            <text x="0" y="98" fill="#bae6fd" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              KASEIN
            </text>
            {/* Cute Cow Spot */}
            <ellipse cx="-25" cy="-25" rx="18" ry="12" fill="#0f172a" />
            <ellipse cx="30" cy="-35" rx="14" ry="10" fill="#0f172a" />
          </g>

          {/* ── RIGHT: MOLECULAR CASEIN MICELLE PAC-MAN / TRAP (x=160, y=-80) ── */}
          <g transform="translate(160, -80)">
            {/* Rotating Casein Protein Shield Ring */}
            <g transform={`rotate(${micelleRotate})`}>
              {[0, 45, 90, 135, 180, 225, 270, 315].map((ang, ai) => (
                <g key={ai} transform={`rotate(${ang}) translate(0, -95)`}>
                  <circle cx="0" cy="0" r="18" fill="#f8fafc" stroke="#34d399" strokeWidth="3.5" />
                  <line x1="0" y1="18" x2="0" y2="44" stroke="#a7f3d0" strokeWidth="4.5" />
                </g>
              ))}
            </g>

            {/* Trapped Capsaicin Oil Molecule in the Middle */}
            <circle cx="0" cy="0" r="50" fill="#ef4444" stroke="#facc15" strokeWidth="4.5" />
            <text x="0" y="8" fill="#ffffff" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              CAPSAICIN
            </text>
          </g>

          {/* ── SINGLE BOLD BOTTOM ACTION BANNER (At y=260, rich floating ribbon) ── */}
          <g transform="translate(0, 260)">
            <rect
              x="-360"
              y="-45"
              width="720"
              height="90"
              rx="26"
              fill="rgba(6, 78, 59, 0.95)"
              stroke="#34d399"
              strokeWidth="3.5"
              filter="drop-shadow(0 12px 28px rgba(16, 185, 129, 0.45))"
            />
            <text
              x="0"
              y="12"
              fill="#dcfce7"
              fontSize="30"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="0.5"
            >
              KASEIN SUSU MEMBILAS MINYAK CABAI! 🧼
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
