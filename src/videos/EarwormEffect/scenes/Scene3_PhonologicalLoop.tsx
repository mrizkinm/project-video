import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 3: Mekanisme Otak — Anatomi Siluet Kepala + Auditory Cortex (9.0s - 21.5s | 375 frames)
 * Layout berbeda dari Ep 12: Siluet kepala manusia tampak samping penuh di tengah
 * (bukan BrainMascot di atas), dengan sinyal telinga -> Auditory Cortex -> Progress Bar 70%.
 */
export const Scene3_PhonologicalLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const op3A = interpolate(frame, [0, 14, 108, 124], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op3B = interpolate(frame, [112, 128, 268], [0, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const signalDraw = interpolate(frame, [10, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cortexPulse = interpolate(Math.sin((frame / fps) * Math.PI * 4), [-1, 1], [0.92, 1.12]);
  const barJitter = Math.sin((frame / fps) * Math.PI * 10) * 3;

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.06} startFrame={0} endFrame={268}>
      <AbsoluteFill>
        <ParticleBackground theme="rose" />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <radialGradient id="ep13-cortex-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fb7185" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Siluet Kepala Tampak Samping (Anatomi Organik) */}
          <g transform="translate(540, 620)">
            <path
              d="M -170 250 L -170 150 C -225 130 -240 20 -225 -90 C -205 -245 -70 -310 70 -295 C 205 -280 265 -165 250 -45 L 275 15 L 245 40 L 245 95 C 245 135 205 155 155 155 L 130 250 Z"
              fill="#1e293b"
              stroke="#fb7185"
              strokeWidth="4.5"
            />

            {/* Otak di Dalam Cranium */}
            <path
              d="M -140 -40 C -155 -160 -45 -235 75 -220 C 175 -205 215 -115 185 -35 C 165 15 100 20 55 5 L -95 5 C -125 5 -135 -15 -140 -40 Z"
              fill="#334155"
              stroke="#64748b"
              strokeWidth="3"
            />

            {/* === SUB-FASE 3A: Jalur Suara Telinga -> Auditory Cortex (Phonological Loop) === */}
            <g opacity={op3A}>
              {/* Telinga Luar */}
              <circle cx="-115" cy="35" r="28" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
              {/* Jalur Sinyal Menyala */}
              <path
                d="M -115 35 Q -60 -90 25 -105 Q 115 -115 95 -45 Q 75 5 -115 35"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="7"
                strokeDasharray="620"
                strokeDashoffset={620 * (1 - signalDraw)}
                strokeLinecap="round"
              />
              <circle cx="25" cy="-105" r={42 * cortexPulse} fill="url(#ep13-cortex-glow)" />
              <circle cx="25" cy="-105" r="24" fill="#38bdf8" stroke="#ffffff" strokeWidth="3" />
            </g>

            {/* === SUB-FASE 3B: Zeigarnik Effect (Progress Bar 70% Terputus) === */}
            <g opacity={op3B}>
              <circle cx="25" cy="-105" r={68 * cortexPulse} fill="url(#ep13-cortex-glow)" />
              <circle cx="25" cy="-105" r="32" fill="#ef4444" stroke="#fecaca" strokeWidth="4" />
            </g>
          </g>

          {/* Panel Bawah: Label 3A vs Progress Bar 3B */}
          <g opacity={op3A} transform="translate(540, 1060)">
            <rect x="-280" y="-40" width="560" height="80" rx="40" fill="#0f172a" fillOpacity="0.9" stroke="#38bdf8" strokeWidth="3" />
            <text x="0" y="12" textAnchor="middle" fill="#e0f2fe" fontSize="32" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              PHONOLOGICAL LOOP
            </text>
          </g>

          <g opacity={op3B} transform={`translate(${540 + barJitter}, 1055)`}>
            <rect x="-320" y="-42" width="640" height="84" rx="42" fill="#0f172a" stroke="#475569" strokeWidth="4" />
            <rect x="-306" y="-28" width="430" height="56" rx="28" fill="#ef4444" />
            <line x1="124" y1="-55" x2="124" y2="55" stroke="#facc15" strokeWidth="6" strokeDasharray="10 8" />
            <text x="-90" y="10" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              70% TERPUTUS!
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
