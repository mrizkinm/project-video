import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { BedBackdrop, BedForeground } from '../../HypnicJerk/components/CozyBed';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 4: Solusi Praktis (246 frames)
 * - 4A (0-120f): Stopwatch 12-tick dengan arc progress menyala + pop 15 MENIT
 * - 4B (120-246f): Camera Pan halus dari Meja HP (kiri) ke Kasur Bebas HP (kanan)
 */
export const Scene4_SolutionHack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhaseB = frame >= 120;
  const op4A = interpolate(frame, [110, 126], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op4B = interpolate(frame, [114, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const timerProgress = interpolate(frame, [0, 110], [0, 270], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const arcRadius = 188;
  const arcCircumference = 2 * Math.PI * arcRadius;
  const arcDashOffset = interpolate(frame, [0, 110], [arcCircumference, arcCircumference * 0.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const headerPop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  const phaseBSlide = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  // Phone settles onto wooden nightstand with a crisp bounce at start of 4B
  const phoneDropSpring = spring({
    frame: Math.max(0, frame - 124),
    fps,
    config: { damping: 9, stiffness: 200 },
  });
  const phoneDropY = interpolate(phoneDropSpring, [0, 1], [-120, -48]);

  return (
    <CameraRig
      zoomFrom={isPhaseB ? 1.12 : 1.0}
      zoomTo={isPhaseB ? 1.02 : 1.03}
      panXFrom={isPhaseB ? 110 : 0}
      panXTo={isPhaseB ? 0 : 0}
      startFrame={isPhaseB ? 120 : 0}
      endFrame={isPhaseB ? 210 : 120}
    >
      <AbsoluteFill>
        <ParticleBackground theme="emerald" />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <radialGradient id="ep11SolGlow" cx="50%" cy="48%" r="48%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#064e3b" stopOpacity="0" />
            </radialGradient>
            <clipPath id="ep11SolBedClip">
              <rect x="-400" y="-900" width="800" height="940" />
            </clipPath>
          </defs>

          <circle cx="540" cy="800" r="500" fill="url(#ep11SolGlow)" />

          {/* Evening Room Floor */}
          <rect x="0" y="1195" width="1080" height="45" fill="#022c22" opacity="0.85" />
          <line x1="0" y1="1195" x2="1080" y2="1195" stroke="#34d399" strokeWidth="4" opacity="0.45" />

          {/* Subtle Bedroom Window */}
          <g opacity="0.32" transform="translate(170, 560)">
            <rect x="-95" y="-110" width="190" height="220" rx="16" fill="#064e3b" stroke="#34d399" strokeWidth="6" />
            <line x1="0" y1="-110" x2="0" y2="110" stroke="#34d399" strokeWidth="5" />
            <line x1="-95" y1="0" x2="95" y2="0" stroke="#34d399" strokeWidth="5" />
          </g>

          {/* Top Solution Badge */}
          <g transform={`translate(540, 260) scale(${interpolate(headerPop, [0, 1], [0.88, 1])})`}>
            <rect x="-310" y="-44" width="620" height="88" rx="44" fill="#10b981" stroke="#ffffff" strokeWidth="5" />
            <text
              x="0"
              y="14"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="38"
              fontWeight="900"
              fontFamily="'Fredoka', sans-serif"
            >
              TRIK PUTUS KEBIASAAN
            </text>
          </g>

          {/* Sub-Phase 4A: Precision Stopwatch + Sweeping Arc Progress (Smooth Fade Out) */}
          {op4A > 0 && (
            <g transform="translate(540, 730)" opacity={op4A}>
              <rect x="-24" y="-235" width="48" height="26" rx="8" fill="#34d399" />
              <circle cx="0" cy="0" r="205" fill="#064e3b" stroke="#34d399" strokeWidth="14" />
              <circle cx="0" cy="0" r="175" fill="#022c22" />

              {/* Sweeping Yellow Progress Arc */}
              <circle
                cx="0"
                cy="0"
                r={arcRadius}
                fill="none"
                stroke="#facc15"
                strokeWidth="10"
                strokeDasharray={arcCircumference}
                strokeDashoffset={arcDashOffset}
                transform="rotate(-90)"
                opacity="0.85"
              />

              {Array.from({ length: 12 }).map((_, i) => {
                const isMajor = i % 3 === 0;
                return (
                  <line
                    key={i}
                    x1="0"
                    y1={isMajor ? -160 : -158}
                    x2="0"
                    y2={isMajor ? -136 : -146}
                    stroke={isMajor ? '#facc15' : '#6ee7b7'}
                    strokeWidth={isMajor ? 7 : 4}
                    strokeLinecap="round"
                    transform={`rotate(${i * 30})`}
                  />
                );
              })}

              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-120"
                stroke="#facc15"
                strokeWidth="12"
                strokeLinecap="round"
                transform={`rotate(${timerProgress})`}
              />
              <circle cx="0" cy="0" r="16" fill="#facc15" />

              <g transform="translate(0, 265)">
                <rect x="-150" y="-32" width="300" height="64" rx="32" fill="#facc15" />
                <text x="0" y="11" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                  15 MENIT
                </text>
              </g>

              <g transform="translate(0, 365)">
                <rect x="-320" y="-38" width="640" height="76" rx="38" fill="#0f172a" stroke="#34d399" strokeWidth="4" />
                <text x="0" y="10" textAnchor="middle" fill="#a7f3d0" fontSize="28" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
                  JATAH ME-TIME SEBELUM KASUR
                </text>
              </g>
            </g>
          )}

          {/* Sub-Phase 4B: Matching Wooden Table + Phone vs Cozy Bed + Character (Smooth Crossfade In) */}
          {op4B > 0 && (
            <g opacity={op4B * phaseBSlide}>
              <g transform="translate(115, 1045)">
                <rect x="0" y="0" width="200" height="18" rx="5" fill="#5c3317" stroke="#3e2211" strokeWidth="2" />
                <rect x="12" y="18" width="176" height="95" rx="6" fill="#2c1506" stroke="#1c0f06" strokeWidth="2.5" />
                <line x1="14" y1="62" x2="186" y2="62" stroke="#3e2211" strokeWidth="2" />
                <circle cx="100" cy="40" r="5" fill="#fbbf24" />
                <circle cx="100" cy="84" r="5" fill="#fbbf24" />
                <rect x="22" y="113" width="16" height="37" rx="3" fill="#1a0d04" />
                <rect x="162" y="113" width="16" height="37" rx="3" fill="#1a0d04" />

                {/* Smartphone Dropping Onto Table with Bounce */}
                <g transform={`translate(100, ${phoneDropY})`}>
                  <rect x="-32" y="-44" width="64" height="92" rx="12" fill="#0f172a" stroke="#f59e0b" strokeWidth="4" />
                  <rect x="-25" y="-36" width="50" height="74" rx="8" fill="#1e293b" />
                  <circle cx="0" cy="-28" r="3" fill="#020617" />
                </g>
                <text x="100" y="-115" textAnchor="middle" fill="#fde68a" fontSize="24" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
                  HP DI MEJA
                </text>
              </g>

              <line x1="405" y1="435" x2="405" y2="1175" stroke="#34d399" strokeWidth="6" strokeDasharray="16 14" />

              <g transform="translate(730, 945) scale(0.76)">
                <BedBackdrop theme="zen" />
                <g clipPath="url(#ep11SolBedClip)" transform="translate(0, 105)">
                  <MainCharacter mood="happy" scale={1.25} />
                </g>
                <BedForeground variant="waist" theme="zen" />
              </g>

              <g transform="translate(730, 560)">
                <rect x="-165" y="-32" width="330" height="64" rx="32" fill="#064e3b" stroke="#34d399" strokeWidth="4" />
                <text x="0" y="9" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
                  KASUR BEBAS HP
                </text>
              </g>
            </g>
          )}
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
