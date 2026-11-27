import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene5_WaterVsOilDisaster: React.FC = () => {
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

  return (
    <AbsoluteFill>
      <ParticleBackground theme="darkblue" />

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
          <linearGradient id="splitBoxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="oilSplashGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* 1. Header Stamp at Top */}
        <g transform={`translate(540, 230) rotate(-1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-300"
            y="-38"
            width="600"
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
            AIR & MINYAK TIDAK BISA BERSATU!
          </text>
        </g>

        {/* 2. Organic Kurzgesagt Comparison Stage (Centered at y=845, Closer to Captions) */}
        <g transform={`translate(540, 845) scale(${Math.max(0, cardPop)})`}>
          {/* Subtle Dual Ambient Glow */}
          <circle cx="-230" cy="-85" r="240" fill="rgba(14, 165, 233, 0.12)" />
          <circle cx="230" cy="-85" r="240" fill="rgba(245, 158, 11, 0.12)" />

          {/* Subtitle Badge */}
          <g transform="translate(0, -325)">
            <rect x="-280" y="-24" width="560" height="48" rx="24" fill="#082f49" stroke="#38bdf8" strokeWidth="2.5" />
            <text
              x="0"
              y="8"
              fill="#7dd3fc"
              fontSize="22"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="0.5"
            >
              ⚗️ HUKUM POLARITAS KIMIA
            </text>
          </g>

          {/* ── DUAL POLARITY COMPARISON (Generous 37px spacing from center ≠ badge) ── */}

          {/* Left Column: Air Putih (Molekul Polar) - centered at x=-230 */}
          <g transform="translate(-230, -85)">
            {/* Box dimensions: width 310, height 360, extends from x=-155 to +155 (right edge at -75) */}
            <rect
              x="-155"
              y="-195"
              width="310"
              height="360"
              rx="28"
              fill="#082f49"
              stroke="#0ea5e9"
              strokeWidth="3.5"
              filter="drop-shadow(0px 14px 30px rgba(0,0,0,0.65))"
            />
            <text
              x="0"
              y="-145"
              fill="#38bdf8"
              fontSize="26"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
            >
              AIR (POLAR)
            </text>

            {/* Water Drop Character (Safely contained inside box: y ends at +100, box ends at +165) */}
            <g transform="translate(0, -5) scale(1.05)">
              <path
                d="M 0 -55 C 36 -20 54 18 54 48 C 54 78 30 100 0 100 C -30 100 -54 78 -54 48 C -54 18 -36 -20 0 -55 Z"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="4"
              />
              <circle cx="-16" cy="42" r="6" fill="#0f172a" />
              <circle cx="16" cy="42" r="6" fill="#0f172a" />
              <path d="M -12 66 Q 0 80 12 66" stroke="#0f172a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            </g>
          </g>

          {/* Center VS Barrier Symbol: radius 38, extends from x=-38 to +38, leaving 37px clean gap to each box! */}
          <g transform="translate(0, -85)">
            <circle
              cx="0"
              cy="0"
              r="38"
              fill="#450a0a"
              stroke="#ef4444"
              strokeWidth="3.5"
              filter="drop-shadow(0px 8px 18px rgba(239, 68, 68, 0.5))"
            />
            <text
              x="0"
              y="12"
              fill="#fecaca"
              fontSize="32"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
            >
              ≠
            </text>
          </g>

          {/* Right Column: Capsaicin (Molekul Non-Polar) - centered at x=230 */}
          <g transform="translate(230, -85)">
            {/* Box dimensions: width 310, height 360, extends from x=-155 to +155 (left edge at +75) */}
            <rect
              x="-155"
              y="-195"
              width="310"
              height="360"
              rx="28"
              fill="#451a03"
              stroke="#f59e0b"
              strokeWidth="3.5"
              filter="drop-shadow(0px 14px 30px rgba(0,0,0,0.65))"
            />
            <text
              x="0"
              y="-145"
              fill="#facc15"
              fontSize="26"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
            >
              MINYAK (NON-POLAR)
            </text>

            {/* Oil Drop Character (Safely contained inside box: y ends at +100, box ends at +165) */}
            <g transform="translate(0, -5) scale(1.05)">
              <path
                d="M 0 -55 C 36 -20 54 18 54 48 C 54 78 30 100 0 100 C -30 100 -54 78 -54 48 C -54 18 -36 -20 0 -55 Z"
                fill="url(#oilSplashGrad)"
                stroke="#fef08a"
                strokeWidth="4"
              />
              <circle cx="-16" cy="42" r="6" fill="#450a0a" />
              <circle cx="16" cy="42" r="6" fill="#450a0a" />
              <path d="M -12 70 Q 0 56 12 70" stroke="#450a0a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            </g>
          </g>

          {/* ── SINGLE BOLD BOTTOM ACTION BANNER (At y=260, height 104px, clean spacing) ── */}
          <g transform="translate(0, 260)">
            <rect
              x="-360"
              y="-52"
              width="720"
              height="104"
              rx="28"
              fill="rgba(127, 29, 29, 0.95)"
              stroke="#ef4444"
              strokeWidth="4"
              filter="drop-shadow(0px 10px 25px rgba(239, 68, 68, 0.4))"
            />
            <text
              x="0"
              y="-10"
              fill="#fef08a"
              fontSize="32"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="0.5"
            >
              AIR TIDAK BISA MELARUTKAN MINYAK!
            </text>
            <text
              x="0"
              y="30"
              fill="#ffffff"
              fontSize="24"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
            >
              Minyak cabai malah buyar ke seluruh mulut!
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
