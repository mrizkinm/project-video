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
 * Scene 5: Musical Frisson & Ledakan Dopamin
 * Upgrade Motion Polish: CameraRig push-in saat dopamin membanjiri otak + BrainMascot auto-blink.
 */
export const Scene5_MusicalFrissonDopamine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 190 },
  });

  // Rhythmic musical beat bounce
  const beatPulse = interpolate(Math.abs(Math.sin(frame * 0.25)), [0, 1], [1.0, 1.07]);

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.06} startFrame={45} endFrame={240}>
      <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES ── */}
      <ParticleBackground theme="rose" transparentBg={false} />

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
            border: '4px solid #f472b6',
            borderRadius: '999px',
            padding: '14px 52px',
            boxShadow: '0 12px 35px rgba(244, 114, 182, 0.5)',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '40px',
              fontWeight: 700,
              color: '#fdf2f8',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            MUSICAL FRISSON
          </span>
        </div>
      </div>

      {/* ── 3. HERO BRAIN MASCOT & DOPAMINE FIREWORKS CANVAS ── */}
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
          <radialGradient id="dopamineGlowS5" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>

          <filter id="neonPinkS5" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="stageBeamS5" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f472b6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ── COSMIC CONCERT SOUNDSTAGE ENVIRONMENTAL BACKGROUND ── */}
        {/* Diagonal Concert Spotlight Beams */}
        <polygon points="150,200 420,1040 660,1040" fill="url(#stageBeamS5)" opacity="0.65" />
        <polygon points="930,200 420,1040 660,1040" fill="url(#stageBeamS5)" opacity="0.65" />

        {/* Rising Background Neon Equalizer Towers */}
        {[80, 145, 210, 825, 890, 955].map((bx, idx) => {
          const bh = 160 + (idx % 3) * 85 + Math.sin(frame * 0.2 + idx * 1.1) * 35;
          return (
            <rect
              key={idx}
              x={bx}
              y={1045 - bh}
              width="44"
              height={bh}
              rx="12"
              fill={idx % 2 === 0 ? '#701a75' : '#4c1d95'}
              opacity="0.45"
            />
          );
        })}

        {/* Curved Concert Stage Floor (Y=1045) */}
        <path
          d="M 0 1045 Q 540 1020, 1080 1045 L 1080 1165 Q 540 1140, 0 1165 Z"
          fill="#0f1126"
        />
        <path
          d="M 0 1045 Q 540 1020, 1080 1045"
          stroke="#f472b6"
          strokeWidth="3.5"
          fill="none"
          opacity="0.6"
        />

        {/* Expanding Neon Soundwave Rings Around Brain */}
        {[0, 1, 2].map((ringIdx) => {
          const rProg = (frame * 0.025 + ringIdx * 0.33) % 1;
          const rSize = 160 + rProg * 280;
          const rOp = interpolate(rProg, [0, 1], [0.7, 0]);
          return (
            <circle
              key={ringIdx}
              cx="540"
              cy="690"
              r={rSize}
              fill="none"
              stroke={ringIdx % 2 === 0 ? '#f472b6' : '#c084fc'}
              strokeWidth="4.5"
              opacity={rOp}
            />
          );
        })}

        {/* Floating Dopamine Neurotransmitter Orbs Bursting Upward */}
        {[
          { x: 250, delay: 0, color: '#facc15' },
          { x: 380, delay: 12, color: '#f472b6' },
          { x: 540, delay: 6, color: '#38bdf8' },
          { x: 700, delay: 18, color: '#f472b6' },
          { x: 830, delay: 9, color: '#facc15' },
        ].map((orb, idx) => {
          const prog = ((frame + orb.delay * 3) % 55) / 55;
          const oy = interpolate(prog, [0, 1], [650, 310]);
          const op = interpolate(prog, [0, 0.2, 0.85, 1], [0, 1, 1, 0]);
          return (
            <g key={idx} transform={`translate(${orb.x}, ${oy})`} opacity={op}>
              <circle cx="0" cy="0" r="16" fill={orb.color} filter="url(#neonPinkS5)" />
              <circle cx="-4" cy="-4" r="5" fill="#ffffff" opacity="0.8" />
            </g>
          );
        })}

        {/* Central Hero Brain Mascot with Headphones (Center X=540, Y=690, Scale 1.45) */}
        <ellipse cx="540" cy="1025" rx="145" ry="20" fill="rgba(0,0,0,0.55)" filter="blur(8px)" />
        <g transform={`translate(540, 690) scale(${enterSpring * beatPulse * 1.42})`}>
          <circle cx="0" cy="0" r="220" fill="url(#dopamineGlowS5)" />
          <BrainMascot mood="happy" scale={1.0} />

          {/* Sleek Glowing Headphones */}
          <path
            d="M -155 -15 C -165 -215, 165 -215, 155 -15"
            stroke="#f472b6"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
            filter="url(#neonPinkS5)"
          />
          <rect x="-176" y="-50" width="34" height="84" rx="16" fill="#0f172a" stroke="#f472b6" strokeWidth="3.5" />
          <rect x="142" y="-50" width="34" height="84" rx="16" fill="#0f172a" stroke="#f472b6" strokeWidth="3.5" />
        </g>

        {/* Orbiting Musical Notes */}
        {[
          { x: 240, y: 540, char: '🎵', phase: 0 },
          { x: 840, y: 520, char: '🎶', phase: 2 },
          { x: 280, y: 860, char: '✨', phase: 4 },
          { x: 800, y: 860, char: '✨', phase: 1 },
        ].map((item, idx) => (
          <text
            key={idx}
            x={item.x}
            y={item.y + Math.sin(frame * 0.16 + item.phase) * 16}
            fontSize="48"
            textAnchor="middle"
          >
            {item.char}
          </text>
        ))}

        {/* Single Clean Floating Pill Badge at Bottom-Center (Y=1090) */}
        <g transform={`translate(540, 1090) scale(${enterSpring})`}>
          <rect
            x="-175"
            y="-28"
            width="350"
            height="56"
            rx="28"
            fill="#831843"
            stroke="#f472b6"
            strokeWidth="3.5"
            filter="url(#neonPinkS5)"
          />
          <text
            x="0"
            y="10"
            fontFamily="'Fredoka', sans-serif"
            fontSize="28"
            fontWeight="bold"
            fill="#fdf2f8"
            textAnchor="middle"
          >
            ✨ DOPAMIN +100%
          </text>
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
