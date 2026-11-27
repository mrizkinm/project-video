import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 8: Outro CTA & Polling Komunitas
 * Upgrade Motion Polish: CameraRig smooth zoom-out & overshoot spring pada tombol polling.
 */
export const Scene8_OutroPoll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 190 },
  });

  const pollSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 9, stiffness: 180 },
  });

  const floatBob = interpolate(
    Math.sin((frame / fps) * Math.PI * 2),
    [-1, 1],
    [-8, 8]
  );

  return (
    <CameraRig zoomFrom={1.04} zoomTo={1.0} startFrame={0} endFrame={221}>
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
            border: '4px solid #facc15',
            borderRadius: '999px',
            padding: '14px 52px',
            boxShadow: '0 12px 35px rgba(250, 204, 21, 0.45)',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '40px',
              fontWeight: 700,
              color: '#fef08a',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            TIM MANA KAMU? 🎧
          </span>
        </div>
      </div>

      {/* ── 3. CHARACTER & BRAIN MASCOT DUO (Upper-Center Zone: Y=350 to Y=900) ── */}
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
          <linearGradient id="outroSpotlightS8" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="stageRimS8" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>

        {/* ── COMMUNITY STAGE & CELEBRATION LOUNGE BACKGROUND ── */}
        {/* Dual Warm Stage Spotlight Rays */}
        <polygon points="180,180 260,925 460,925" fill="url(#outroSpotlightS8)" opacity="0.65" />
        <polygon points="900,180 620,925 880,925" fill="url(#outroSpotlightS8)" opacity="0.65" />

        {/* Subtle Studio Equalizer Pillars Behind Stage */}
        {[90, 155, 880, 945].map((bx, idx) => {
          const bh = 140 + (idx % 2) * 80 + Math.sin(frame * 0.15 + idx) * 20;
          return (
            <rect
              key={idx}
              x={bx}
              y={925 - bh}
              width="42"
              height={bh}
              rx="12"
              fill="#78350f"
              opacity="0.35"
            />
          );
        })}

        {/* Grounded Celebratory Stage Horizon Floor (Y=925, cleanly separating duo & poll deck) */}
        <path
          d="M 0 925 Q 540 905, 1080 925 L 1080 1215 Q 540 1195, 0 1215 Z"
          fill="#091326"
          opacity="0.85"
        />
        <path
          d="M 0 925 Q 540 905, 1080 925"
          stroke="url(#stageRimS8)"
          strokeWidth="3.5"
          fill="none"
          opacity="0.7"
        />

        <ellipse cx="350" cy="910" rx="125" ry="16" fill="rgba(0,0,0,0.5)" filter="blur(6px)" />
        <ellipse cx="755" cy="750" rx="95" ry="14" fill="rgba(0,0,0,0.35)" filter="blur(6px)" />

        {/* Main Character */}
        <g
          transform={`translate(350, ${645 + floatBob}) scale(${enterSpring})`}
          filter="drop-shadow(0 15px 30px rgba(0,0,0,0.6))"
        >
          <MainCharacter mood="happy" scale={1.22} />
        </g>

        {/* Brain Mascot */}
        <g
          transform={`translate(755, ${585 - floatBob}) scale(${enterSpring})`}
          filter="drop-shadow(0 15px 30px rgba(0,0,0,0.6))"
        >
          <BrainMascot mood="waving" scale={1.18} />
        </g>

        {/* Floating Sparks */}
        {[
          { x: 170, y: 440, char: '✨', size: 38 },
          { x: 545, y: 385, char: '🎵', size: 44 },
          { x: 920, y: 455, char: '🔥', size: 38 },
        ].map((item, idx) => (
          <text
            key={idx}
            x={item.x}
            y={item.y + Math.sin(frame * 0.15 + idx) * 10}
            fontSize={item.size}
            textAnchor="middle"
          >
            {item.char}
          </text>
        ))}
      </svg>

      {/* ── 4. MINIMAL FLOATING POLL CAPSULES (Safe at Y=965 - 1175) ── */}
      <div
        style={{
          position: 'absolute',
          left: '540px',
          top: '1075px',
          transform: `translate(-50%, -50%) scale(${pollSpring})`,
          width: '920px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          zIndex: 30,
        }}
      >
        {/* 2 Sleek Capsule Options Side-by-Side */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '22px',
          }}
        >
          {/* Option A */}
          <div
            style={{
              backgroundColor: '#064e3b',
              border: '4px solid #10b981',
              borderRadius: '28px',
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              boxShadow: '0 10px 28px rgba(16, 185, 129, 0.35)',
            }}
          >
            <span style={{ fontSize: '36px' }}>🔥</span>
            <span
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: '28px',
                fontWeight: 700,
                color: '#ecfdf5',
              }}
            >
              TIM MERINDING
            </span>
          </div>

          {/* Option B */}
          <div
            style={{
              backgroundColor: '#0c4a6e',
              border: '4px solid #38bdf8',
              borderRadius: '28px',
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              boxShadow: '0 10px 28px rgba(56, 189, 248, 0.35)',
            }}
          >
            <span style={{ fontSize: '36px' }}>😐</span>
            <span
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: '28px',
                fontWeight: 700,
                color: '#e0f2fe',
              }}
            >
              TIM KEBAL
            </span>
          </div>
        </div>

        {/* Clean CTA Pill */}
        <div
          style={{
            backgroundColor: '#78350f',
            border: '3px solid #facc15',
            borderRadius: '999px',
            padding: '12px 32px',
            textAlign: 'center',
            alignSelf: 'center',
            boxShadow: '0 6px 18px rgba(0,0,0,0.4)',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '24px',
              fontWeight: 700,
              color: '#fef08a',
            }}
          >
            Tulis Lagu Pemicumu di Komentar! 👇 @tibatibapaham ✨
          </span>
        </div>
      </div>
    </AbsoluteFill>
    </CameraRig>
  );
};
