import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';

/**
 * Episode 4 Cover — "Voice Confrontation Effect"
 * "Kenapa Suara Rekaman Sendiri Kedengeran Asing & Geli?"
 * 
 * Standar: Anti-PPT Base (No generic slide cards)
 * - Komposisi visual organik Kurzgesagt & Vox: Siluet anatomi kepala & Smartphone VN terintegrasi kanvas
 * - Padding atas lapang & bebas overlap
 * - Zero raw emojis, 100% tipografi bersih & ikon vektor
 */
export const VoiceConfrontationCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070e1c', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES (Darkblue Atmosphere) ── */}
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
          <style>{`
            @font-face {
              font-family: 'Fredoka';
              src: url('${staticFile('fonts/Fredoka.ttf')}') format('truetype');
              font-weight: 400 900;
              font-display: block;
            }
            @font-face {
              font-family: 'Plus Jakarta Sans';
              src: url('${staticFile('fonts/PlusJakartaSans.ttf')}') format('truetype');
              font-weight: 400 800;
              font-display: block;
            }
          `}</style>

          {/* Ambient Radial Glows */}
          <radialGradient id="ep4BoneGlow" cx="35%" cy="50%" r="45%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#b45309" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#070e1c" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ep4PhoneGlow" cx="75%" cy="50%" r="45%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#0284c7" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#070e1c" stopOpacity="0" />
          </radialGradient>

          {/* Linear Gradients */}
          <linearGradient id="ep4BoneWaveGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>

          <linearGradient id="ep4AirWaveGrad" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <linearGradient id="ep4StageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>

          {/* Filters */}
          <filter id="ep4Glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="ep4DropShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000000" floodOpacity="0.75" />
          </filter>
        </defs>

        {/* ── 3. ATMOSPHERIC AURAS (Left: Warm Bone Conduction, Right: Air Conduction Phone) ── */}
        <circle cx="340" cy="920" r="480" fill="url(#ep4BoneGlow)" />
        <circle cx="780" cy="940" r="440" fill="url(#ep4PhoneGlow)" />

        {/* ── 4. GROUNDED STAGE HORIZON FLOOR (Y=1350) ── */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#060c18"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#ep4StageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* ── 5. TOP HOOK TITLE WITH EXTRA GENEROUS TOP PADDING (Safe Y=390-590) ── */}
        {/* Line 1: Accent Question (Cyan) */}
        <text
          x="540"
          y="390"
          textAnchor="middle"
          fontSize="48"
          fontWeight="900"
          fontFamily="'Fredoka', sans-serif"
          fill="#38bdf8"
          filter="drop-shadow(0 4px 12px rgba(56, 189, 248, 0.45))"
          letterSpacing="1.5"
        >
          SUARAMU SENDIRI...
        </text>

        {/* Line 2: Giant Hook (Pure White + Shadow) */}
        <text
          x="540"
          y="490"
          textAnchor="middle"
          fontSize="96"
          fontWeight="900"
          fontFamily="'Fredoka', sans-serif"
          fill="#ffffff"
          filter="drop-shadow(0 8px 24px rgba(0, 0, 0, 0.9))"
          letterSpacing="-1"
        >
          KOK ASING?!
        </text>

        {/* Sub-hook Capsule Ribbon */}
        <g transform="translate(540, 555)">
          <rect
            x="-260"
            y="-22"
            width="520"
            height="44"
            rx="22"
            fill="rgba(15, 23, 42, 0.85)"
            stroke="#0ea5e9"
            strokeWidth="2"
            filter="drop-shadow(0 6px 16px rgba(0,0,0,0.5))"
          />
          <text
            x="0"
            y="6"
            textAnchor="middle"
            fontSize="20"
            fontWeight="700"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fill="#e2e8f0"
          >
            Misteri Rekaman Suara &amp; Konduksi Tulang
          </text>
        </g>

        {/* ── 6. ORGANIC HERO VISUAL: ANATOMICAL HEAD & PHONE CONFRONTATION (Y=630 - 1300) ── */}

        {/* ── A. SAGITTAL ANATOMICAL HEAD (Centered at X=340, Y=920) ── */}
        <g transform="translate(340, 920)">
          {/* Subtle Acoustic Orbit Rings from Vocal Cords & Ear */}
          <circle cx="20" cy="-20" r="300" fill="none" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="2" strokeDasharray="10 10" />
          <circle cx="20" cy="-20" r="200" fill="none" stroke="rgba(245, 158, 11, 0.12)" strokeWidth="2" strokeDasharray="8 8" />

          {/* 1. Accurately Shaped Sagittal Human Head Silhouette */}
          <path
            d="M 20 -240
               C -70 -240 -125 -180 -140 -105
               C -145 -85 -145 -70 -150 -55
               C -158 -42 -172 -28 -185 -15
               C -190 -5 -182 2 -162 8
               C -160 16 -162 20 -166 24
               C -172 28 -170 34 -160 38
               C -155 40 -150 42 -155 45
               C -168 50 -168 60 -158 66
               C -150 72 -148 78 -150 84
               C -162 94 -162 110 -148 122
               C -125 142 -85 160 -45 175
               C -40 195 -45 220 -40 245
               C -35 260 -30 270 -25 280
               L 155 280
               C 160 235 165 180 170 130
               C 185 65 190 -5 180 -80
               C 170 -160 115 -240 20 -240 Z"
            fill="rgba(15, 23, 42, 0.92)"
            stroke="#38bdf8"
            strokeWidth="4.5"
            filter="drop-shadow(0 16px 36px rgba(0,0,0,0.8))"
          />

          {/* 2. Cranium Vault & Brain Interior */}
          <g transform="translate(0, -20)">
            {/* Skull Bone Boundary (Warm Amber) */}
            <path
              d="M -115 -55
                 C -110 -135 -60 -200 15 -200
                 C 85 -200 150 -155 170 -98
                 C 185 -30 175 35 145 75
                 C 120 95 85 75 65 55
                 L 40 30 L -50 38 L -90 38
                 C -102 28 -95 0 -115 -55 Z"
              fill="#0f172a"
              stroke="#f59e0b"
              strokeWidth="4"
            />

            {/* Stylized Brain (Soft Rose/Magenta Glow) */}
            <g transform="translate(35, -110)">
              <path
                d="M -85 10 C -105 -50 -35 -85 10 -65 C 55 -85 105 -50 85 10 C 105 60 35 75 0 55 C -35 75 -105 60 -85 10 Z"
                fill="rgba(244, 114, 182, 0.28)"
                stroke="#f472b6"
                strokeWidth="3.5"
              />
              <path d="M -45 -25 Q -10 0 -35 25" fill="none" stroke="#f472b6" strokeWidth="2.5" />
              <path d="M 20 -35 Q 45 -10 10 15" fill="none" stroke="#f472b6" strokeWidth="2.5" />
            </g>

            {/* Orbit / Eye Socket */}
            <ellipse cx="-70" cy="-45" rx="26" ry="32" fill="#090d16" stroke="#ca8a04" strokeWidth="3" />

            {/* Zygomatic Arch (Tulang Pipi) */}
            <path d="M 40 20 Q -10 15 -50 -5" fill="none" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />

            {/* Mandible (Rahang Bawah - Konduktor Getaran Utama) */}
            <path
              d="M 38 25
                 C 28 45 52 85 42 105
                 C 32 120 -15 125 -55 120
                 C -85 115 -105 100 -112 65
                 L -68 65
                 C -52 85 5 90 15 75
                 L 15 35 Z"
              fill="#182234"
              stroke="#facc15"
              strokeWidth="4.5"
            />
          </g>

          {/* 3. Ear Anatomy (Pinna & Cochlea / Koklea) */}
          <g transform="translate(42, -15)">
            {/* Outer Ear Rim */}
            <path
              d="M -15 -42
                 C 20 -48 42 -35 42 -12
                 C 42 12 30 35 22 48
                 C 14 58 -2 54 -6 38
                 C -12 24 -4 16 0 8"
              fill="rgba(56, 189, 248, 0.2)"
              stroke="#38bdf8"
              strokeWidth="3.5"
            />
            {/* Inner Cochlea (Target Pertemuan Suara) */}
            <circle cx="0" cy="0" r="28" fill="#0284c7" opacity="0.35" />
            <circle cx="0" cy="0" r="18" fill="#38bdf8" filter="url(#ep4Glow)" />
            <circle cx="0" cy="0" r="9" fill="#ffffff" />
            <path
              d="M -8 -8 C -4 -16 10 -16 14 -6 C 18 4 11 13 3 15 C -5 17 -11 10 -10 2"
              fill="none"
              stroke="#0f172a"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* 4. Vocal Cords in Throat (Pita Suara) */}
          <g transform="translate(-40, 220)">
            <circle cx="0" cy="0" r="26" fill="#ef4444" opacity="0.4" />
            <circle cx="0" cy="0" r="16" fill="#f87171" filter="url(#ep4Glow)" />
            <circle cx="0" cy="0" r="8" fill="#ffffff" />
          </g>

          {/* 5. INTERNAL BONE CONDUCTION PATH (Amber Vibration Waves directly up jaw into cochlea) */}
          <path
            d="M -40 220
               C -15 175 15 125 30 72
               L 42 -15"
            fill="none"
            stroke="url(#ep4BoneWaveGrad)"
            strokeWidth="9"
            strokeDasharray="16 10"
            filter="url(#ep4Glow)"
          />
          {/* Concentric vibration rings along the jaw */}
          {[-20, 30, 90, 150].map((yPos, idx) => (
            <ellipse
              key={idx}
              cx={idx === 0 ? 42 : idx === 1 ? 28 : idx === 2 ? 5 : -25}
              cy={yPos}
              rx={18 + idx * 4}
              ry={10 + idx * 2}
              fill="none"
              stroke="#facc15"
              strokeWidth="2.5"
              opacity={0.85 - idx * 0.15}
            />
          ))}
        </g>

        {/* ── B. SMARTPHONE WITH WHATSAPP VOICE NOTE (Right X=780, Y=930) ── */}
        <g transform="translate(780, 930) rotate(-6)">
          {/* Phone Floor Shadow */}
          <ellipse cx="0" cy="270" rx="140" ry="24" fill="rgba(0,0,0,0.6)" filter="blur(8px)" />

          {/* Phone Outer Body */}
          <rect
            x="-140"
            y="-250"
            width="280"
            height="500"
            rx="42"
            fill="#0f172a"
            stroke="#334155"
            strokeWidth="7"
            filter="url(#ep4DropShadow)"
          />
          {/* Phone Screen Glass */}
          <rect
            x="-125"
            y="-235"
            width="250"
            height="470"
            rx="32"
            fill="#05101a"
          />

          {/* Speaker Earpiece notch at top */}
          <rect x="-35" y="-220" width="70" height="8" rx="4" fill="#334155" />

          {/* WhatsApp Voice Note Floating Card inside screen */}
          <g transform="translate(0, -35)">
            {/* Bubble */}
            <rect
              x="-110"
              y="-65"
              width="220"
              height="130"
              rx="24"
              fill="#064e3b"
              stroke="#10b981"
              strokeWidth="3"
            />

            {/* Play Button Circle */}
            <circle cx="-65" cy="-10" r="24" fill="#10b981" />
            <polygon points="-71,-22 -71,2 -53,-10" fill="#ffffff" />

            {/* Audio Waveform Bars */}
            {[-25, -10, 5, 20, 35, 50, 65, 80].map((bx, i) => {
              const h = 18 + Math.abs(Math.sin(i * 0.9)) * 36;
              return (
                <rect
                  key={i}
                  x={bx}
                  y={-10 - h / 2}
                  width="7"
                  height={h}
                  rx="3.5"
                  fill={i < 4 ? '#34d399' : '#6ee7b7'}
                />
              );
            })}

            {/* Voice Note Timestamp & Duration */}
            <text x="-65" y="38" fontSize="14" fontWeight="800" fontFamily="'Fredoka', sans-serif" fill="#6ee7b7">
              0:14
            </text>
            <text x="35" y="38" fontSize="13" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif" fill="#a7f3d0">
              VOICE NOTE
            </text>
          </g>

          {/* External Speaker Sound Radiating Outwards to the Left */}
          {[1, 2, 3].map((arcIdx) => (
            <path
              key={arcIdx}
              d={`M -150 ${-100 - arcIdx * 30} C -220 ${-50 - arcIdx * 20} -220 ${50 + arcIdx * 20} -150 ${100 + arcIdx * 30}`}
              fill="none"
              stroke="url(#ep4AirWaveGrad)"
              strokeWidth={5 - arcIdx}
              strokeDasharray="10 8"
              opacity={1 - arcIdx * 0.25}
              filter="url(#ep4Glow)"
            />
          ))}

          {/* Label inside phone bottom */}
          <g transform="translate(0, 165)">
            <rect
              x="-95"
              y="-18"
              width="190"
              height="36"
              rx="18"
              fill="#064e3b"
              stroke="#34d399"
              strokeWidth="2"
            />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              fontSize="16"
              fontWeight="900"
              fontFamily="'Fredoka', sans-serif"
              fill="#a7f3d0"
            >
              SPEAKER HP
            </text>
          </g>
        </g>

        {/* ── C. CLEAN COMPARISON CALLOUT RIBBONS (No PPT Stacking, Positioned at Y=1260) ── */}
        {/* Left Badge: Konduksi Tulang (Di Kepala: Getar Tulang + Udara) */}
        <g transform="translate(290, 1260)">
          <rect
            x="-190"
            y="-26"
            width="380"
            height="52"
            rx="26"
            fill="#1e1808"
            stroke="#f59e0b"
            strokeWidth="2.5"
            filter="drop-shadow(0 8px 20px rgba(0,0,0,0.7))"
          />
          <text
            x="0"
            y="7"
            textAnchor="middle"
            fontSize="19"
            fontWeight="800"
            fontFamily="'Fredoka', sans-serif"
            fill="#fde047"
          >
            DI KEPALA: UDARA + TULANG
          </text>
        </g>

        {/* Right Badge: Konduksi Udara (Di Rekaman HP: Cuma Udara) */}
        <g transform="translate(790, 1260)">
          <rect
            x="-190"
            y="-26"
            width="380"
            height="52"
            rx="26"
            fill="#081c24"
            stroke="#06b6d4"
            strokeWidth="2.5"
            filter="drop-shadow(0 8px 20px rgba(0,0,0,0.7))"
          />
          <text
            x="0"
            y="7"
            textAnchor="middle"
            fontSize="19"
            fontWeight="800"
            fontFamily="'Fredoka', sans-serif"
            fill="#67e8f9"
          >
            DI REKAMAN: CUMA UDARA
          </text>
        </g>

        {/* ── 7. CHANNEL BRANDING PILL (Y=1500) ── */}
        <g transform="translate(540, 1500)">
          <rect
            x="-180"
            y="-26"
            width="360"
            height="52"
            rx="26"
            fill="rgba(255, 255, 255, 0.08)"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1.5"
          />
          <text
            x="0"
            y="8"
            textAnchor="middle"
            fontSize="26"
            fontWeight="700"
            fontFamily="'Fredoka', sans-serif"
            fill="#ffffff"
            fillOpacity="0.9"
            letterSpacing="0.5"
          >
            @tibatibapaham
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
