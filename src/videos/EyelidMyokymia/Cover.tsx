import React from 'react';
import { AbsoluteFill } from 'remotion';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';

/**
 * Cover / Thumbnail Episode 7: "Eyelid Myokymia — Mata Tiba-Tiba Kedutan: Mitos Rezeki vs Glitch Otot Asli"
 * Komposisi variatif bergaya Kurzgesagt / Vox:
 * Fokus makro anatomi mata (Iris cyber-blue, otot Orbicularis Oculi berkedut) dengan percikan impuls listrik saraf,
 * mengonfrontasi mitos rezeki vs fakta medis kelelahan saraf/otot.
 * 
 * Standar: Anti-AI Slop (100% tipografi bersih, ikon vektor presisi, zero raw emojis).
 */
export const EyelidMyokymiaCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#060d19', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES (Cyber/Dark Theme) ── */}
      <ParticleBackground theme="cyber" transparentBg={false} />

      {/* ── 2. MAIN MACRO ANATOMY & MYTH VS SCIENCE CANVAS ── */}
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
          <radialGradient id="ep7EyeAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#0369a1" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#060d19" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ep7IrisGrad" cx="42%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="35%" stopColor="#38bdf8" />
            <stop offset="70%" stopColor="#0284c7" />
            <stop offset="95%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#082f49" />
          </radialGradient>

          <linearGradient id="ep7MuscleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="50%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#e11d48" />
          </linearGradient>

          <linearGradient id="ep7GoldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>

          <linearGradient id="ep7StageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>

          <filter id="ep7Glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Central Atmospheric Glow */}
        <circle cx="540" cy="910" r="540" fill="url(#ep7EyeAura)" />

        {/* Biometric Scan / Focus Rings Around Eye */}
        {[270, 380, 480].map((rVal, idx) => (
          <circle
            key={idx}
            cx="540"
            cy="900"
            r={rVal}
            fill="none"
            stroke={idx === 1 ? '#38bdf8' : '#0284c7'}
            strokeWidth="3"
            strokeDasharray={idx === 1 ? '16 14' : '8 12'}
            opacity={0.35 - idx * 0.08}
          />
        ))}

        {/* Target Reticle Crosshairs */}
        <line x1="140" y1="900" x2="220" y2="900" stroke="#38bdf8" strokeWidth="3" opacity="0.4" />
        <line x1="860" y1="900" x2="940" y2="900" stroke="#38bdf8" strokeWidth="3" opacity="0.4" />
        <line x1="540" y1="520" x2="540" y2="600" stroke="#38bdf8" strokeWidth="3" opacity="0.4" />
        <line x1="540" y1="1200" x2="540" y2="1280" stroke="#38bdf8" strokeWidth="3" opacity="0.4" />

        {/* Grounded Stage Horizon Floor (Y=1350) */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#081122"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#ep7StageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* ── 3. HERO ANATOMICAL MACRO EYE & TWITCHING MUSCLE (Center X=540, Y=900) ── */}
        <g transform="translate(540, 900)">
          {/* Eyeball Sclera (White base with subtle shading) */}
          <path
            d="M -260 0 C -150 -160, 150 -160, 260 0 C 150 160, -150 160, -260 0 Z"
            fill="#f8fafc"
            stroke="#94a3b8"
            strokeWidth="6"
            filter="drop-shadow(0 20px 40px rgba(0,0,0,0.8))"
          />

          {/* Sclera Blood Vessels (Stress / Lack of Sleep Tell) */}
          <path
            d="M -235 0 Q -175 -25, -125 -15 M -215 -20 Q -180 -45, -135 -35 M 225 -10 Q 170 -30, 125 -20"
            stroke="#fda4af"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
          />

          {/* Glowing Cyber-Cyan Iris */}
          <circle cx="0" cy="0" r="105" fill="url(#ep7IrisGrad)" stroke="#38bdf8" strokeWidth="5" />

          {/* Iris Radiating Pattern Lines */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((ang, idx) => (
            <line
              key={idx}
              x1={Math.cos((ang * Math.PI) / 180) * 45}
              y1={Math.sin((ang * Math.PI) / 180) * 45}
              x2={Math.cos((ang * Math.PI) / 180) * 98}
              y2={Math.sin((ang * Math.PI) / 180) * 98}
              stroke="#bae6fd"
              strokeWidth="2.5"
              opacity="0.6"
            />
          ))}

          {/* Deep Black Pupil */}
          <circle cx="0" cy="0" r="46" fill="#020617" />

          {/* Specular Light Reflection (Glossy Eye Liveliness) */}
          <circle cx="-18" cy="-20" r="16" fill="#ffffff" opacity="0.95" />
          <circle cx="15" cy="18" r="8" fill="#ffffff" opacity="0.75" />

          {/* ── EYELID MUSCLE BANDS: MUSCULUS ORBICULARIS OCULI ── */}
          {/* Upper Eyelid Muscular Ribbon */}
          <path
            d="M -280 -15 C -170 -195, 170 -195, 280 -15 C 240 -150, -240 -150, -280 -15 Z"
            fill="url(#ep7MuscleGrad)"
            stroke="#fda4af"
            strokeWidth="4"
            filter="drop-shadow(0 10px 25px rgba(225, 29, 72, 0.45))"
          />

          {/* Lower Eyelid Muscular Ribbon */}
          <path
            d="M -270 15 C -160 185, 160 185, 270 15 C 230 140, -230 140, -270 15 Z"
            fill="url(#ep7MuscleGrad)"
            stroke="#fda4af"
            strokeWidth="4"
            filter="drop-shadow(0 10px 25px rgba(225, 29, 72, 0.45))"
          />

          {/* Muscle Fiber Striations (Detail Anatomi Otot) */}
          {[-160, -110, -60, 0, 60, 110, 160].map((fx, idx) => (
            <line
              key={idx}
              x1={fx}
              y1="-110"
              x2={fx + 12}
              y2="-160"
              stroke="#ffe4e6"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.6"
            />
          ))}

          {/* ── ELECTRIC MUSCLE SPASM: EYELID MYOKYMIA TWITCH LIGHTNING ── */}
          {/* Upper Eyelid Electric Twitch Shock (Gold & Coral Energy) */}
          <g filter="url(#ep7Glow)">
            <path
              d="M -140 -90 L -100 -125 L -75 -105 L -35 -145 L 5 -115 L 45 -165 L 85 -130 L 130 -160"
              stroke="#facc15"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M -140 -90 L -100 -125 L -75 -105 L -35 -145 L 5 -115 L 45 -165 L 85 -130 L 130 -160"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>

          {/* Twitch Burst Star at Center of Spasm */}
          <g transform="translate(45, -165)">
            <polygon
              points="0,-35 9,-11 35,-9 15,7 22,32 0,18 -22,32 -15,7 -35,-9 -9,-11"
              fill="#ef4444"
              stroke="#facc15"
              strokeWidth="3.5"
              filter="url(#ep7Glow)"
            />
            <polygon points="-2,-14 6,-14 0,-2 6,-2 -5,14 -1,2 -5,2" fill="#ffffff" />
          </g>

          {/* Twitch Jitter Waves (Haptic Ripple Indicators) */}
          <path
            d="M -90 -185 Q -30 -210, 40 -195 Q 110 -210, 170 -180"
            stroke="#38bdf8"
            strokeWidth="5"
            strokeDasharray="10 8"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
        </g>

        {/* ── 4. FLANKING VISUAL CONCEPTS: MYTH (LEFT) VS MEDICAL FACT (RIGHT) ── */}
        {/* Left Side (Y=1160): Mythical Gold Rezeki Pouch with Red "MITOS" Stamp */}
        <g transform="translate(240, 1160)">
          {/* Glow */}
          <circle cx="0" cy="20" r="95" fill="rgba(250, 204, 21, 0.15)" />
          {/* Gold Coin Sack */}
          <ellipse cx="0" cy="45" rx="72" ry="48" fill="url(#ep7GoldGrad)" stroke="#78350f" strokeWidth="4" />
          <path d="M -45 15 C -50 -30, 50 -30, 45 15 Z" fill="#eab308" stroke="#78350f" strokeWidth="4" />
          {/* Tie Ribbon */}
          <rect x="-32" y="12" width="64" height="14" rx="7" fill="#dc2626" stroke="#78350f" strokeWidth="2.5" />
          {/* Rp/Gold Symbol on Sack */}
          <text
            x="0"
            y="58"
            fontFamily="'Fredoka', sans-serif"
            fontSize="38"
            fontWeight="900"
            fill="#78350f"
            textAnchor="middle"
          >
            Rp
          </text>

          {/* Slanted Comic Stamp: "MITOS!" (Floating top-right of sack, fully legible) */}
          <g transform="translate(35, -22) rotate(-10)">
            <rect
              x="-68"
              y="-22"
              width="136"
              height="44"
              rx="10"
              fill="#ef4444"
              stroke="#ffffff"
              strokeWidth="3.5"
              filter="drop-shadow(0 6px 16px rgba(239, 68, 68, 0.6))"
            />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="24"
              fontWeight="900"
              fill="#ffffff"
              textAnchor="middle"
              letterSpacing="1px"
            >
              MITOS!
            </text>
          </g>
        </g>

        {/* Right Side (Y=1160): Medical Nerve & Stressed Cell Icon with "FAKTA!" Stamp */}
        <g transform="translate(840, 1160)">
          {/* Glow */}
          <circle cx="0" cy="20" r="95" fill="rgba(56, 189, 248, 0.15)" />
          {/* Tech/Medical Badge Circle */}
          <circle cx="0" cy="25" r="68" fill="#082f49" stroke="#38bdf8" strokeWidth="5" />

          {/* Neural Glitch Waveform */}
          <path
            d="M -42 25 L -22 25 L -12 -5 L 0 50 L 12 -15 L 22 25 L 42 25"
            stroke="#38bdf8"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Slanted Comic Stamp: "FAKTA!" (Floating top-left of circle, fully legible) */}
          <g transform="translate(-35, -22) rotate(10)">
            <rect
              x="-68"
              y="-22"
              width="136"
              height="44"
              rx="10"
              fill="#0284c7"
              stroke="#e0f2fe"
              strokeWidth="3.5"
              filter="drop-shadow(0 6px 16px rgba(2, 132, 199, 0.6))"
            />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="24"
              fontWeight="900"
              fill="#ffffff"
              textAnchor="middle"
              letterSpacing="1px"
            >
              FAKTA!
            </text>
          </g>
        </g>

        {/* ── BOTTOM CHANNEL TAG (Safe at Y=1500, Clean Brand Identity) ── */}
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

      {/* ── 5. GIANT CLICKABLE HOOK TYPOGRAPHY (Top Padding Safe: Y=320 to Y=580) ── */}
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
            textShadow: '0 8px 0 #0f172a, 0 14px 30px rgba(0,0,0,0.8)',
            letterSpacing: '1px',
          }}
        >
          MATA KEDUTAN...
        </div>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '96px',
            fontWeight: 900,
            lineHeight: 0.96,
            color: '#facc15',
            textShadow: '0 10px 0 #78350f, 0 18px 40px rgba(250, 204, 21, 0.55)',
            letterSpacing: '2px',
          }}
        >
          REZEKI ATAU GLITCH?!
        </div>

        {/* Editorial Sub-Pill (Clean Vector & Typography, Zero AI Slop) */}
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
              color: '#fde047',
              letterSpacing: '0.5px',
            }}
          >
            MITOS REZEKI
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
              color: '#7dd3fc',
              letterSpacing: '0.5px',
            }}
          >
            GLITCH OTOT ASLI
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
