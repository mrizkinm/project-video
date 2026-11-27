import React from 'react';
import { AbsoluteFill } from 'remotion';
import { MainCharacter } from '../../shared/characters/MainCharacter';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';

/**
 * Cover / Thumbnail Episode 10: "Jari Keriput di Air Bukan Kemasukan Air?!" (Pruney Fingers)
 * Format: 9:16 Vertical (1080 x 1920), komposisi asimetris: MainCharacter di kiri
 * menghadap fokus utama Kaca Pembesar Jari Keriput + Tapak Ban Anti-Slip di kanan.
 */
export const PruneyFingersCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#050b18', overflow: 'hidden' }}>
      <ParticleBackground theme="darkblue" transparentBg={false} />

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
          <radialGradient id="ep10AquaGlow" cx="68%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.6" />
            <stop offset="65%" stopColor="#0284c7" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#050b18" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ep10LeftGlow" cx="26%" cy="56%" r="42%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#050b18" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="ep10StageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="ep10SkinTone" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="100%" stopColor="#fdba74" />
          </linearGradient>
        </defs>

        {/* Atmospheric Radial Glows */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep10AquaGlow)" />
        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep10LeftGlow)" />

        {/* Subtle Pool Water Waves Behind Horizon */}
        <path
          d="M 0 1350 L 0 1160 Q 260 1105, 540 1165 T 1080 1140 L 1080 1350 Z"
          fill="#0c4a6e"
          opacity="0.52"
        />
        <path
          d="M 0 1245 Q 280 1210, 560 1245 T 1080 1235"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="5"
          opacity="0.35"
        />

        {/* Grounded Stage Horizon (Y=1350) */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#070d1b"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#ep10StageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* === LEFT HERO: OFFICIAL MAIN CHARACTER === */}
        <ellipse cx="295" cy="1338" rx="165" ry="26" fill="#020617" opacity="0.7" />
        <g transform="translate(295, 1065)">
          <MainCharacter mood="shocked" scale={1.22} sweatDrop />
        </g>

        {/* === RIGHT HERO: GIANT PRUNEY FINGER + TIRE TREAD LOUPE === */}
        <g transform="translate(745, 915)">
          {/* Outer Glow Ring */}
          <circle cx="0" cy="0" r="245" fill="none" stroke="#38bdf8" strokeWidth="4" opacity="0.35" strokeDasharray="18 14" />
          {/* Loupe Rim */}
          <circle cx="0" cy="0" r="222" fill="#082f49" stroke="#38bdf8" strokeWidth="15" />
          <circle cx="0" cy="0" r="200" fill="#0c4a6e" />

          {/* Loupe Handle */}
          <rect
            x="138"
            y="165"
            width="42"
            height="175"
            rx="21"
            transform="rotate(-35 138 165)"
            fill="#0284c7"
            stroke="#bae6fd"
            strokeWidth="5"
          />

          {/* Left Half of Finger: Pruney Skin Grooves */}
          <path
            d="M 0 -138 C -65 -138, -102 -95, -102 -25 L -102 152 L 0 152 Z"
            fill="url(#ep10SkinTone)"
            stroke="#ea580c"
            strokeWidth="5"
          />
          <path d="M -68 -20 Q -36 18, -66 56 Q -36 94, -66 132" fill="none" stroke="#c2410c" strokeWidth="8" strokeLinecap="round" />
          <path d="M -28 -38 Q -4 10, -28 54 Q -4 96, -28 136" fill="none" stroke="#c2410c" strokeWidth="8" strokeLinecap="round" />

          {/* Right Half of Finger: Car Tire Tread Anti-Slip */}
          <path
            d="M 0 -138 C 65 -138, 102 -95, 102 -25 L 102 152 L 0 152 Z"
            fill="#1e293b"
            stroke="#34d399"
            strokeWidth="5"
          />
          {[-68, -12, 44, 100].map((ty, idx) => (
            <path
              key={idx}
              d={`M 14 ${ty - 14} L 86 ${ty + 18}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="15"
              strokeLinecap="round"
            />
          ))}

          {/* Center Split Divider Line */}
          <line x1="0" y1="-145" x2="0" y2="158" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />

          {/* Water Droplets Splashing Out */}
          <path d="M 135 -45 C 135 -45, 118 -15, 135 -5 C 152 -15, 135 -45, 135 -45 Z" fill="#7dd3fc" />
          <path d="M 152 35 C 152 35, 136 62, 152 72 C 168 62, 152 35, 152 35 Z" fill="#38bdf8" />
          <path d="M -135 -55 C -135 -55, -150 -28, -135 -18 C -120 -28, -135 -55, -135 -55 Z" fill="#bae6fd" />

          {/* Top Green Checkmark Badge on Loupe */}
          <circle cx="155" cy="-155" r="42" fill="#10b981" stroke="#ffffff" strokeWidth="6" />
          <path d="M 135 -155 L 150 -140 L 178 -170" fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Floating Ribbon Below Loupe (Min 24px!) */}
        <g transform="translate(745, 1215)">
          <rect x="-195" y="-34" width="390" height="68" rx="34" fill="#064e3b" stroke="#34d399" strokeWidth="4" />
          <text
            x="0"
            y="10"
            textAnchor="middle"
            fill="#a7f3d0"
            fontSize="26"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            TAPAK BAN ANTI-SLIP!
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
          JARI KERIPUT
        </div>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 900,
            fontSize: 80,
            lineHeight: 1.05,
            color: '#facc15',
            textShadow: '0 8px 0 #0f172a, 0 16px 32px rgba(0,0,0,0.75)',
            marginBottom: 22,
          }}
        >
          BUKAN SERAP AIR?!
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
          Mitos Spons vs Taktik Otak
        </div>
      </div>
    </AbsoluteFill>
  );
};
