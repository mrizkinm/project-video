import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';

export const Scene2_MythVsReality: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Header stamp animation
  const stampPop = spring({
    frame: frame - 2,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  // 2. Scale rocking motion
  const scaleTilt = Math.sin(frame * 0.12) * 5;

  // 3. Red "MITOS 100%!" Comic Stamp Slam
  const stampSlam = spring({
    frame: frame - 16,
    fps,
    config: { damping: 10, stiffness: 160 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#050b14' }}>
      {/* ✨ 1. Animated Floating Particles (Titik-titik Bergerak) */}
      <ParticleBackground theme="darkblue" />

      {/* 2. Main Visual Canvas */}
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          fontFamily: "'Fredoka', 'Plus Jakarta Sans', sans-serif",
        }}
      >
        <defs>
          <linearGradient id="goldPlateGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
          <linearGradient id="rainPlateGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="50%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <radialGradient id="mythArenaGlow" cx="50%" cy="35%" r="50%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#0369a1" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#050b14" stopOpacity="0" />
          </radialGradient>
          <filter id="stampShadow2" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Dynamic Center Spotlight */}
        <circle cx="540" cy="540" r="500" fill="url(#mythArenaGlow)" />

        {/* 1. Header Stamp (Safe at Y=195) */}
        <g transform={`translate(540, 195) rotate(1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-290"
            y="-40"
            width="580"
            height="80"
            rx="30"
            fill="#082f49"
            stroke="#38bdf8"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(56, 189, 248, 0.45))"
          />
          <text
            x="0"
            y="14"
            fontSize="32"
            fontWeight="900"
            fill="#e0f2fe"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            MITOS KLASIK INDONESIA
          </text>
        </g>

        {/* ══════════════════════════════════════════════════════════════
            2. PROMINENT WEIGHING SCALE (Timbangan Mitos, 100% UNBLOCKED)
            Centered at Y=390. Base ends at Y=580.
            Plates hang at Y=510. Zero blockage!
            ══════════════════════════════════════════════════════════════ */}
        <g transform="translate(540, 390)">
          {/* Base Stand */}
          <polygon points="0,0 -35,190 35,190" fill="#1e293b" stroke="#475569" strokeWidth="4" />
          <ellipse cx="0" cy="190" rx="90" ry="24" fill="#0f172a" stroke="#475569" strokeWidth="4" />
          <circle cx="0" cy="0" r="16" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />

          {/* Rocking Crossbeam */}
          <g transform={`rotate(${scaleTilt})`}>
            <rect x="-330" y="-10" width="660" height="20" rx="10" fill="#38bdf8" stroke="#0284c7" strokeWidth="3.5" />

            {/* LEFT PAN: Mitos Sial (Air Mata / Awan Mendung) at X = -280 */}
            <g transform="translate(-280, 0)">
              <line x1="-40" y1="10" x2="-40" y2="125" stroke="#94a3b8" strokeWidth="3" />
              <line x1="40" y1="10" x2="40" y2="125" stroke="#94a3b8" strokeWidth="3" />
              {/* Bowl */}
              <ellipse cx="0" cy="125" rx="105" ry="26" fill="url(#rainPlateGrad2)" stroke="#475569" strokeWidth="3.5" />

              {/* Raincloud & Tear Prop */}
              <g transform="translate(0, 70)">
                {/* Cloud */}
                <path
                  d="M -30 10 A 18 18 0 0 1 -10 -8 A 24 24 0 0 1 20 -8 A 18 18 0 0 1 35 10 Z"
                  fill="#94a3b8"
                  stroke="#475569"
                  strokeWidth="2.5"
                />
                {/* Tear drops */}
                <path d="M -12 18 C -12 18 -18 28 -18 34 A 6 6 0 0 0 -6 34 C -6 28 -12 18 -12 18 Z" fill="#38bdf8" />
                <path d="M 12 18 C 12 18 6 28 6 34 A 6 6 0 0 0 18 34 C 18 28 12 18 12 18 Z" fill="#38bdf8" />
              </g>

              {/* Tag Label */}
              <rect x="-125" y="160" width="250" height="46" rx="23" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
              <text x="0" y="190" fontSize="22" fontWeight="900" fill="#cbd5e1" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                MATA KIRI: SIAL? 😭
              </text>
            </g>

            {/* RIGHT PAN: Mitos Rezeki (Kantong Uang / Duit) at X = 280 */}
            <g transform="translate(280, 0)">
              <line x1="-40" y1="10" x2="-40" y2="125" stroke="#facc15" strokeWidth="3" />
              <line x1="40" y1="10" x2="40" y2="125" stroke="#facc15" strokeWidth="3" />
              {/* Bowl */}
              <ellipse cx="0" cy="125" rx="105" ry="26" fill="url(#goldPlateGrad2)" stroke="#ca8a04" strokeWidth="3.5" />

              {/* Gold Money Bag Prop */}
              <g transform="translate(0, 65)">
                <path
                  d="M -22 35 C -30 35 -35 20 -28 5 C -24 -5 -12 -12 -5 -15 L 5 -15 C 12 -12 24 -5 28 5 C 35 20 30 35 22 35 Z"
                  fill="#eab308"
                  stroke="#854d0e"
                  strokeWidth="2.5"
                />
                <ellipse cx="0" cy="-14" rx="8" ry="4" fill="#ca8a04" />
                <text x="0" y="22" fontSize="24" fontWeight="900" fill="#713f12" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                  $
                </text>
              </g>

              {/* Tag Label */}
              <rect x="-130" y="160" width="260" height="46" rx="23" fill="#713f12" stroke="#eab308" strokeWidth="2.5" />
              <text x="0" y="190" fontSize="22" fontWeight="900" fill="#fef08a" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                MATA KANAN: REZEKI? 💰
              </text>
            </g>
          </g>
        </g>

        {/* ══════════════════════════════════════════════════════════════
            3. CHARACTER STANDING AT BOTTOM-LEFT (Cleanly Below Scale)
            Positioned at X=220, Y=980, Scale 1.25 with Natural Twitching Eye
            ══════════════════════════════════════════════════════════════ */}
        <ellipse cx="220" cy="1245" rx="125" ry="16" fill="rgba(0,0,0,0.55)" filter="blur(6px)" />

        <g transform="translate(220, 980)">
          <MainCharacter
            mood="confused"
            scale={1.25}
            sweatDrop={true}
            twitchingEye="right"
          />
        </g>

        {/* ══════════════════════════════════════════════════════════════
            4. RED "MITOS 100%!" COMIC STAMP SLAM & SCIENTIFIC FACT CARD
            Spacious, high-impact, fills the lower-right zone.
            ══════════════════════════════════════════════════════════════ */}
        {frame >= 16 && (
          <g transform={`translate(660, 780) scale(${Math.max(0, stampSlam)})`}>
            {/* Comic Stamp */}
            <g transform="rotate(-6)" filter="url(#stampShadow2)">
              <rect
                x="-225"
                y="-54"
                width="450"
                height="108"
                rx="26"
                fill="#dc2626"
                stroke="#ffffff"
                strokeWidth="6"
              />
              <rect
                x="-217"
                y="-46"
                width="434"
                height="92"
                rx="20"
                fill="none"
                stroke="#fca5a5"
                strokeWidth="3.5"
                strokeDasharray="12 6"
              />
              <text
                x="0"
                y="18"
                fontSize="48"
                fontWeight="900"
                fill="#ffffff"
                textAnchor="middle"
                letterSpacing="2"
                fontFamily="'Fredoka', sans-serif"
              >
                MITOS 100%! ❌
              </text>
            </g>

            {/* Scientific Fact Callout Card (Fills lower right, sits closer to captions) */}
            <g transform="translate(0, 190)">
              <rect
                x="-220"
                y="-52"
                width="440"
                height="104"
                rx="24"
                fill="#0c1e36"
                stroke="#38bdf8"
                strokeWidth="3.5"
                filter="drop-shadow(0px 10px 25px rgba(56, 189, 248, 0.35))"
              />
              <text x="0" y="-12" fontSize="23" fontWeight="900" fill="#38bdf8" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                BUKAN RAMALAN GAIB! ❌
              </text>
              <text x="0" y="24" fontSize="18" fontWeight="700" fill="#e2e8f0" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
                Murni kejang mikro serat otot mata 🔬
              </text>
            </g>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
