import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';

export const Scene6_PhoneSpeakerDissonance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampPop = spring({
    frame: frame - 6,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  const cardPop = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <ParticleBackground theme="purple" />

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
        <defs>
          <linearGradient id="eqGreen" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <linearGradient id="eqRed" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#f87171" />
          </linearGradient>
        </defs>

        {/* Single Punchy Warning Stamp at Top (Safe at Y=155) */}
        <g transform={`translate(540, 155) rotate(-2) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-260"
            y="-34"
            width="520"
            height="68"
            rx="24"
            fill="#450a0a"
            stroke="#ef4444"
            strokeWidth="3.5"
            filter="drop-shadow(0px 8px 24px rgba(239, 68, 68, 0.45))"
          />
          <text
            x="0"
            y="12"
            fontSize="28"
            fontWeight="900"
            fill="#fecaca"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            GETARAN TULANG LENYAP!
          </text>
        </g>

        {/* Comparison Equalizer Box (Elevated to y=390, height 360px, ends cleanly at y=570, well above character head) */}
        <g transform={`translate(540, 390) scale(${Math.max(0, cardPop)})`}>
          <rect
            x="-410"
            y="-180"
            width="820"
            height="360"
            rx="28"
            fill="rgba(15, 23, 42, 0.94)"
            stroke="#334155"
            strokeWidth="3.5"
            filter="drop-shadow(0px 16px 36px rgba(0,0,0,0.5))"
          />

          {/* Top Panel: Di Kepala (Udara + Tulang) */}
          <g transform="translate(0, -85)">
            <text
              x="-360"
              y="-40"
              fill="#34d399"
              fontSize="21"
              fontWeight="900"
              fontFamily="'Fredoka', sans-serif"
            >
              DI KEPALA: UDARA + TULANG (Hangat & Nge-Bass)
            </text>
            {/* Equalizer Bars: High bass on left, balanced mid/high */}
            {[-330, -260, -190, -120, -50, 20, 90, 160, 230, 300].map((bx, i) => {
              const bassBoost = i < 4 ? 28 : 0;
              const h = 30 + bassBoost + Math.sin(frame * 0.25 + i * 0.7) * 14;
              return (
                <rect
                  key={i}
                  x={bx}
                  y={50 - h}
                  width="48"
                  height={h}
                  rx="8"
                  fill="url(#eqGreen)"
                  opacity="0.9"
                />
              );
            })}
          </g>

          {/* Divider Line */}
          <line x1="-370" y1="0" x2="370" y2="0" stroke="#334155" strokeWidth="2.5" strokeDasharray="8 8" />

          {/* Bottom Panel: Di Speaker HP (Cuma Udara) */}
          <g transform="translate(0, 95)">
            <text
              x="-360"
              y="-40"
              fill="#f87171"
              fontSize="21"
              fontWeight="900"
              fontFamily="'Fredoka', sans-serif"
            >
              DI REKAMAN HP: CUMA UDARA (Cempreng & Tipis)
            </text>
            {/* Equalizer Bars: Zero bass on left, only mid/high */}
            {[-330, -260, -190, -120, -50, 20, 90, 160, 230, 300].map((bx, i) => {
              const bassCut = i < 4 ? 10 : 38;
              const h = bassCut + Math.sin(frame * 0.35 + i * 0.9) * (i < 4 ? 4 : 14);
              return (
                <rect
                  key={i}
                  x={bx}
                  y={50 - h}
                  width="48"
                  height={h}
                  rx="8"
                  fill={i < 4 ? '#475569' : 'url(#eqRed)'}
                  opacity={i < 4 ? '0.4' : '0.9'}
                />
              );
            })}
          </g>
        </g>

        {/* Floating Smartphone Playing Thin Sound */}
        <g transform="translate(240, 930)">
          <rect x="-35" y="-60" width="70" height="120" rx="14" fill="#1e293b" stroke="#64748b" strokeWidth="3.5" />
          <rect x="-28" y="-48" width="56" height="96" rx="8" fill="#0f172a" />
          <polygon points="-10,-10 -10,10 8,0" fill="#f87171" />
          {/* Thin sound waves */}
          {[1, 2, 3].map((w) => (
            <path
              key={w}
              d={`M 45 ${-18 * w} Q 68 0 45 ${18 * w}`}
              fill="none"
              stroke="#f87171"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Character Shocked at Y=960, soles at Y=1226, ground shadow at Y=1226 (Zero foot clipping) */}
        <ellipse cx="560" cy="1226" rx="115" ry="14" fill="rgba(0,0,0,0.5)" filter="blur(6px)" />
        <g transform="translate(560, 960)">
          <MainCharacter
            mood="shocked"
            scale={1.25}
            sweatDrop={true}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
