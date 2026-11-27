import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';

export const Scene7_Reassurance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampPop = spring({
    frame: frame - 6,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  const bubbleLeftPop = spring({
    frame: frame - 12,
    fps,
    config: { damping: 11, stiffness: 130 },
  });

  const bubbleRightPop = spring({
    frame: frame - 18,
    fps,
    config: { damping: 11, stiffness: 130 },
  });

  return (
    <AbsoluteFill>
      <ParticleBackground theme="emerald" />

      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 10,
          fontFamily: "'Fredoka', 'Plus Jakarta Sans', sans-serif",
        }}
      >
        {/* Single Reassurance Stamp at Top */}
        <g transform={`translate(540, 230) rotate(1.5) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-280"
            y="-38"
            width="560"
            height="76"
            rx="28"
            fill="#064e3b"
            stroke="#34d399"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(52, 211, 153, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="28"
            fontWeight="900"
            fill="#a7f3d0"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            SEMUA TEMANMU UDAH BIASA! 😊
          </text>
        </g>

        {/* Left Speech Bubble from Friends */}
        <g transform={`translate(280, 560) scale(${Math.max(0, bubbleLeftPop)})`}>
          <rect
            x="-175"
            y="-42"
            width="350"
            height="84"
            rx="26"
            fill="#0f172a"
            stroke="#34d399"
            strokeWidth="3.5"
            filter="drop-shadow(0px 8px 20px rgba(0,0,0,0.4))"
          />
          <text
            x="0"
            y="12"
            fill="#dcfce7"
            fontSize="24"
            fontWeight="800"
            textAnchor="middle"
            fontFamily="'Fredoka', sans-serif"
          >
            "Suaramu biasa aja kok! 👍"
          </text>
        </g>

        {/* Right Speech Bubble from Friends */}
        <g transform={`translate(800, 700) scale(${Math.max(0, bubbleRightPop)})`}>
          <rect
            x="-160"
            y="-42"
            width="320"
            height="84"
            rx="26"
            fill="#0f172a"
            stroke="#10b981"
            strokeWidth="3.5"
            filter="drop-shadow(0px 8px 20px rgba(0,0,0,0.4))"
          />
          <text
            x="0"
            y="12"
            fill="#dcfce7"
            fontSize="24"
            fontWeight="800"
            textAnchor="middle"
            fontFamily="'Fredoka', sans-serif"
          >
            "Keren kok bro! 😎"
          </text>
        </g>

        {/* Floating Animated Emoji Badges from Friends */}
        {/* 1. Thumbs Up Badge (Left) */}
        <g transform={`translate(180, ${900 + Math.sin(frame * 0.15) * 8})`}>
          <circle cx="0" cy="0" r="38" fill="#064e3b" stroke="#34d399" strokeWidth="3" filter="drop-shadow(0px 6px 16px rgba(0,0,0,0.3))" />
          <text x="0" y="12" fontSize="34" textAnchor="middle">👍</text>
        </g>

        {/* 2. Heart Love Badge (Right) */}
        <g transform={`translate(900, ${880 + Math.sin(frame * 0.15 + 1.5) * 8})`}>
          <circle cx="0" cy="0" r="38" fill="#4c0519" stroke="#fb7185" strokeWidth="3" filter="drop-shadow(0px 6px 16px rgba(0,0,0,0.3))" />
          <text x="0" y="11" fontSize="32" textAnchor="middle">❤️</text>
        </g>

        {/* 3. Star Sparkles (Top Left) */}
        <g transform={`translate(140, ${680 + Math.sin(frame * 0.18 + 0.8) * 10})`}>
          <circle cx="0" cy="0" r="30" fill="#422006" stroke="#facc15" strokeWidth="2.5" />
          <text x="0" y="10" fontSize="26" textAnchor="middle">✨</text>
        </g>

        {/* 4. Fire / Cheering Badge (Bottom Right) */}
        <g transform={`translate(910, ${1040 + Math.sin(frame * 0.17 + 2.2) * 8})`}>
          <circle cx="0" cy="0" r="34" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="0" y="11" fontSize="28" textAnchor="middle">🔥</text>
        </g>

        {/* Central Character Happy & Relieved (Safe at Y=960, soles at Y=1237, zero caption overlap) */}
        <ellipse cx="540" cy="1237" rx="125" ry="15" fill="rgba(0,0,0,0.45)" filter="blur(6px)" />
        <g transform="translate(540, 960)">
          <MainCharacter
            mood="happy"
            scale={1.30}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
