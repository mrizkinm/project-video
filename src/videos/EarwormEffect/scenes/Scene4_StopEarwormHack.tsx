import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 4: Solusi Menghentikan Earworm (21.5s - 31.5s | 300 frames)
 * Layout berbeda dari Ep 12:
 * 4A: MainCharacter langsung berinteraksi mengunyah permen karet (gelembung gum) di tengah-kanan.
 * 4B: Crossfade 16f ke Player Lagu Penuh 100% + Centang Selesai.
 */
export const Scene4_StopEarwormHack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const op4A = interpolate(frame, [0, 14, 124, 140], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op4B = interpolate(frame, [128, 144, 242], [0, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const chewPhase = Math.sin((frame / fps) * Math.PI * 3.5);
  const gumRadius = interpolate(chewPhase, [-1, 1], [16, 46]);
  const jawSquash = interpolate(chewPhase, [-1, 1], [1.0, 0.96]);
  const songFill = interpolate(frame, [144, 222], [0.7, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const checkSpring = spring({ frame: frame - 208, fps, config: { damping: 10, stiffness: 180 } });

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.04} startFrame={0} endFrame={242}>
      <AbsoluteFill>
        <ParticleBackground theme="emerald" />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <radialGradient id="ep13-gum-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* === SUB-FASE 4A: Mulut Karakter Mengunyah & Meniup Permen Karet === */}
          <g opacity={op4A}>
            <ellipse cx="340" cy="1175" rx="145" ry="22" fill="#020617" opacity="0.6" />
            <g transform={`translate(340, 915) scale(1, ${jawSquash})`}>
              <MainCharacter mood="happy" scale={1.25} />
            </g>

            {/* Gelembung Permen Karet Menempel & Mengembang Langsung dari Mulut Karakter */}
            <g transform="translate(362, 725)">
              <circle cx="0" cy="0" r={gumRadius * 1.4} fill="url(#ep13-gum-glow)" />
              <circle
                cx={gumRadius * 0.45}
                cy="0"
                r={gumRadius}
                fill="#ec4899"
                fillOpacity="0.92"
                stroke="#fbcfe8"
                strokeWidth="4"
              />
              <ellipse
                cx={gumRadius * 0.45 - gumRadius * 0.3}
                cy={-gumRadius * 0.3}
                rx={gumRadius * 0.25}
                ry={gumRadius * 0.13}
                fill="#ffffff"
                opacity="0.55"
                transform={`rotate(-30 ${gumRadius * 0.45 - gumRadius * 0.3} ${-gumRadius * 0.3})`}
              />
            </g>

            {/* Bungkus Permen Karet + Label di Kanan */}
            <g transform="translate(765, 745)">
              <rect x="-85" y="-65" width="170" height="92" rx="18" fill="#ec4899" stroke="#fbcfe8" strokeWidth="4" />
              <rect x="-54" y="25" width="108" height="62" rx="12" fill="#f9a8d4" />
              <text x="0" y="-10" textAnchor="middle" fill="#ffffff" fontSize="32" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                GUM
              </text>
              <text x="0" y="150" textAnchor="middle" fill="#fbcfe8" fontSize="32" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                KUNYAH PERMEN KARET
              </text>
            </g>
          </g>

          {/* === SUB-FASE 4B: Pemutar Lagu Penuh 100% Sampai Habis === */}
          <g opacity={op4B} transform="translate(540, 740)">
            {/* Kartu Pemutar Musik */}
            <rect x="-360" y="-210" width="720" height="390" rx="44" fill="#064e3b" fillOpacity="0.9" stroke="#34d399" strokeWidth="4" />
            <polygon points="-35,-125 -35,-15 55,-70" fill="#facc15" />

            {/* Progress Bar 70% -> 100% */}
            <rect x="-280" y="35" width="560" height="34" rx="17" fill="#0f172a" stroke="#6ee7b7" strokeWidth="3" />
            <rect x="-274" y="41" width={548 * songFill} height="22" rx="11" fill="#34d399" />

            <text x="0" y="130" textAnchor="middle" fill="#ecfdf5" fontSize="34" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              PUTAR SAMPAI 100% HABIS
            </text>

            {/* Centang Hijau Saat Tamat */}
            <g transform={`translate(245, -135) scale(${checkSpring})`} opacity={checkSpring}>
              <circle cx="0" cy="0" r="42" fill="#22c55e" stroke="#ffffff" strokeWidth="4" />
              <path d="M -18 2 L -4 16 L 20 -12" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
