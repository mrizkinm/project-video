import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 6: Konsep Sains — Referred Pain (Nyeri Alih)
 * Anatomi: Siluet profil kepala manusia akurat dan jelas.
 * Busur korslet menghubungkan langit mulut ke dahi, didampingi analogi medis dan karakter.
 */
export const Scene6_ReferredPain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const pulseRing = interpolate(Math.sin(frame * 0.2), [-1, 1], [0.92, 1.08]);
  const zapDash = (frame * 16) % 100;

  return (
    <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. ACTIVE PURPLE PARTICLE BACKGROUND ── */}
      <ParticleBackground theme="purple" transparentBg={false} />

      {/* ── 2. TOP HEADER STAMP (100% 1 Baris Saja) ── */}
      <div
        style={{
          position: 'absolute',
          top: '180px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            backgroundColor: '#0f172a',
            border: '4px solid #a855f7',
            borderRadius: '999px',
            padding: '14px 50px',
            boxShadow: '0 12px 30px rgba(168, 85, 247, 0.45)',
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'Fredoka',
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#d8b4fe',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            REFERRED PAIN (NYERI ALIH) 🎯
          </span>
        </div>
      </div>

      {/* ── 3. FULL-CANVAS ACCURATE ANATOMY & RADAR STAGE ── */}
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
          <filter id="purpleGlowEp6" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── ACCURATE HEAD SILHOUETTE PROFILE (Center X=420, Y=600) ── */}
        <g transform={`translate(420, 600) scale(${enterSpring})`}>
          {/* Anatomical Head Contour with Defined Nose, Lips, Chin, Cranium */}
          <path
            d="
              M -110 270 
              C -160 210 -210 140 -220 30 
              C -230 -80 -190 -220 -80 -290 
              C -20 -330 90 -330 170 -250 
              C 215 -205 225 -130 215 -70 
              C 210 -55 198 -45 198 -35 
              C 208 -30 260 -5 260 15 
              C 260 25 210 35 205 45 
              C 218 52 228 62 220 75 
              C 210 82 200 80 198 88 
              C 208 94 218 105 210 130 
              C 200 160 160 190 110 200 
              C 60 210 -10 195 -30 155 
              L 70 270 Z
            "
            fill="rgba(46, 16, 101, 0.55)"
            stroke="#9333ea"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* SENSOR 1: SOURCE AT ROOF OF MOUTH (Cold Blue Pulse at x=100, y=70) */}
          <g transform="translate(100, 70)">
            <circle cx="0" cy="0" r={50 * pulseRing} fill="rgba(56, 189, 248, 0.25)" filter="url(#purpleGlowEp6)" />
            <circle cx="0" cy="0" r="32" fill="#0284c7" stroke="#38bdf8" strokeWidth="4.5" />
            <text x="0" y="10" fontSize="30" textAnchor="middle">❄️</text>
            {/* Label Badge */}
            <g transform="translate(-160, -35)">
              <rect x="0" y="-20" width="180" height="40" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="90" y="6" fontFamily="Fredoka" fontSize="18" fontWeight="bold" fill="#38bdf8" textAnchor="middle">
                SUMBER: Mulut ❄️
              </text>
            </g>
          </g>

          {/* SENSOR 2: FALSE ALARM AT FOREHEAD (Hot Shock Pulse at x=170, y=-160) */}
          <g transform="translate(170, -160)">
            <circle cx="0" cy="0" r={56 * pulseRing} fill="rgba(244, 63, 94, 0.35)" filter="url(#purpleGlowEp6)" />
            <circle cx="0" cy="0" r="36" fill="#be123c" stroke="#facc15" strokeWidth="5" />
            <text x="0" y="12" fontSize="34" textAnchor="middle">⚡</text>
            {/* Label Badge: Positioned cleanly above sensor to avoid touching character */}
            <g transform="translate(-100, -72)">
              <rect x="0" y="-20" width="200" height="40" rx="12" fill="#0f172a" stroke="#f43f5e" strokeWidth="2.5" />
              <text x="100" y="7" fontFamily="Fredoka" fontSize="18" fontWeight="bold" fill="#facc15" textAnchor="middle">
                ALARM: Dahi 🤯
              </text>
            </g>
          </g>

          {/* DYNAMIC GLITCH BRIDGE (Connecting Mouth to Forehead) */}
          <path
            d="M 100 70 C 100 -40 130 -110 165 -150"
            stroke="#facc15"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="16 10"
            strokeDashoffset={-zapDash}
            fill="none"
            filter="url(#purpleGlowEp6)"
          />
        </g>

        {/* ── LEFT CALLOUT: POPULAR SCIENTIFIC ANALOGY (Heart Attack Arm) ── */}
        <g transform={`translate(260, 960) scale(${enterSpring})`}>
          <rect
            x="-210"
            y="-65"
            width="420"
            height="130"
            rx="24"
            fill="#0f172a"
            stroke="#818cf8"
            strokeWidth="3.5"
            filter="drop-shadow(0 12px 28px rgba(129, 140, 248, 0.4))"
          />
          <text x="0" y="-24" fontFamily="Fredoka" fontSize="24" fontWeight="bold" fill="#c7d2fe" textAnchor="middle">
            💡 ANALOGI MEDIS SERUPA
          </text>
          <text x="0" y="8" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="bold" fill="#ffffff" textAnchor="middle">
            Seperti Sakit Jantung ❤️
          </text>
          <text x="0" y="36" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="bold" fill="#facc15" textAnchor="middle">
            Nyeri menjalar ke lengan kiri! ⚡
          </text>
        </g>

        {/* ── RIGHT CALLOUT: MAIN CHARACTER UNDERSTANDING EUREKA (Berdiri di Atas Pita, Kaki Bebas 100%) ── */}
        <ellipse cx="820" cy="1005" rx="120" ry="16" fill="rgba(0,0,0,0.5)" filter="blur(6px)" />

        <g
          transform="translate(820, 755)"
          filter="drop-shadow(0 15px 30px rgba(0,0,0,0.65))"
        >
          <MainCharacter
            mood="eureka"
            scale={1.16}
          />
        </g>

        {/* ── BOTTOM FLOATING RIBBON (Safe Y=1140) ── */}
        <g transform={`translate(540, 1140) scale(${enterSpring})`}>
          <rect
            x="-460"
            y="-42"
            width="920"
            height="84"
            rx="22"
            fill="#1e1b4b"
            stroke="#c084fc"
            strokeWidth="4"
            filter="drop-shadow(0 12px 30px rgba(192, 132, 252, 0.45))"
          />
          <text
            x="0"
            y="12"
            fontFamily="Fredoka"
            fontSize="26"
            fontWeight="bold"
            fill="#f5d0fe"
            textAnchor="middle"
            letterSpacing="0.5px"
          >
            Otak Salah Lokasi: Dingin di Mulut, Sakitnya di Dahi! 🤯
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
