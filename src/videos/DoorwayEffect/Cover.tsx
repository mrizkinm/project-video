import React from 'react';
import { AbsoluteFill } from 'remotion';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../shared/characters/MainCharacter';

/**
 * Cover / Thumbnail Episode 1: "The Doorway Effect — Masuk Ruangan Kok Tiba-Tiba Lupa?"
 * Komposisi variatif: Pintu portal dimensi bercahaya (Event Boundary) di mana memori di-reset saat melangkah.
 * Karakter / siluet bingung dengan awan memori terputus & tanda tanya glowing.
 * 
 * Standar: Anti-AI Slop (100% tipografi bersih, ikon vektor presisi, zero raw emojis).
 */
export const DoorwayEffectCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070d1a', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES (Deep Blue / Mystery) ── */}
      <ParticleBackground theme="darkblue" transparentBg={false} />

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
          <radialGradient id="ep1DoorAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
            <stop offset="55%" stopColor="#0284c7" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#070d1a" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="ep1DoorBeam" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#38bdf8" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.15" />
          </linearGradient>

          <linearGradient id="ep1StageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <filter id="ep1Glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Central Atmospheric Glow Behind Doorway */}
        <circle cx="540" cy="900" r="540" fill="url(#ep1DoorAura)" />

        {/* Grounded Stage Horizon Floor (Y=1350) */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#081224"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#ep1StageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* Floor Light Spill from Door (Isometric Floor Trap) */}
        <polygon
          points="410,1180 670,1180 790,1350 290,1350"
          fill="url(#ep1DoorBeam)"
          opacity="0.35"
        />

        {/* ── 3. GLOWING DOORWAY PORTAL FRAME (The "Event Boundary") ── */}
        <g transform="translate(540, 940)">
          {/* Outer Glowing Door Archway */}
          <rect
            x="-175"
            y="-290"
            width="350"
            height="560"
            rx="18"
            fill="#030814"
            stroke="#0284c7"
            strokeWidth="12"
          />
          {/* Inner Neon Portal Rim */}
          <rect
            x="-155"
            y="-270"
            width="310"
            height="540"
            rx="12"
            fill="url(#ep1DoorBeam)"
            stroke="#e0f2fe"
            strokeWidth="5"
            filter="url(#ep1Glow)"
          />

          {/* Doorway Threshold Beam Particles */}
          <line x1="-155" y1="270" x2="155" y2="270" stroke="#facc15" strokeWidth="8" filter="url(#ep1Glow)" />

          {/* Open Door Leaf in Perspective (Swinging Inward) */}
          <polygon
            points="155,-270 245,-240 245,260 155,270"
            fill="#0f2347"
            stroke="#38bdf8"
            strokeWidth="4"
          />
          <circle cx="230" cy="20" r="8" fill="#facc15" filter="url(#ep1Glow)" />
        </g>

        {/* ── 4. CONFUSED HERO MAIN CHARACTER STEPPING THROUGH DOOR (Center X=540, Y=1060) ── */}
        <g transform="translate(540, 1060)">
          {/* Floor Shadow */}
          <ellipse cx="0" cy="225" rx="135" ry="20" fill="rgba(0,0,0,0.6)" filter="blur(6px)" />

          {/* Official Main Character Component with Confused Mood */}
          <MainCharacter
            mood="confused"
            scale={1.15}
            sweatDrop={true}
          />

          {/* Floating Neon Giant Question Marks (Glitch Memory Tell - Flanking Right Side of Head) */}
          <g transform="translate(170, -210)" filter="url(#ep1Glow)">
            {/* Main Center Gold Question Mark */}
            <text
              x="0"
              y="0"
              fontFamily="'Fredoka', sans-serif"
              fontSize="92"
              fontWeight="900"
              fill="#facc15"
              textAnchor="middle"
            >
              ?
            </text>
            {/* Flanking Small Question Mark */}
            <text
              x="50"
              y="-35"
              fontFamily="'Fredoka', sans-serif"
              fontSize="52"
              fontWeight="900"
              fill="#38bdf8"
              textAnchor="middle"
            >
              ?
            </text>
          </g>

          {/* Thought Bubble Dissolving / Wiped Clean (Beside Left Side of Head) */}
          <g transform="translate(-190, -210)">
            <ellipse cx="0" cy="0" rx="90" ry="48" fill="#082f49" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 6" />
            <text
              x="0"
              y="9"
              fontFamily="'Fredoka', sans-serif"
              fontSize="22"
              fontWeight="bold"
              fill="#94a3b8"
              textAnchor="middle"
            >
              TADI MAU...
            </text>
          </g>
        </g>

        {/* ── 5. FLANKING LABELS: ROOM A (LEFT) VS ROOM B (RIGHT) ── */}
        {/* Left Side: Room A Concept (Ingat) - Positioned safely away from door frame (X=160, Y=1220) */}
        <g transform="translate(160, 1220)">
          <rect x="-120" y="-28" width="240" height="56" rx="20" fill="#082f49" stroke="#38bdf8" strokeWidth="3.5" />
          <text
            x="0"
            y="7"
            fontFamily="'Fredoka', sans-serif"
            fontSize="21"
            fontWeight="bold"
            fill="#e0f2fe"
            textAnchor="middle"
            letterSpacing="0.5px"
          >
            RUANG A: INGAT
          </text>
        </g>

        {/* Right Side: Room B Concept (Blank / Reset) - Positioned safely away from open door leaf (X=920, Y=1220) */}
        <g transform="translate(920, 1220)">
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
            RUANG B: BLANK!
          </text>
        </g>

        {/* ── BOTTOM CHANNEL TAG (Safe at Y=1500) ── */}
        <g transform="translate(540, 1500)">
          <rect x="-170" y="-26" width="340" height="52" rx="26" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text
            x="0"
            y="9"
            fontFamily="'Fredoka', sans-serif"
            fontSize="26"
            fontWeight="bold"
            fill="#e0f2fe"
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
          MASUK RUANGAN...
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
          KOK TIBA-TIBA LUPA?!
        </div>

        {/* Editorial Sub-Pill */}
        <div
          style={{
            marginTop: '10px',
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '3.5px solid #38bdf8',
            borderRadius: '999px',
            padding: '12px 42px',
            boxShadow: '0 10px 30px rgba(56, 189, 248, 0.35)',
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
              color: '#bae6fd',
              letterSpacing: '0.5px',
            }}
          >
            EFEK PINTU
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
              color: '#fde047',
              letterSpacing: '0.5px',
            }}
          >
            RESET MEMORI
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
