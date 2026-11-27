import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ModernLoungeBackground } from '../../../shared/environments/ModernLoungeBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';

export const Scene1_TwitchingHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Header stamp animation
  const stampPop = spring({
    frame: frame - 2,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  // 2. High-frequency eye twitch jitter (Eyelid Myokymia twitch pulse)
  const isTwitching = frame % 18 < 12;
  const twitchOffset = isTwitching ? Math.sin(frame * 1.8) * 3.5 : 0;
  const sparkScale = isTwitching ? 1 + Math.sin(frame * 2.2) * 0.3 : 0;

  // 3. Screen glow flicker from smartphone
  const screenGlow = 0.52 + Math.sin(frame * 0.25) * 0.1;

  return (
    <AbsoluteFill style={{ backgroundColor: '#070d18' }}>
      {/* 🛋️ 1. Modern Lounge / Living Room Background (No CozyBedroom, No ParticleBackground) */}
      <ModernLoungeBackground showSofa={true} />

      {/* 📱 2. Foreground Interactive SVG */}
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
          <radialGradient id="screenAmbientGlowLounge" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity={screenGlow * 0.55} />
            <stop offset="45%" stopColor="#0284c7" stopOpacity={screenGlow * 0.2} />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>
          <filter id="electricGlowLounge" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Focused Screen Glow around Phone & Face (Does NOT contaminate floor/sofa shadows) */}
        <circle cx="610" cy="820" r="180" fill="url(#screenAmbientGlowLounge)" />

        {/* 1. Header Stamp (Safe at Y=180) */}
        <g transform={`translate(540, 180) rotate(1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-280"
            y="-40"
            width="560"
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
            KEDUTAN TIBA-TIBA! ⚡
          </text>
        </g>

        {/* 2. Character Lounging with Phone (Centered at 540, 895, Scale 1.55 - Feet firmly grounded on rug at Y = 1225) */}
        <g transform="translate(540, 895)">
          {/* Sneaker Ground Contact Shadows directly beneath rubber soles */}
          <ellipse cx="-51" cy="331" rx="46" ry="8" fill="#020617" opacity="0.95" />
          <ellipse cx="65" cy="331" rx="48" ry="8" fill="#020617" opacity="0.95" />
          <ellipse cx="7" cy="330" rx="120" ry="14" fill="#020617" opacity="0.75" />

          <MainCharacter
            mood="confused"
            scale={1.55}
            holdingItem="phone"
            sweatDrop={true}
            twitchingEye="right"
          />
        </g>

        {/* 3. Comic Action Accent Box: "ZRRTT! ⚡" near face (Safe at Y=630, X=750) */}
        <g transform={`translate(740, 630) rotate(6) scale(${1 + Math.sin(frame * 0.4) * 0.05})`}>
          <rect
            x="-95"
            y="-32"
            width="190"
            height="64"
            rx="24"
            fill="#0f172a"
            stroke="#facc15"
            strokeWidth="3.5"
            filter="drop-shadow(0px 6px 18px rgba(250, 204, 21, 0.55))"
          />
          <text
            x="0"
            y="12"
            fontSize="28"
            fontWeight="900"
            fill="#facc15"
            textAnchor="middle"
            letterSpacing="1.5"
            fontFamily="'Fredoka', sans-serif"
          >
            ZRRTT! ⚡
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
