import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene4_ChemicalVillainCapsaicin: React.FC = () => {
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

  const floatY = Math.sin(frame * 0.2) * 10;

  return (
    <AbsoluteFill>
      <ParticleBackground theme="amber" />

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
          <linearGradient id="capsaicinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
          <linearGradient id="chemBoxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.98" />
          </linearGradient>
          <filter id="capsaicinGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Header Stamp at Top */}
        <g transform={`translate(540, 230) rotate(1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-290"
            y="-38"
            width="580"
            height="76"
            rx="28"
            fill="#451a03"
            stroke="#f59e0b"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(245, 158, 11, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#fef08a"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            BIANG KEROK PEDAS: CAPSAICIN!
          </text>
        </g>

        {/* 2. Organic Kurzgesagt Capsaicin Stage (Centered at y=845, Closer to Captions) */}
        <g transform={`translate(540, 845) scale(${Math.max(0, cardPop)})`}>
          {/* Warm Ambient Glow */}
          <circle cx="0" cy="-50" r="380" fill="rgba(245, 158, 11, 0.14)" filter="url(#capsaicinGlow)" />

          {/* Background Sci-Fi Orbit Guide Rings */}
          <ellipse cx="0" cy="-50" rx="360" ry="245" fill="none" stroke="#451a03" strokeWidth="2" strokeDasharray="8 8" opacity="0.6" />
          <ellipse cx="0" cy="-50" rx="395" ry="275" fill="none" stroke="#1f1105" strokeWidth="2.5" />

          {/* Subtitle Badge */}
          <g transform="translate(0, -325)">
            <rect x="-280" y="-24" width="560" height="48" rx="24" fill="#451a03" stroke="#f59e0b" strokeWidth="2.5" />
            <text
              x="0"
              y="8"
              fill="#fde047"
              fontSize="22"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="0.5"
            >
              🔬 SENYAWA MINYAK NON-POLAR (HIDROFOBIK)
            </text>
          </g>

          {/* ── GIANT CAPSAICIN OIL MOLECULE HERO (Center at y=-100) ── */}
          <g transform={`translate(0, ${-95 + floatY})`} filter="url(#capsaicinGlow)">
            {/* Outer Oil Droplet Body */}
            <path
              d="M 0 -140
                 C 75 -55 150 20 150 95
                 C 150 180 85 225 0 225
                 C -85 225 -150 180 -150 95
                 C -150 20 -75 -55 0 -140 Z"
              fill="url(#capsaicinGrad)"
              stroke="#fef08a"
              strokeWidth="5"
            />

            {/* Glowing Oil Sheen / Highlight */}
            <path
              d="M -65 -15 Q -105 40 -100 95"
              fill="none"
              stroke="#ffffff"
              strokeWidth="9"
              strokeLinecap="round"
              opacity="0.75"
            />
            <circle cx="-55" cy="-40" r="10" fill="#ffffff" opacity="0.85" />

            {/* Fiery Character Face on Molecule */}
            <path d="M -60 48 L -20 65" stroke="#7f1d1d" strokeWidth="6" strokeLinecap="round" />
            <path d="M 60 48 L 20 65" stroke="#7f1d1d" strokeWidth="6" strokeLinecap="round" />
            <circle cx="-38" cy="78" r="13" fill="#7f1d1d" />
            <circle cx="-35" cy="76" r="5" fill="#ffffff" />
            <circle cx="38" cy="78" r="13" fill="#7f1d1d" />
            <circle cx="41" cy="76" r="5" fill="#ffffff" />

            {/* Devilish Smile */}
            <path d="M -32 122 Q 0 160 32 122" stroke="#7f1d1d" strokeWidth="5.5" fill="none" strokeLinecap="round" />

            {/* Tag On Droplet */}
            <g transform="translate(0, 160)">
              <rect x="-105" y="-22" width="210" height="44" rx="22" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
              <text x="0" y="8" fill="#fde047" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                MINYAK CABAI
              </text>
            </g>
          </g>

          {/* ── TONGUE TISSUE & TRPV1 RECEPTOR DOCK (y=175) ── */}
          <g transform="translate(0, 175)">
            {/* Tongue Surface Papillae */}
            <path
              d="M -380 40
                 Q -300 0 -220 40
                 Q -140 0 -60 40
                 Q 20 0 100 40
                 Q 180 0 260 40
                 Q 340 0 380 40
                 L 380 80 L -380 80 Z"
              fill="#be123c"
              stroke="#fb7185"
              strokeWidth="3.5"
            />

            {/* TRPV1 Receptor Lock Pocket */}
            <g transform="translate(0, 12)">
              <rect x="-160" y="-26" width="320" height="52" rx="20" fill="#881337" stroke="#f43f5e" strokeWidth="3" />
              <text x="0" y="9" fill="#fecdd3" fontSize="22" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                SENSOR PANAS (TRPV1)
              </text>
            </g>
          </g>

          {/* Single Bold Action Pill at Bottom (y=310, rich floating ribbon) */}
          <g transform="translate(0, 310)">
            <rect
              x="-330"
              y="-38"
              width="660"
              height="76"
              rx="26"
              fill="rgba(69, 26, 3, 0.95)"
              stroke="#f59e0b"
              strokeWidth="3.5"
              filter="drop-shadow(0 12px 28px rgba(245, 158, 11, 0.4))"
            />
            <text
              x="0"
              y="12"
              fill="#fef08a"
              fontSize="30"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="0.5"
            >
              MENGUNCI SENSOR PANAS 43°C! 🔥
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
