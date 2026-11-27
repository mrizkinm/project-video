import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { BrainMascot } from '../../../shared/characters/BrainMascot';

export const Scene8_OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Header Stamp Pop
  const stampPop = spring({
    frame: frame - 2,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  // 2. Poll Cards Spring
  const pollSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  // 3. CTA Bar Pulse
  const ctaScale = 1 + Math.sin(frame * 0.15) * 0.03;

  return (
    <AbsoluteFill style={{ backgroundColor: '#050b14' }}>
      {/* ✨ 1. Animated Floating Particles (Cyber Theme) */}
      <ParticleBackground theme="cyber" />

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
          <filter id="ctaShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Header Stamp (Safe at Y=160) */}
        <g transform={`translate(540, 160) rotate(1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-310"
            y="-38"
            width="620"
            height="76"
            rx="28"
            fill="#082f49"
            stroke="#38bdf8"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(56, 189, 248, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#e0f2fe"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            POLL @TIBATIBAPAHAM 💬
          </text>
        </g>

        {/* 2. Character & Brain Mascot (Happy/Refreshed, Cleanly Centered in Safe Mid Zone) */}
        {/* Ground Shadows */}
        <ellipse cx="380" cy="776" rx="105" ry="13" fill="rgba(0,0,0,0.55)" filter="blur(6px)" />
        <ellipse cx="700" cy="620" rx="70" ry="12" fill="rgba(0,0,0,0.45)" filter="blur(5px)" />

        <g transform="translate(380, 540)">
          <MainCharacter
            mood="happy"
            scale={1.10}
          />
        </g>
        <g transform="translate(700, 530)">
          <BrainMascot mood="happy" scale={0.88} />
        </g>

        {/* 3. Interactive Poll Options (Centered at Y=890, safe < 1220) */}
        <g transform={`translate(540, 890) scale(${Math.max(0, pollSpring)})`}>
          {/* Option A: Mata Kanan */}
          <g transform="translate(-215, 0)">
            <rect
              x="-195"
              y="-65"
              width="390"
              height="130"
              rx="24"
              fill="#06281e"
              stroke="#10b981"
              strokeWidth="3.5"
              filter="url(#ctaShadow)"
            />
            <text x="0" y="-12" fontSize="28" fontWeight="900" fill="#6ee7b7" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              👁️ MATA KANAN
            </text>
            <text x="0" y="24" fontSize="18" fontWeight="700" fill="#a7f3d0" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Mitos: Rezeki Datang?
            </text>
          </g>

          {/* Option B: Mata Kiri */}
          <g transform="translate(215, 0)">
            <rect
              x="-195"
              y="-65"
              width="390"
              height="130"
              rx="24"
              fill="#1e1b4b"
              stroke="#818cf8"
              strokeWidth="3.5"
              filter="url(#ctaShadow)"
            />
            <text x="0" y="-12" fontSize="28" fontWeight="900" fill="#c7d2fe" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              👁️ MATA KIRI
            </text>
            <text x="0" y="24" fontSize="18" fontWeight="700" fill="#e0e7ff" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Mitos: Bakal Nangis?
            </text>
          </g>
        </g>

        {/* 4. Large CTA Comment Button (Centered at Y=1030, safe from 1220 max) */}
        <g transform={`translate(540, 1030) scale(${ctaScale})`}>
          <rect
            x="-380"
            y="-40"
            width="760"
            height="80"
            rx="40"
            fill="#e11d48"
            stroke="#fda4af"
            strokeWidth="3.5"
            filter="url(#ctaShadow)"
          />
          <text
            x="0"
            y="12"
            fontSize="26"
            fontWeight="900"
            fill="#ffffff"
            textAnchor="middle"
            letterSpacing="0.5"
            fontFamily="'Fredoka', sans-serif"
          >
            👇 TULIS DI KOMENTAR SEKARANG!
          </text>
        </g>

        {/* 5. Channel Follow Pill (Centered at Y=1140, safe < 1220) */}
        <g transform="translate(540, 1140)">
          <rect x="-260" y="-22" width="520" height="44" rx="22" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
          <text
            x="0"
            y="7"
            fontSize="18"
            fontWeight="800"
            fill="#7dd3fc"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            FOLLOW @TibaTibaPaham • TIBA-TIBA PAHAM SAINS
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
