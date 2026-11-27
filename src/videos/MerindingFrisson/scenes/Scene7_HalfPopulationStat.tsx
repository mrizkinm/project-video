import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 7: Fakta Sains — Hanya 50% Populasi Dunia Sensitif Musical Frisson
 * Upgrade Motion Polish: CameraRig push-in & squash-and-stretch stamp.
 */
export const Scene7_HalfPopulationStat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 190 },
  });

  // Animated sweep for 50% donut arc
  const ringSweep = interpolate(frame, [0, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const radius = 165;
  const circumference = Math.PI * 2 * radius;
  const halfCircumference = circumference * 0.5;
  const activeLength = halfCircumference * ringSweep;

  const nervePulse = interpolate(Math.sin(frame * 0.2), [-1, 1], [0.7, 1]);

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={201}>
      <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES ── */}
      <ParticleBackground theme="amber" transparentBg={false} />

      {/* ── 2. TOP HEADER STAMP (Clean, Safe at Y=175) ── */}
      <div
        style={{
          position: 'absolute',
          top: '175px',
          left: '50%',
          transform: `translateX(-50%) scale(${enterSpring})`,
          zIndex: 50,
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            backgroundColor: '#0f172a',
            border: '4px solid #f59e0b',
            borderRadius: '999px',
            padding: '14px 52px',
            boxShadow: '0 12px 35px rgba(245, 158, 11, 0.45)',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '40px',
              fontWeight: 700,
              color: '#fef3c7',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            FAKTA SAINS
          </span>
        </div>
      </div>

      {/* ── 3. ORGANIC DONUT & NEURAL CONNECTION COMPARISON ── */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <radialGradient id="goldAuraS7" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#d97706" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>

          <filter id="glowAmberS7" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── DATA OBSERVATORY & NEURAL ATLAS ENVIRONMENTAL BACKGROUND ── */}
        {/* Celestial Orbital Rings Surrounding Upper Chart */}
        {[290, 380].map((rVal, idx) => (
          <circle
            key={idx}
            cx="540"
            cy="525"
            r={rVal}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="10 18"
            opacity={0.18 - idx * 0.05}
          />
        ))}

        {/* Connecting Constellation Lines from Donut Chart Down to Comparison Nodes */}
        <path
          d="M 420 680 Q 340 740, 285 795"
          stroke="#fbbf24"
          strokeWidth="3"
          strokeDasharray="8 10"
          fill="none"
          opacity="0.35"
        />
        <path
          d="M 660 680 Q 740 740, 795 795"
          stroke="#38bdf8"
          strokeWidth="3"
          strokeDasharray="8 10"
          fill="none"
          opacity="0.35"
        />

        {/* Subtle Data Skyline Bars Along Horizon (Y=1100) */}
        {[70, 140, 210, 460, 520, 580, 840, 910, 980].map((bx, idx) => {
          const bh = 80 + (idx % 4) * 35;
          return (
            <rect
              key={idx}
              x={bx}
              y={1100 - bh}
              width="34"
              height={bh}
              rx="8"
              fill={bx < 540 ? '#78350f' : '#0c4a6e'}
              opacity="0.32"
            />
          );
        })}

        <path
          d="M 0 1100 Q 540 1080, 1080 1100 L 1080 1190 Q 540 1170, 0 1190 Z"
          fill="#0a1222"
        />
        <path
          d="M 0 1100 Q 540 1080, 1080 1100"
          stroke="#f59e0b"
          strokeWidth="3"
          fill="none"
          opacity="0.45"
        />

        {/* ── UPPER HERO: ANIMATED 50% DONUT RING (Center X=540, Y=525) ── */}
        <g transform={`translate(540, 525) scale(${enterSpring})`}>
          <circle cx="0" cy="0" r="245" fill="url(#goldAuraS7)" />

          {/* Background Ring (Cool Blue for the other 50%) */}
          <circle
            cx="0"
            cy="0"
            r={radius}
            fill="none"
            stroke="#0284c7"
            strokeWidth="44"
            opacity="0.35"
          />

          {/* Active Animated 50% Golden Arc (Right Half) */}
          <circle
            cx="0"
            cy="0"
            r={radius}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="48"
            strokeLinecap="round"
            strokeDasharray={`${activeLength} ${circumference}`}
            transform="rotate(-90)"
            filter="url(#glowAmberS7)"
          />

          {/* Center Core Text */}
          <circle cx="0" cy="0" r="122" fill="#091424" stroke="rgba(251, 191, 36, 0.3)" strokeWidth="3" />
          <text
            x="0"
            y="14"
            fontFamily="'Fredoka', sans-serif"
            fontSize="72"
            fontWeight="bold"
            fill="#fcd34d"
            textAnchor="middle"
          >
            50%
          </text>
          <text
            x="0"
            y="52"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontSize="20"
            fontWeight="bold"
            fill="#fef3c7"
            textAnchor="middle"
            letterSpacing="1.5px"
          >
            POPULASI DUNIA
          </text>
        </g>

        {/* ── LOWER COMPARISON: THICK NEURAL TRACTS VS THIN TRACTS ── */}
        {/* Left: 50% Peka Musik (Thick Glowing Fibers) */}
        <g transform={`translate(285, 910) scale(${enterSpring})`}>
          <circle cx="0" cy="0" r="115" fill="rgba(245, 158, 11, 0.14)" stroke="#fbbf24" strokeWidth="3.5" filter="url(#glowAmberS7)" />
          {/* Two Brain Nodes Connected by Thick Glowing Golden Nerves */}
          <circle cx="-48" cy="-10" r="22" fill="#f59e0b" />
          <circle cx="48" cy="-10" r="22" fill="#ec4899" />
          {[-18, -8, 2].map((offY, i) => (
            <path
              key={i}
              d={`M -28 ${-10 + offY} Q 0 ${-35 + offY}, 28 ${-10 + offY}`}
              stroke="#fde047"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity={nervePulse}
            />
          ))}
          <text x="0" y="55" fontSize="34" textAnchor="middle">🎧</text>

          {/* Clean Pill Label */}
          <g transform="translate(0, 145)">
            <rect x="-125" y="-22" width="250" height="44" rx="22" fill="#78350f" stroke="#fbbf24" strokeWidth="3" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="22"
              fontWeight="bold"
              fill="#fef08a"
              textAnchor="middle"
            >
              PEKA (SARAF TEBAL)
            </text>
          </g>
        </g>

        {/* Right: 50% Kebal (Thin Dashed Fibers) */}
        <g transform={`translate(795, 910) scale(${enterSpring})`}>
          <circle cx="0" cy="0" r="115" fill="rgba(14, 165, 233, 0.12)" stroke="#38bdf8" strokeWidth="3" />
          {/* Two Nodes Connected by Single Thin Dashed Line */}
          <circle cx="-48" cy="-10" r="18" fill="#0284c7" />
          <circle cx="48" cy="-10" r="18" fill="#64748b" />
          <line
            x1="-28"
            y1="-10"
            x2="28"
            y2="-10"
            stroke="#7dd3fc"
            strokeWidth="3"
            strokeDasharray="6 6"
          />
          <text x="0" y="55" fontSize="34" textAnchor="middle">😐</text>

          {/* Clean Pill Label */}
          <g transform="translate(0, 145)">
            <rect x="-125" y="-22" width="250" height="44" rx="22" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="3" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="22"
              fontWeight="bold"
              fill="#e0f2fe"
              textAnchor="middle"
            >
              KEBAL (SANTAI)
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
