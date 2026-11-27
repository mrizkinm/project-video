import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 4: Solusi Praktis — Aturan 10 Detik (21.5s - 31.5s | 300 frames)
 * Minim teks: mengandalkan ilustrasi 3 situasi nyata (setir mobil, laptop kerja, HP)
 * ber-crossfade halus 16 frame ke MainCharacter eureka + lingkaran napas 10 detik.
 */
export const Scene4_RealityCheckHack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const op4A = interpolate(frame, [0, 14, 134, 150], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op4B = interpolate(frame, [138, 154, 295], [0, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const c1 = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 165 } });
  const c2 = spring({ frame: frame - 24, fps, config: { damping: 12, stiffness: 165 } });
  const c3 = spring({ frame: frame - 38, fps, config: { damping: 12, stiffness: 165 } });

  const breathProgress = interpolate(frame, [154, 285], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ringCircumference = 2 * Math.PI * 122;
  const strokeDashoffset = ringCircumference * (1 - breathProgress);

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.04} startFrame={0} endFrame={295}>
      <AbsoluteFill>
        <ParticleBackground theme="emerald" />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <radialGradient id="ep12-emerald-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* === SUB-FASE 4A: 3 Situasi Nyata (Ikon Besar + Label Pendek) === */}
          <g opacity={op4A}>
            {/* Situasi 1: Berkendara */}
            <g transform={`translate(245, 620) scale(${c1})`}>
              <circle cx="0" cy="0" r="105" fill="#064e3b" fillOpacity="0.85" stroke="#34d399" strokeWidth="4" />
              <circle cx="0" cy="0" r="52" fill="none" stroke="#6ee7b7" strokeWidth="8" />
              <circle cx="0" cy="0" r="14" fill="#6ee7b7" />
              <line x1="-52" y1="0" x2="52" y2="0" stroke="#6ee7b7" strokeWidth="8" />
              <line x1="0" y1="0" x2="0" y2="52" stroke="#6ee7b7" strokeWidth="8" />
              <text x="0" y="152" textAnchor="middle" fill="#ecfdf5" fontSize="26" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                DI JALAN
              </text>
            </g>

            {/* Situasi 2: Fokus Kerja */}
            <g transform={`translate(540, 620) scale(${c2})`}>
              <circle cx="0" cy="0" r="105" fill="#064e3b" fillOpacity="0.85" stroke="#34d399" strokeWidth="4" />
              <rect x="-48" y="-32" width="96" height="58" rx="6" fill="none" stroke="#6ee7b7" strokeWidth="6" />
              <line x1="-60" y1="34" x2="60" y2="34" stroke="#6ee7b7" strokeWidth="8" strokeLinecap="round" />
              <text x="0" y="152" textAnchor="middle" fill="#ecfdf5" fontSize="26" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                FOKUS KERJA
              </text>
            </g>

            {/* Situasi 3: Kepencet Lupa */}
            <g transform={`translate(835, 620) scale(${c3})`}>
              <circle cx="0" cy="0" r="105" fill="#064e3b" fillOpacity="0.85" stroke="#34d399" strokeWidth="4" />
              <rect x="-30" y="-48" width="60" height="96" rx="10" fill="none" stroke="#6ee7b7" strokeWidth="6" />
              <circle cx="0" cy="30" r="5" fill="#6ee7b7" />
              <circle cx="24" cy="-34" r="10" fill="#facc15" />
              <text x="0" y="152" textAnchor="middle" fill="#ecfdf5" fontSize="26" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                KEPENCET LUPA
              </text>
            </g>
          </g>

          {/* === SUB-FASE 4B: MainCharacter Eureka + Ring 10 Detik === */}
          <g opacity={op4B}>
            <ellipse cx="305" cy="1195" rx="145" ry="22" fill="#020617" opacity="0.6" />
            <g transform="translate(305, 935)">
              <MainCharacter mood="eureka" scale={1.2} />
            </g>

            {/* Lingkaran Timer Napas 10 Detik */}
            <g transform="translate(745, 780)">
              <circle cx="0" cy="0" r="195" fill="url(#ep12-emerald-glow)" />
              <circle cx="0" cy="0" r="122" fill="#0f172a" fillOpacity="0.85" stroke="#065f46" strokeWidth="16" />
              <circle
                cx="0"
                cy="0"
                r="122"
                fill="none"
                stroke="#facc15"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={strokeDashoffset}
                transform="rotate(-90)"
              />
              <text x="0" y="-10" textAnchor="middle" fill="#ffffff" fontSize="44" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                10 DETIK
              </text>
              <text x="0" y="34" textAnchor="middle" fill="#6ee7b7" fontSize="24" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
                TARIK NAPAS
              </text>
            </g>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
