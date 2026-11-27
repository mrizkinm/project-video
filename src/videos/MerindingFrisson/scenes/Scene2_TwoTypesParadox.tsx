import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 2: Paradoks Dua Jenis Merinding
 * Upgrade Motion Polish: CameraRig pan + micro-shake & squash-and-stretch stamp.
 */
export const Scene2_TwoTypesParadox: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 190 },
  });
  const headerScaleX = interpolate(enterSpring, [0, 0.65, 1], [1.14, 0.96, 1]);
  const headerScaleY = interpolate(enterSpring, [0, 0.65, 1], [0.86, 1.05, 1]);

  const orbFloat = Math.sin(frame * 0.1) * 10;
  const dashOffset = -(frame * 2.5) % 40;
  const skinBump = interpolate(Math.sin(frame * 0.16), [-1, 1], [0, 14]);

  return (
    <CameraRig zoomFrom={1.03} zoomTo={1.0} panXFrom={-28} panXTo={28} startFrame={0} endFrame={178}>
      <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES ── */}
      <ParticleBackground theme="purple" transparentBg={false} />

      {/* ── 2. TOP HEADER STAMP (Clean, Safe at Y=175) ── */}
      <div
        style={{
          position: 'absolute',
          top: '175px',
          left: '50%',
          transform: `translateX(-50%) scale(${headerScaleX}, ${headerScaleY})`,
          zIndex: 50,
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            backgroundColor: '#0f172a',
            border: '4px solid #a855f7',
            borderRadius: '999px',
            padding: '14px 52px',
            boxShadow: '0 12px 35px rgba(168, 85, 247, 0.45)',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '40px',
              fontWeight: 700,
              color: '#f3e8ff',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            2 JENIS MERINDING
          </span>
        </div>
      </div>

      {/* ── 3. ORGANIC PORTALS & BRAIN MASCOT CANVAS ── */}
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
          <radialGradient id="cyanPortalGradS2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#0284c7" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="magentaPortalGradS2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d946ef" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#9333ea" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>

          <filter id="glowS2" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="floorRimGradS2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#e879f9" />
          </linearGradient>
        </defs>

        {/* ── ENVIRONMENTAL BACKGROUND: NEURAL CROSSROADS & STAGE FLOOR ── */}
        {/* Distant Split Horizon Silhouettes */}
        <path
          d="M 0 1110 L 0 910 L 140 820 L 290 920 L 440 850 L 540 940 L 540 1110 Z"
          fill="#0c1936"
          opacity="0.65"
        />
        {[610, 680, 750, 820, 890, 960].map((bx, i) => {
          const bh = 120 + (i % 3) * 55 + Math.sin(frame * 0.14 + i) * 18;
          return (
            <rect
              key={i}
              x={bx}
              y={1110 - bh}
              width="42"
              height={bh}
              rx="10"
              fill="#3b0764"
              opacity="0.45"
            />
          );
        })}

        {/* Subtle Concentric Brainwave Radar Rings */}
        {[240, 350, 460].map((rVal, idx) => (
          <circle
            key={idx}
            cx="540"
            cy="880"
            r={rVal}
            fill="none"
            stroke="#a855f7"
            strokeWidth="2"
            strokeDasharray="8 14"
            opacity={0.18 - idx * 0.04}
          />
        ))}

        {/* Grounded Curved Stage Floor (Y=1110) */}
        <path
          d="M 0 1110 Q 540 1090, 1080 1110 L 1080 1200 Q 540 1180, 0 1200 Z"
          fill="#0a1226"
        />
        <path
          d="M 0 1110 Q 540 1090, 1080 1110"
          stroke="url(#floorRimGradS2)"
          strokeWidth="3.5"
          fill="none"
          opacity="0.75"
        />

        {/* Animated Neural Energy Arcs from Orbs to Brain Mascot */}
        <path
          d="M 270 550 Q 320 710, 460 790"
          stroke="#38bdf8"
          strokeWidth="5"
          strokeDasharray="12 10"
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M 810 550 Q 760 710, 620 790"
          stroke="#e879f9"
          strokeWidth="5"
          strokeDasharray="12 10"
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />

        {/* ── LEFT GLOWING ORB: MERINDING FISIK (KULIT) ── */}
        <g transform={`translate(270, ${445 + orbFloat}) scale(${enterSpring})`}>
          <circle cx="0" cy="0" r="175" fill="url(#cyanPortalGradS2)" />
          <circle cx="0" cy="0" r="125" fill="#09192f" stroke="#38bdf8" strokeWidth="4.5" filter="url(#glowS2)" />

          {/* Mini Animated Skin Bump & Hair inside Portal */}
          <path
            d={`M -85 35 L -30 35 Q 0 ${35 - skinBump} 30 35 L 85 35 L 85 55 L -85 55 Z`}
            fill="#fda4af"
            stroke="#fb7185"
            strokeWidth="2.5"
          />
          <line
            x1="0"
            y1={35 - skinBump * 0.5}
            x2={12 - skinBump * 0.8}
            y2={-35 - skinBump * 0.5}
            stroke="#fde047"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Frost Snowflake Accent */}
          <text x="-52" y="-32" fontSize="34">❄️</text>

          {/* Minimal Pill Tag */}
          <g transform="translate(0, 150)">
            <rect x="-125" y="-22" width="250" height="44" rx="22" fill="#0369a1" stroke="#7dd3fc" strokeWidth="2.5" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="22"
              fontWeight="bold"
              fill="#ffffff"
              textAnchor="middle"
            >
              FISIK (KULIT)
            </text>
          </g>
        </g>

        {/* ── RIGHT GLOWING ORB: MERINDING EMOSI (OTAK) ── */}
        <g transform={`translate(810, ${445 - orbFloat}) scale(${enterSpring})`}>
          <circle cx="0" cy="0" r="175" fill="url(#magentaPortalGradS2)" />
          <circle cx="0" cy="0" r="125" fill="#1b0d2c" stroke="#e879f9" strokeWidth="4.5" filter="url(#glowS2)" />

          {/* Animated Waveform Inside Portal */}
          {[-60, -30, 0, 30, 60].map((xPos, idx) => {
            const barH = 18 + Math.abs(Math.sin(frame * 0.25 + idx * 0.9)) * 38;
            return (
              <rect
                key={idx}
                x={xPos - 8}
                y={-barH / 2 + 10}
                width="16"
                height={barH}
                rx="8"
                fill={idx === 2 ? '#facc15' : '#e879f9'}
              />
            );
          })}
          <text x="48" y="-38" fontSize="32">🎵</text>

          {/* Minimal Pill Tag */}
          <g transform="translate(0, 150)">
            <rect x="-125" y="-22" width="250" height="44" rx="22" fill="#7e22ce" stroke="#f0abfc" strokeWidth="2.5" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="22"
              fontWeight="bold"
              fill="#ffffff"
              textAnchor="middle"
            >
              EMOSI (OTAK)
            </text>
          </g>
        </g>

        {/* ── CENTER-LOWER HERO: BRAIN MASCOT SCIENTIST ── */}
        <ellipse cx="540" cy="1095" rx="135" ry="18" fill="rgba(0,0,0,0.55)" filter="blur(7px)" />
        <g
          transform={`translate(540, 895) scale(${enterSpring * 1.32})`}
          filter="drop-shadow(0 18px 40px rgba(0,0,0,0.65))"
        >
          <BrainMascot mood="thinking" scale={1.0} />
        </g>

        {/* Subtle "?" Spark Above Brain Mascot */}
        <g transform={`translate(540, ${695 + Math.sin(frame * 0.15) * 8}) scale(${enterSpring})`}>
          <circle cx="0" cy="0" r="28" fill="#0f172a" stroke="#facc15" strokeWidth="3.5" />
          <text
            x="0"
            y="10"
            fontFamily="'Fredoka', sans-serif"
            fontSize="30"
            fontWeight="bold"
            fill="#facc15"
            textAnchor="middle"
          >
            ?
          </text>
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
