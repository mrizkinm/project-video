import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 2: Mitos vs Fakta di Meja Eksperimen (194 frames)
 * Upgrade Motion Polish: CameraRig impact shake saat stamp MITOS! (frame 35) & staggered props.
 */
export const Scene2_MythVsFact: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spongeScale = interpolate(frame, [0, 45], [0.9, 1.16], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const beakerPop = spring({ frame, fps, config: { damping: 10, stiffness: 180 } });
  const flaskPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 10, stiffness: 180 } });

  const stampProgress = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 8, stiffness: 220 },
  });
  const stampVisible = frame >= 35;
  const stampScaleX = interpolate(stampProgress, [0, 0.65, 1], [1.9, 0.94, 1]);
  const stampScaleY = interpolate(stampProgress, [0, 0.65, 1], [1.9, 1.06, 1]);

  const factReveal = spring({
    frame: Math.max(0, frame - 75),
    fps,
    config: { damping: 11, stiffness: 150 },
  });

  const bubbleBob = Math.sin((frame / fps) * Math.PI * 3) * 10;

  return (
    <CameraRig zoomFrom={1.03} zoomTo={1.0} startFrame={0} endFrame={194} shakeAtFrame={35} shakeIntensity={6}>
      <AbsoluteFill>
      <ParticleBackground theme="indigo" />

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <radialGradient id="mythGlow" cx="50%" cy="42%" r="45%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="540" cy="660" r="480" fill="url(#mythGlow)" />

        {/* Lab Tile Grid Background Accent */}
        <g opacity="0.14" stroke="#94a3b8" strokeWidth="2">
          <line x1="0" y1="420" x2="1080" y2="420" />
          <line x1="0" y1="600" x2="1080" y2="600" />
          <line x1="0" y1="780" x2="1080" y2="780" />
          <line x1="270" y1="300" x2="270" y2="900" />
          <line x1="540" y1="300" x2="540" y2="900" />
          <line x1="810" y1="300" x2="810" y2="900" />
        </g>

        {/* Comic Burst Lines Behind Sponge */}
        <g transform="translate(540, 610)" opacity="0.22" stroke="#facc15" strokeWidth="5" strokeLinecap="round">
          <line x1="-290" y1="-150" x2="-230" y2="-115" />
          <line x1="290" y1="-150" x2="230" y2="-115" />
          <line x1="-310" y1="120" x2="-240" y2="85" />
          <line x1="310" y1="120" x2="240" y2="85" />
        </g>

        {/* Left Lab Beaker with Water */}
        <g transform={`translate(155, 760) scale(${beakerPop})`} opacity="0.85">
          <path d="M -55 -90 L 55 -90 L 65 80 C 65 95, -65 95, -65 80 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="6" />
          <path d="M -53 -10 L 53 -10 L 60 76 C 60 88, -60 88, -60 76 Z" fill="#0284c7" opacity="0.75" />
          <line x1="-30" y1="-45" x2="-10" y2="-45" stroke="#bae6fd" strokeWidth="4" />
          <line x1="-30" y1="0" x2="-10" y2="0" stroke="#bae6fd" strokeWidth="4" />
          <line x1="-30" y1="45" x2="-10" y2="45" stroke="#bae6fd" strokeWidth="4" />
          <circle cx="10" cy={25 + bubbleBob} r="8" fill="#bae6fd" opacity="0.7" />
        </g>

        {/* Right Erlenmeyer Flask */}
        <g transform={`translate(925, 760) scale(${flaskPop})`} opacity="0.85">
          <path d="M -25 -95 L 25 -95 L 25 -35 L 70 75 C 74 90, -74 90, -70 75 L -25 -35 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="6" />
          <path d="M -38 5 L 38 5 L 64 72 C 66 82, -66 82, -64 72 Z" fill="#0ea5e9" opacity="0.7" />
          <circle cx="-12" cy={35 - bubbleBob * 0.8} r="9" fill="#e0f2fe" opacity="0.65" />
        </g>

        {/* Lab Counter Surface */}
        <rect x="60" y="845" width="960" height="22" rx="11" fill="#334155" stroke="#475569" strokeWidth="3" />

        {/* Header Pill */}
        <g transform="translate(540, 260)">
          <rect x="-230" y="-40" width="460" height="80" rx="40" fill="#1e293b" stroke="#f59e0b" strokeWidth="4" />
          <text
            x="0"
            y="12"
            textAnchor="middle"
            fill="#fde68a"
            fontSize="34"
            fontWeight="800"
            fontFamily="'Fredoka', sans-serif"
          >
            ANGGAPAN UMUM
          </text>
        </g>

        {/* Swelling Yellow Sponge Vector + Water Droplets */}
        <g transform={`translate(540, 610) scale(${spongeScale})`}>
          <rect x="-170" y="-105" width="340" height="190" rx="38" fill="#facc15" stroke="#ca8a04" strokeWidth="8" />
          <rect x="-150" y="-85" width="300" height="150" rx="28" fill="#fde047" />
          <circle cx="-95" cy="-35" r="18" fill="#ca8a04" opacity="0.45" />
          <circle cx="-15" cy="-45" r="14" fill="#ca8a04" opacity="0.45" />
          <circle cx="80" cy="-30" r="20" fill="#ca8a04" opacity="0.45" />
          <circle cx="-65" cy="28" r="15" fill="#ca8a04" opacity="0.45" />
          <circle cx="25" cy="25" r="22" fill="#ca8a04" opacity="0.45" />
          <circle cx="105" cy="35" r="13" fill="#ca8a04" opacity="0.45" />

          {/* Outward Swell Arrows */}
          <path d="M -205 0 L -245 0 M -230 -16 L -248 0 L -230 16" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M 205 0 L 245 0 M 230 -16 L 248 0 L 230 16" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" fill="none" />
          {/* Water Splash Drops */}
          <path d="M -110 -145 C -110 -145, -125 -118, -110 -110 C -95 -118, -110 -145, -110 -145 Z" fill="#38bdf8" />
          <path d="M 120 -138 C 120 -138, 106 -114, 120 -106 C 134 -114, 120 -138, 120 -138 Z" fill="#7dd3fc" />
        </g>

        {/* Red MITOS! Stamp */}
        {stampVisible && (
          <g transform={`translate(540, 610) rotate(-10) scale(${stampScaleX}, ${stampScaleY})`}>
            <rect x="-165" y="-58" width="330" height="116" rx="22" fill="#dc2626" stroke="#ffffff" strokeWidth="8" />
            <text
              x="0"
              y="20"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="62"
              fontWeight="900"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="4"
            >
              MITOS!
            </text>
          </g>
        )}

        {/* Sub-phase 2B: Real Answer Ribbon with Mini Brain Icon */}
        <g
          transform={`translate(540, ${interpolate(factReveal, [0, 1], [1180, 1050])})`}
          opacity={factReveal}
        >
          <rect x="-390" y="-92" width="780" height="184" rx="36" fill="#082f49" stroke="#38bdf8" strokeWidth="5" />
          <text
            x="0"
            y="-18"
            textAnchor="middle"
            fill="#38bdf8"
            fontSize="36"
            fontWeight="800"
            fontFamily="'Fredoka', sans-serif"
          >
            KULIT TIDAK MENGEMBANG
          </text>
          <text
            x="0"
            y="40"
            textAnchor="middle"
            fill="#e0f2fe"
            fontSize="28"
            fontWeight="700"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            Otaklah yang sengaja mengubah jarimu
          </text>
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
