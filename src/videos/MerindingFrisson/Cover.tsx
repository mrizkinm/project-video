import React from 'react';
import { AbsoluteFill } from 'remotion';
import { MainCharacter } from '../../shared/characters/MainCharacter';
import { BrainMascot } from '../../shared/characters/BrainMascot';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';

/**
 * Cover / Thumbnail Episode 9: "Kenapa Kita Merinding?"
 * Format: 9:16 Vertical (1080 x 1920), dioptimalkan agar judul & ekspresi hero tetap aman
 * baik di tampilan penuh maupun saat ter-crop 1:1 / 3:4 di grid profil TikTok & IG Reels.
 */
export const MerindingFrissonCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES ── */}
      <ParticleBackground theme="purple" transparentBg={false} />

      {/* ── 2. HIGH-CONTRAST SPLIT-WORLD & HERO GRAPHICS ── */}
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
          <radialGradient id="coverColdGlow" cx="22%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.6" />
            <stop offset="65%" stopColor="#0284c7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="coverMusicGlow" cx="78%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#e879f9" stopOpacity="0.6" />
            <stop offset="65%" stopColor="#9333ea" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="coverStageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#e879f9" />
          </linearGradient>

          <filter id="coverNeonGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left Frost Aura vs Right Music Aura */}
        <rect x="0" y="0" width="540" height="1920" fill="url(#coverColdGlow)" />
        <rect x="540" y="0" width="540" height="1920" fill="url(#coverMusicGlow)" />

        {/* Left Environment: Icy Mountain Peaks & Cold Wind */}
        <path
          d="M 0 1350 L 0 1080 L 160 920 L 320 1060 L 470 900 L 540 1040 L 540 1350 Z"
          fill="#0a2547"
          opacity="0.7"
        />
        {[640, 740].map((wy, idx) => (
          <path
            key={idx}
            d={`M -40 ${wy} Q 180 ${wy - 45}, 420 ${wy}`}
            stroke="#38bdf8"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            opacity="0.45"
          />
        ))}

        {/* Right Environment: Glowing Equalizer Skyline */}
        {[600, 675, 750, 825, 900, 975].map((bx, idx) => {
          const bh = [220, 340, 440, 360, 480, 290][idx];
          return (
            <rect
              key={idx}
              x={bx}
              y={1350 - bh}
              width="52"
              height={bh}
              rx="14"
              fill={idx % 2 === 0 ? '#7e22ce' : '#a21caf'}
              opacity="0.55"
            />
          );
        })}

        {/* Subtle Vertical Gradient Divider */}
        <line
          x1="540"
          y1="560"
          x2="540"
          y2="1340"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="3"
          strokeDasharray="10 14"
        />

        {/* Grounded Stage Horizon (Y=1350) */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#081124"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#coverStageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* ── FLOATING ICON ORBS FLANKING CHARACTER (Vector SVG, Zero Raw Emojis) ── */}
        {/* Left Orb: Snowflake Vector Icon */}
        <g transform="translate(185, 755)">
          <circle cx="0" cy="0" r="88" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="5" filter="url(#coverNeonGlow)" />
          {/* Stylized Vector Snowflake */}
          <g stroke="#e0f2fe" strokeWidth="5.5" strokeLinecap="round">
            <line x1="0" y1="-50" x2="0" y2="50" />
            <line x1="-43.3" y1="-25" x2="43.3" y2="25" />
            <line x1="-43.3" y1="25" x2="43.3" y2="-25" />
            <path d="M -15 -35 L 0 -22 L 15 -35" fill="none" />
            <path d="M -15 35 L 0 22 L 15 35" fill="none" />
            <path d="M -35 -5 L -22 -13 L -22 5" fill="none" />
            <path d="M 35 5 L 22 13 L 22 -5" fill="none" />
          </g>
          <circle cx="0" cy="0" r="8" fill="#38bdf8" />
        </g>

        {/* Right Orb: Glowing Headphones Vector Icon */}
        <g transform="translate(895, 755)">
          <circle cx="0" cy="0" r="88" fill="#581c87" stroke="#e879f9" strokeWidth="5" filter="url(#coverNeonGlow)" />
          {/* Stylized Vector Headphones */}
          <path
            d="M -40 10 C -44 -40, 44 -40, 40 10"
            stroke="#fdf4ff"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="-52" y="-6" width="20" height="38" rx="9" fill="#e879f9" stroke="#ffffff" strokeWidth="3" />
          <rect x="32" y="-6" width="20" height="38" rx="9" fill="#e879f9" stroke="#ffffff" strokeWidth="3" />
        </g>

        {/* ── HERO DUO: SHOCKED MAIN CHARACTER + HEADPHONED BRAIN MASCOT ── */}
        {/* Main Character (Dominant in Center-Left, Scaled to 1.30 for Head-to-Subpill Clearance) */}
        <ellipse cx="440" cy="1320" rx="150" ry="20" fill="rgba(0,0,0,0.6)" filter="blur(8px)" />
        <g
          transform="translate(440, 1060)"
          filter="drop-shadow(0 22px 45px rgba(0,0,0,0.75))"
        >
          <MainCharacter mood="shocked" scale={1.30} />
          {/* Popping Golden Arm Hairs (Goosebumps Accent!) */}
          {[-90, -70, -50].map((yPos, idx) => (
            <React.Fragment key={idx}>
              <line x1="-90" y1={yPos} x2="-115" y2={yPos - 15} stroke="#fde047" strokeWidth="5" strokeLinecap="round" />
              <line x1="90" y1={yPos} x2="115" y2={yPos - 15} stroke="#fde047" strokeWidth="5" strokeLinecap="round" />
            </React.Fragment>
          ))}
        </g>

        {/* Brain Mascot Peeking Beside Shoulder with Glowing Headphones */}
        <ellipse cx="790" cy="1280" rx="125" ry="18" fill="rgba(0,0,0,0.5)" filter="blur(7px)" />
        <g
          transform="translate(790, 1080)"
          filter="drop-shadow(0 18px 35px rgba(236, 72, 153, 0.45))"
        >
          <BrainMascot mood="happy" scale={1.18} />
          {/* Sleek Headphones on Mascot */}
          <path
            d="M -182 -18 C -195 -250, 195 -250, 182 -18"
            stroke="#f472b6"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="-208" y="-58" width="38" height="92" rx="18" fill="#0f172a" stroke="#f472b6" strokeWidth="4" />
          <rect x="170" y="-58" width="38" height="92" rx="18" fill="#0f172a" stroke="#f472b6" strokeWidth="4" />
        </g>

        {/* ── BOTTOM SUBTLE CHANNEL TAG (Safe at Y=1490, Clean Brand Identity) ── */}
        <g transform="translate(540, 1500)">
          <rect x="-170" y="-26" width="340" height="52" rx="26" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
          <text
            x="0"
            y="9"
            fontFamily="'Fredoka', sans-serif"
            fontSize="26"
            fontWeight="bold"
            fill="#fef08a"
            textAnchor="middle"
          >
            @tibatibapaham
          </text>
        </g>
      </svg>

      {/* ── 3. GIANT CLICKABLE HOOK TYPOGRAPHY (Top Padding Safe: Y=320 to Y=580) ── */}
      <div
        style={{
          position: 'absolute',
          top: '320px',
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
        {/* Giant 2-Line Hook Title */}
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '76px',
            fontWeight: 900,
            lineHeight: 1.02,
            color: '#ffffff',
            textShadow:
              '0 8px 0 #0f172a, 0 14px 30px rgba(0,0,0,0.8)',
            letterSpacing: '1px',
          }}
        >
          KOK BISA
        </div>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '104px',
            fontWeight: 900,
            lineHeight: 0.96,
            color: '#facc15',
            textShadow:
              '0 10px 0 #78350f, 0 18px 40px rgba(250, 204, 21, 0.55)',
            letterSpacing: '2px',
          }}
        >
          MERINDING?!
        </div>

        {/* Duality Hook Pill (Editorial Typography, Zero AI Slop) */}
        <div
          style={{
            marginTop: '10px',
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '3.5px solid #facc15',
            borderRadius: '999px',
            padding: '12px 42px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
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
              color: '#7dd3fc',
              letterSpacing: '0.5px',
            }}
          >
            SUHU DINGIN
          </span>
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '24px',
              fontWeight: 800,
              color: '#facc15',
              backgroundColor: 'rgba(250, 204, 21, 0.15)',
              padding: '4px 14px',
              borderRadius: '999px',
              border: '1.5px solid #facc15',
            }}
          >
            VS
          </span>
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '30px',
              fontWeight: 700,
              color: '#f0abfc',
              letterSpacing: '0.5px',
            }}
          >
            LAGU FAVORIT
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
