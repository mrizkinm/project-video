import React from 'react';
import { AbsoluteFill } from 'remotion';
import { MainCharacter } from '../../shared/characters/MainCharacter';
import { BrainMascot } from '../../shared/characters/BrainMascot';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';

/**
 * Cover / Thumbnail Episode 11: "Kenapa Malah Begadang Scroll HP Padahal Ngantuk?"
 * Format: 9:16 Vertical (1080 x 1920), komposisi organik malam hari dengan karakter memegang HP
 * yang menyinari wajahnya, jam digital 01:47 AM di kiri, dan BrainMascot memicu Dopamin di kanan.
 */
export const RevengeBedtimeCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#050816', overflow: 'hidden' }}>
      <ParticleBackground theme="indigo" transparentBg={false} />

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
          <radialGradient id="ep11CoverScreenGlow" cx="46%" cy="55%" r="42%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.58" />
            <stop offset="55%" stopColor="#0284c7" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#050816" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ep11CoverDopaGlow" cx="78%" cy="48%" r="40%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#a855f7" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#050816" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="ep11CoverStageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>

          <linearGradient id="ep11CoverFaceBeam" x1="100%" y1="70%" x2="0%" y2="20%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.68" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Atmospheric Radial Glows */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep11CoverScreenGlow)" />
        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep11CoverDopaGlow)" />

        {/* Subtle Bedroom Night Window Silhouette (Left Background) */}
        <g opacity="0.28" transform="translate(155, 760)">
          <rect x="-95" y="-125" width="190" height="250" rx="18" fill="#0f172a" stroke="#38bdf8" strokeWidth="6" />
          <circle cx="-30" cy="-45" r="32" fill="#fde047" />
          <circle cx="-16" cy="-54" r="28" fill="#0f172a" />
          <line x1="0" y1="-125" x2="0" y2="125" stroke="#38bdf8" strokeWidth="5" />
          <line x1="-95" y1="0" x2="95" y2="0" stroke="#38bdf8" strokeWidth="5" />
        </g>

        {/* Grounded Stage Horizon (Y=1350) */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#070b18"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#ep11CoverStageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* === LEFT FLOATING OBJECT: DIGITAL ALARM CLOCK 01:47 AM === */}
        <g transform="translate(195, 1020)">
          <rect x="-72" y="-76" width="144" height="72" rx="14" fill="#0f172a" stroke="#ef4444" strokeWidth="5" />
          <rect x="-30" y="-85" width="60" height="9" rx="4.5" fill="#ef4444" />
          <text
            x="-8"
            y="-30"
            textAnchor="middle"
            fill="#f87171"
            fontSize="34"
            fontWeight="900"
            fontFamily="'Fredoka', sans-serif"
            letterSpacing="1.5"
          >
            01:47
          </text>
          <text
            x="45"
            y="-33"
            textAnchor="middle"
            fill="#fca5a5"
            fontSize="15"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            AM
          </text>
        </g>
        <g transform="translate(195, 1085)">
          <rect x="-125" y="-28" width="250" height="56" rx="28" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text
            x="0"
            y="9"
            textAnchor="middle"
            fill="#fecaca"
            fontSize="24"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            JAM TIDUR LEWAT
          </text>
        </g>

        {/* === CENTER HERO: MAIN CHARACTER HOLDING GLOWING PHONE === */}
        <ellipse cx="475" cy="1338" rx="165" ry="26" fill="#020617" opacity="0.72" />
        <g transform="translate(475, 1065)">
          <MainCharacter mood="sleepy" scale={1.22} sweatDrop leftArmPose="none" rightArmPose="none" />
        </g>

        {/* Blue Light Cone Illuminating Face */}
        <polygon
          points="565,865 565,995 395,915 415,765"
          fill="url(#ep11CoverFaceBeam)"
        />
        <ellipse cx="475" cy="835" rx="85" ry="74" fill="#38bdf8" opacity="0.34" />

        {/* Arms Holding Phone */}
        <path d="M 405 975 Q 465 985, 535 945" fill="none" stroke="#0ea5e9" strokeWidth="26" strokeLinecap="round" />
        <path d="M 545 975 Q 595 985, 640 935" fill="none" stroke="#0284c7" strokeWidth="26" strokeLinecap="round" />

        {/* Back of Smartphone Facing Viewer */}
        <g transform="translate(585, 930) rotate(-10)">
          <rect x="-54" y="-98" width="108" height="196" rx="22" fill="#0f172a" stroke="#7dd3fc" strokeWidth="4" />
          <rect x="-48" y="-92" width="96" height="184" rx="18" fill="#1e293b" />
          <rect x="-40" y="-84" width="44" height="48" rx="11" fill="#020617" stroke="#334155" strokeWidth="2.5" />
          <circle cx="-26" cy="-70" r="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="-26" cy="-50" r="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="-9" cy="-60" r="4" fill="#fef08a" opacity="0.85" />
          <circle cx="0" cy="-6" r="11" fill="#334155" opacity="0.65" />
          <ellipse cx="-52" cy="14" rx="14" ry="20" fill="#fdba74" stroke="#ea580c" strokeWidth="3" />
          <ellipse cx="52" cy="4" rx="14" ry="20" fill="#fdba74" stroke="#ea580c" strokeWidth="3" />
        </g>

        {/* === RIGHT FLOATING BRAIN MASCOT + DOPAMIN ORB === */}
        <g transform="translate(865, 920)">
          <circle cx="0" cy="0" r="145" fill="#1e1b4b" fillOpacity="0.6" stroke="#a855f7" strokeWidth="5" strokeDasharray="16 12" />
          <BrainMascot mood="happy" scale={0.82} glasses />
        </g>

        <g transform="translate(865, 1110)">
          <rect x="-145" y="-30" width="290" height="60" rx="30" fill="#450a0a" stroke="#f43f5e" strokeWidth="4" />
          <text
            x="0"
            y="9"
            textAnchor="middle"
            fill="#fecdd3"
            fontSize="24"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            OTAK BURU DOPAMIN!
          </text>
        </g>

        {/* === CHANNEL TAG BELOW STAGE HORIZON (Y=1505) === */}
        <text
          x="540"
          y="1505"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="28"
          fontWeight="700"
          fontFamily="'Fredoka', sans-serif"
          letterSpacing="1"
        >
          @tibatibapaham
        </text>
      </svg>

      {/* ── 3. HOOK TITLE & SUB-PILL (Top Padding: top 320px, ~65px head clearance) ── */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 48,
          right: 48,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 900,
            fontSize: 84,
            lineHeight: 1.03,
            color: '#ffffff',
            textShadow: '0 8px 0 #0f172a, 0 16px 32px rgba(0,0,0,0.75)',
          }}
        >
          NGANTUK
        </div>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 900,
            fontSize: 82,
            lineHeight: 1.05,
            color: '#facc15',
            textShadow: '0 8px 0 #0f172a, 0 16px 32px rgba(0,0,0,0.75)',
            marginBottom: 22,
          }}
        >
          TAPI SCROLL?!
        </div>

        <div
          style={{
            backgroundColor: '#0f172a',
            border: '4px solid #38bdf8',
            color: '#bae6fd',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: 26,
            padding: '12px 46px',
            borderRadius: 50,
            boxShadow: '0 10px 28px rgba(0,0,0,0.6)',
          }}
        >
          Balas Dendam Waktu Tidur
        </div>
      </div>
    </AbsoluteFill>
  );
};
