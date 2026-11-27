import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';

/**
 * Episode 5 Cover — "Contagious Yawning"
 * "Kenapa Nguap Itu Bisa Nular?" (Mirror Neurons & Empathy)
 * 
 * Standar Aturan GEMINI.md (Terupdate):
 * - Anti-PPT Base: Ilustrasi vektor organik menyatu kanvas atmosferik, tanpa kartu slide kaku
 * - Siluet Anatomi Akurat: Lekukan dahi, hidung, mulut menguap lebar, dagu, dan kranium bergaya Kurzgesagt & Vox
 * - Padding atas lapang (Hook mulai Y ≈ 375px)
 * - Skala Teks Mobile-First Legibility:
 *   - Judul Hook: Fredoka Bold raksasa 48px & 94px
 *   - Sub-pill: 24px tebal
 *   - Ribbon Komparasi: 22px tebal (mudah dibaca di thumbnail kecil HP)
 *   - Tag Saluran: 26px
 * - Zero raw emojis, 100% tipografi & ikon vektor SVG presisi
 */
export const ContagiousYawningCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#090514', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES (Purple / Mystery Atmosphere) ── */}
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

          {/* Atmospheric Radial Glows */}
          <radialGradient id="ep5YawnGlowLeft" cx="30%" cy="50%" r="45%">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#831843" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#090514" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ep5YawnGlowRight" cx="70%" cy="50%" r="45%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
            <stop offset="65%" stopColor="#78350f" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#090514" stopOpacity="0" />
          </radialGradient>

          {/* Gradients for Brain & Stage Rim */}
          <linearGradient id="ep5BrainPink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="60%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#be185d" />
          </linearGradient>

          <linearGradient id="ep5BrainGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="60%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          <linearGradient id="ep5StageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="50%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>

          <linearGradient id="ep5WaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="50%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>

          {/* Filters */}
          <filter id="ep5Glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── 3. ATMOSPHERIC AURAS (Left: Pink Yawn Origin, Right: Gold Yawn Reflex) ── */}
        <circle cx="300" cy="910" r="460" fill="url(#ep5YawnGlowLeft)" />
        <circle cx="780" cy="910" r="460" fill="url(#ep5YawnGlowRight)" />

        {/* ── 4. GROUNDED STAGE HORIZON FLOOR (Y=1350) ── */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#06030e"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#ep5StageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* ── 5. TOP HOOK TITLE WITH GENEROUS TOP PADDING (Safe Y=375-575) ── */}
        {/* Line 1: Accent Question (Warm Yellow) */}
        <text
          x="540"
          y="375"
          textAnchor="middle"
          fontSize="48"
          fontWeight="900"
          fontFamily="'Fredoka', sans-serif"
          fill="#facc15"
          filter="drop-shadow(0 4px 12px rgba(250, 204, 21, 0.45))"
          letterSpacing="1.5"
        >
          LIHAT ORANG NGUAP...
        </text>

        {/* Line 2: Giant Hook (Pure White + Shadow) */}
        <text
          x="540"
          y="475"
          textAnchor="middle"
          fontSize="94"
          fontWeight="900"
          fontFamily="'Fredoka', sans-serif"
          fill="#ffffff"
          filter="drop-shadow(0 8px 24px rgba(0, 0, 0, 0.9))"
          letterSpacing="-1"
        >
          KOK IKUTAN NGUAP?!
        </text>

        {/* Sub-hook Capsule Ribbon (24px font size for high mobile legibility) */}
        <g transform="translate(540, 545)">
          <rect
            x="-270"
            y="-24"
            width="540"
            height="48"
            rx="24"
            fill="rgba(30, 15, 45, 0.9)"
            stroke="#c084fc"
            strokeWidth="2.5"
            filter="drop-shadow(0 6px 16px rgba(0,0,0,0.5))"
          />
          <text
            x="0"
            y="8"
            textAnchor="middle"
            fontSize="24"
            fontWeight="700"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fill="#f3e8ff"
          >
            Misteri Neuron Cermin &amp; Empati Otak
          </text>
        </g>

        {/* ── 6. ORGANIC HERO VISUAL: DUAL SAGITTAL YAWNING PROFILES (Y=620 - 1310) ── */}

        {/* ── A. LEFT CHARACTER: YAWNING HUMAN PROFILE (Facing Right towards center) ── */}
        <g transform="translate(290, 910)">
          {/* Anatomical Head Profile Facing Right with Stretched Yawning Jaw */}
          <path
            d="M -120 -240
               C -40 -240 20 -190 40 -115
               C 45 -95 45 -80 50 -65
               C 58 -50 72 -35 85 -20
               C 90 -10 82 -2 62 4
               C 60 12 58 18 50 25
               C 35 38 10 48 -15 50
               C -35 52 -55 60 -65 80
               C -75 110 -65 145 -35 170
               C 10 190 35 185 55 175
               C 62 185 60 205 45 220
               C 25 240 -15 255 -55 270
               C -60 275 -70 280 -80 290
               L -180 290
               C -185 240 -190 185 -195 135
               C -210 65 -215 -5 -205 -85
               C -195 -165 -180 -240 -120 -240 Z"
            fill="rgba(24, 12, 38, 0.95)"
            stroke="#ec4899"
            strokeWidth="4.5"
            filter="drop-shadow(0 16px 36px rgba(0,0,0,0.8))"
          />

          {/* Cranium Vault & Glowing Brain with Mirror Neurons */}
          <g transform="translate(-80, -90)">
            <ellipse cx="0" cy="0" rx="75" ry="65" fill="#1e102a" stroke="#ec4899" strokeWidth="3" opacity="0.8" />
            <path
              d="M -50 10 C -70 -35 -15 -60 10 -40 C 40 -60 70 -35 55 10 C 70 45 20 55 -5 35 C -30 55 -70 45 -50 10 Z"
              fill="url(#ep5BrainPink)"
              opacity="0.85"
            />
            {/* Mirror Neuron Nodes & Synaptic Links */}
            {[-20, 5, 30].map((nx, ni) => (
              <g key={ni} transform={`translate(${nx}, ${ni === 1 ? -12 : 8})`}>
                <circle cx="0" cy="0" r="6" fill="#ffffff" filter="url(#ep5Glow)" />
                <circle cx="0" cy="0" r="12" fill="#f472b6" opacity="0.5" />
              </g>
            ))}
            <path d="M -20 8 L 5 -12 L 30 8" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="4 3" />
          </g>

          {/* Closed Sleepy Yawn Eye (^ arc) */}
          <path
            d="M -15 -55 Q 0 -75 15 -55"
            fill="none"
            stroke="#fbcfe8"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Eyebrow raised */}
          <path
            d="M -20 -85 Q 0 -100 20 -85"
            fill="none"
            stroke="#f472b6"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Watery Tear Droplet at eye */}
          <ellipse cx="22" cy="-45" rx="6" ry="10" fill="#38bdf8" filter="url(#ep5Glow)" />

          {/* Deep Yawn Oral Cavity (Mouth Stretched Wide Open) */}
          <g transform="translate(10, 110)">
            <ellipse cx="0" cy="0" rx="48" ry="42" fill="#090514" stroke="#f472b6" strokeWidth="4.5" />
            {/* Stretched tongue */}
            <path d="M -28 15 Q 0 5 28 15 Q 0 35 -28 15 Z" fill="#fb7185" />
            {/* Uvula */}
            <circle cx="0" cy="-22" r="6" fill="#f43f5e" />
          </g>

          {/* Yawn Breath Ripple Waves towards center */}
          {[1, 2, 3].map((wIdx) => (
            <path
              key={wIdx}
              d={`M ${55 + wIdx * 25} ${70 - wIdx * 12} Q ${85 + wIdx * 30} 110 ${55 + wIdx * 25} ${150 + wIdx * 12}`}
              fill="none"
              stroke="#ec4899"
              strokeWidth={4 - wIdx * 0.8}
              strokeDasharray="8 6"
              opacity={1 - wIdx * 0.25}
              filter="url(#ep5Glow)"
            />
          ))}

          {/* Floating Zzz */}
          <text x="-160" y="-140" fontSize="34" fontWeight="900" fontFamily="'Fredoka', sans-serif" fill="#f472b6" opacity="0.8">
            Z
          </text>
          <text x="-190" y="-170" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif" fill="#c084fc" opacity="0.6">
            z
          </text>
        </g>

        {/* ── B. CENTER CONTAGION BRIDGE: SYNAPTIC RESONANCE WAVES (X=540, Y=910) ── */}
        <g transform="translate(540, 910)">
          {/* Hypnotic Empathy Shockwaves connecting left to right */}
          {[0, 1, 2].map((sIdx) => (
            <path
              key={sIdx}
              d={`M -80 ${-70 + sIdx * 65} Q 0 ${-45 + sIdx * 45} 80 ${-70 + sIdx * 65}`}
              fill="none"
              stroke="url(#ep5WaveGrad)"
              strokeWidth="4"
              strokeDasharray="10 8"
              opacity={0.85 - sIdx * 0.2}
              filter="url(#ep5Glow)"
            />
          ))}

          {/* Central Mirror Neuron Icon Badge */}
          <g transform="translate(0, -10)">
            <circle cx="0" cy="0" r="44" fill="#1e102a" stroke="#c084fc" strokeWidth="3" filter="url(#ep5Glow)" />
            {/* Mirror / Lightning Synapse Icon */}
            <polygon points="-8,-20 14,-2 2,2 10,20 -14,2 -2,-2" fill="#facc15" />
            <text
              x="0"
              y="66"
              textAnchor="middle"
              fontSize="20"
              fontWeight="900"
              fontFamily="'Fredoka', sans-serif"
              fill="#fde047"
              letterSpacing="0.5"
            >
              IKUTAN!
            </text>
          </g>
        </g>

        {/* ── C. RIGHT CHARACTER: CONTAGIOUSLY YAWNING PROFILE (Facing Left towards center) ── */}
        <g transform="translate(790, 910)">
          {/* Anatomical Head Profile Facing Left with Stretched Yawning Jaw */}
          <path
            d="M 120 -240
               C 40 -240 -20 -190 -40 -115
               C -45 -95 -45 -80 -50 -65
               C -58 -50 -72 -35 -85 -20
               C -90 -10 -82 -2 -62 4
               C -60 12 -58 18 -50 25
               C -35 38 -10 48 15 50
               C 35 52 55 60 65 80
               C 75 110 65 145 35 170
               C -10 190 -35 185 -55 175
               C -62 185 -60 205 -45 220
               C -25 240 15 255 55 270
               C 60 275 70 280 80 290
               L 180 290
               C 185 240 190 185 195 135
               C 210 65 215 -5 205 -85
               C 195 -165 180 -240 120 -240 Z"
            fill="rgba(30, 20, 10, 0.95)"
            stroke="#f59e0b"
            strokeWidth="4.5"
            filter="drop-shadow(0 16px 36px rgba(0,0,0,0.8))"
          />

          {/* Cranium Vault & Glowing Brain Responding Synchronously */}
          <g transform="translate(80, -90)">
            <ellipse cx="0" cy="0" rx="75" ry="65" fill="#241405" stroke="#f59e0b" strokeWidth="3" opacity="0.8" />
            <path
              d="M 50 10 C 70 -35 15 -60 -10 -40 C -40 -60 -70 -35 -55 10 C -70 45 -20 55 5 35 C 30 55 70 45 50 10 Z"
              fill="url(#ep5BrainGold)"
              opacity="0.85"
            />
            {/* Mirror Neuron Nodes Lighting Up */}
            {[20, -5, -30].map((nx, ni) => (
              <g key={ni} transform={`translate(${nx}, ${ni === 1 ? -12 : 8})`}>
                <circle cx="0" cy="0" r="6" fill="#ffffff" filter="url(#ep5Glow)" />
                <circle cx="0" cy="0" r="12" fill="#facc15" opacity="0.5" />
              </g>
            ))}
            <path d="M 20 8 L -5 -12 L -30 8" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="4 3" />
          </g>

          {/* Closed Sleepy Yawn Eye Right (^ arc) */}
          <path
            d="M 15 -55 Q 0 -75 -15 -55"
            fill="none"
            stroke="#fef08a"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Eyebrow raised */}
          <path
            d="M 20 -85 Q 0 -100 -20 -85"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Watery Tear Droplet at eye */}
          <ellipse cx="-22" cy="-45" rx="6" ry="10" fill="#38bdf8" filter="url(#ep5Glow)" />

          {/* Deep Yawn Oral Cavity (Stretched Involuntarily) */}
          <g transform="translate(-10, 110)">
            <ellipse cx="0" cy="0" rx="48" ry="42" fill="#090514" stroke="#facc15" strokeWidth="4.5" />
            <path d="M -28 15 Q 0 5 28 15 Q 0 35 -28 15 Z" fill="#fb7185" />
            <circle cx="0" cy="-22" r="6" fill="#f43f5e" />
          </g>

          {/* Floating Zzz */}
          <text x="140" y="-140" fontSize="34" fontWeight="900" fontFamily="'Fredoka', sans-serif" fill="#facc15" opacity="0.8">
            Z
          </text>
          <text x="170" y="-170" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif" fill="#fde047" opacity="0.6">
            z
          </text>
        </g>

        {/* ── D. SCIENTIFIC CALLOUT RIBBONS (No PPT Stacking, Min 22px Font Size for Thumbnail Legibility) ── */}
        {/* Left Ribbon: Neuron Cermin Tertular */}
        <g transform="translate(290, 1260)">
          <rect
            x="-195"
            y="-26"
            width="390"
            height="52"
            rx="26"
            fill="#260b2b"
            stroke="#ec4899"
            strokeWidth="2.5"
            filter="drop-shadow(0 8px 20px rgba(0,0,0,0.7))"
          />
          <text
            x="0"
            y="7"
            textAnchor="middle"
            fontSize="22"
            fontWeight="900"
            fontFamily="'Fredoka', sans-serif"
            fill="#fbcfe8"
          >
            NEURON CERMIN: TERTULAR
          </text>
        </g>

        {/* Right Ribbon: Radar Empati Otomatis */}
        <g transform="translate(790, 1260)">
          <rect
            x="-195"
            y="-26"
            width="390"
            height="52"
            rx="26"
            fill="#261706"
            stroke="#f59e0b"
            strokeWidth="2.5"
            filter="drop-shadow(0 8px 20px rgba(0,0,0,0.7))"
          />
          <text
            x="0"
            y="7"
            textAnchor="middle"
            fontSize="22"
            fontWeight="900"
            fontFamily="'Fredoka', sans-serif"
            fill="#fef08a"
          >
            RADAR EMPATI: OTOMATIS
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
