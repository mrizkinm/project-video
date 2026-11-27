import React from 'react';
import { AbsoluteFill } from 'remotion';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../shared/characters/MainCharacter';

/**
 * Cover / Thumbnail Episode 3: "Hypnic Jerk — Pas Mau Tidur Kok Berasa Jatuh dari Jurang?"
 * Komposisi dramatis: Siluet kasur terbelah ke jurang kosmik kehampaan, karakter melayang jatuh bebas
 * dengan sentakan refleks listrik saraf di kaki (Hypnic Twitch) dan sinyal panik otak.
 * 
 * Standar: Anti-AI Slop (100% tipografi bersih, ikon vektor presisi, zero raw emojis).
 */
export const HypnicJerkCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#050714', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES (Cosmic / Space Fall Theme) ── */}
      <ParticleBackground theme="purple" transparentBg={false} />

      {/* ── 2. MAIN VISUAL CANVAS ── */}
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
          <radialGradient id="ep3AbyssAura" cx="50%" cy="58%" r="48%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#4338ca" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#050714" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="ep3ChasmGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          <linearGradient id="ep3StageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>

          <filter id="ep3Glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Central Atmospheric Void Aura */}
        <circle cx="540" cy="940" r="540" fill="url(#ep3AbyssAura)" />

        {/* Speed / Falling Lines Radiating from Abyss Center */}
        {[-350, -220, -110, 110, 220, 350].map((dx, idx) => (
          <line
            key={idx}
            x1={540 + dx * 0.2}
            y1="750"
            x2={540 + dx}
            y2="1350"
            stroke="#818cf8"
            strokeWidth="3.5"
            strokeDasharray="16 20"
            opacity={0.35}
          />
        ))}

        {/* Grounded Stage Horizon Floor (Y=1350) */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#0a0c1e"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#ep3StageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* ── 3. FLOATING BED SHATTERED / SPLIT IN HALF (The Sleep Boundary) ── */}
        <g transform="translate(540, 800)">
          {/* Left Bed Half (Drifting Up-Left) */}
          <g transform="translate(-140, -40) rotate(-14)">
            <rect x="-130" y="-35" width="260" height="70" rx="16" fill="#1e1b4b" stroke="#818cf8" strokeWidth="4" />
            <rect x="-120" y="-28" width="80" height="56" rx="12" fill="#ffffff" opacity="0.9" />
            <rect x="-30" y="-28" width="160" height="56" rx="10" fill="#3730a3" />
          </g>
          {/* Right Bed Half (Drifting Down-Right) */}
          <g transform="translate(140, 40) rotate(16)">
            <rect x="-130" y="-35" width="260" height="70" rx="16" fill="#1e1b4b" stroke="#818cf8" strokeWidth="4" />
            <rect x="-120" y="-28" width="230" height="56" rx="10" fill="#3730a3" />
          </g>
          {/* Energy Rift / Crack Line Between Bed Halves */}
          <path
            d="M -15 -110 L 12 -40 L -18 35 L 20 120"
            stroke="#facc15"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            filter="url(#ep3Glow)"
          />
        </g>

        {/* ── 4. FREE-FALLING MAIN CHARACTER IN SHOCKED HYPNIC JERK SPASM (Center X=540, Y=1060) ── */}
        <g transform="translate(540, 1060) rotate(-8)">
          {/* Shadow in the Abyss */}
          <ellipse cx="0" cy="225" rx="135" ry="22" fill="rgba(0,0,0,0.6)" filter="blur(8px)" />

          {/* Official Main Character Component in Shocked Mood */}
          <MainCharacter
            mood="shocked"
            scale={1.15}
            sweatDrop={true}
          />

          {/* Sharp High-Voltage Muscle Jerk Lightning Surrounding Right Leg */}
          <g transform="translate(55, 105)" filter="url(#ep3Glow)">
            <path
              d="M -45 -35 L 0 -15 L -20 15 L 25 10 L 5 45 L 45 40"
              stroke="#facc15"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <polygon
              points="0,-28 8,-8 28,-6 12,6 18,25 0,14 -18,25 -12,6 -28,-6 -8,-8"
              fill="#ef4444"
              stroke="#fde047"
              strokeWidth="3.5"
            />
            <polygon points="-2,-10 5,-10 0,-1 5,-1 -4,11 -1,1 -4,1" fill="#ffffff" />
          </g>

          {/* Shock Rays Radiating from Head */}
          {[-45, -15, 15, 45].map((ang, idx) => (
            <line
              key={idx}
              x1={Math.sin((ang * Math.PI) / 180) * 75}
              y1={-175 - Math.cos((ang * Math.PI) / 180) * 75}
              x2={Math.sin((ang * Math.PI) / 180) * 105}
              y2={-175 - Math.cos((ang * Math.PI) / 180) * 105}
              stroke="#facc15"
              strokeWidth="5"
              strokeLinecap="round"
              filter="url(#ep3Glow)"
            />
          ))}
        </g>

        {/* ── 5. FLANKING LABELS: PARADOX OF HYPNIC JERK (Safe at X=165 & X=915, Y=1220, No Collision) ── */}
        {/* Left Side: Brain Misfire */}
        <g transform="translate(165, 1220)">
          <rect x="-120" y="-28" width="240" height="56" rx="20" fill="#1e1b4b" stroke="#818cf8" strokeWidth="3.5" />
          <text
            x="0"
            y="7"
            fontFamily="'Fredoka', sans-serif"
            fontSize="21"
            fontWeight="bold"
            fill="#e0e7ff"
            textAnchor="middle"
            letterSpacing="0.5px"
          >
            OTAK SALAH SANGKA
          </text>
        </g>

        {/* Right Side: Leg Reflex Twitch */}
        <g transform="translate(915, 1220)">
          <rect x="-120" y="-28" width="240" height="56" rx="20" fill="#450a0a" stroke="#ef4444" strokeWidth="3.5" />
          <text
            x="0"
            y="7"
            fontFamily="'Fredoka', sans-serif"
            fontSize="21"
            fontWeight="bold"
            fill="#fecaca"
            textAnchor="middle"
            letterSpacing="0.5px"
          >
            REFLEKS KAKI KAGET!
          </text>
        </g>

        {/* ── BOTTOM CHANNEL TAG (Safe at Y=1500) ── */}
        <g transform="translate(540, 1500)">
          <rect x="-170" y="-26" width="340" height="52" rx="26" fill="#0f172a" stroke="#818cf8" strokeWidth="3" />
          <text
            x="0"
            y="9"
            fontFamily="'Fredoka', sans-serif"
            fontSize="26"
            fontWeight="bold"
            fill="#e0e7ff"
            textAnchor="middle"
          >
            @tibatibapaham
          </text>
        </g>
      </svg>

      {/* ── 6. GIANT CLICKABLE HOOK TYPOGRAPHY (Top Padding Safe: Y=310 to Y=570) ── */}
      <div
        style={{
          position: 'absolute',
          top: '310px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '960px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          zIndex: 50,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '76px',
            fontWeight: 900,
            lineHeight: 1.02,
            color: '#ffffff',
            textShadow: '0 8px 0 #0f172a, 0 14px 30px rgba(0,0,0,0.8)',
            letterSpacing: '1px',
          }}
        >
          PAS MAU TIDUR...
        </div>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '98px',
            fontWeight: 900,
            lineHeight: 0.96,
            color: '#facc15',
            textShadow: '0 10px 0 #78350f, 0 18px 40px rgba(250, 204, 21, 0.55)',
            letterSpacing: '2px',
          }}
        >
          KOK BERASA JATUH?!
        </div>

        {/* Editorial Sub-Pill */}
        <div
          style={{
            marginTop: '10px',
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '3.5px solid #818cf8',
            borderRadius: '999px',
            padding: '12px 42px',
            boxShadow: '0 10px 30px rgba(129, 140, 248, 0.35)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '18px',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '30px',
              fontWeight: 700,
              color: '#fecaca',
              letterSpacing: '0.5px',
            }}
          >
            OTOT KAGET
          </span>
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '24px',
              fontWeight: 800,
              color: '#ffffff',
              backgroundColor: 'rgba(239, 68, 68, 0.85)',
              padding: '4px 14px',
              borderRadius: '999px',
              border: '1.5px solid #ffffff',
            }}
          >
            VS
          </span>
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '30px',
              fontWeight: 700,
              color: '#c7d2fe',
              letterSpacing: '0.5px',
            }}
          >
            SINYAL OTAK SALAH
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
