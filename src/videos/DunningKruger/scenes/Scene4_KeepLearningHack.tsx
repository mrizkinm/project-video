import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 4: Solusi Praktis — Perpustakaan Terang & Meja Belajar (21.5s - 31.5s | 300 frames)
 * Tanpa ParticleBackground: Ruangan perpustakaan/belajar yang kini menyala hangat.
 * 4A: Papan tulis besar dengan kurva naik stabil menuju "AHLI SEBENARNYA" + tumpukan buku di meja.
 * 4B: Crossfade 16f ke MainCharacter (happy) + BrainMascot + buku terbuka ("TERUS BELAJAR").
 */
export const Scene4_KeepLearningHack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const op4A = interpolate(frame, [0, 14, 88, 104], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op4B = interpolate(frame, [92, 108, 196], [0, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const climbProgress = interpolate(frame, [10, 82], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeSpring = spring({ frame: frame - 115, fps, config: { damping: 12, stiffness: 165 } });

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.04} startFrame={0} endFrame={196}>
      <AbsoluteFill style={{ backgroundColor: '#0c241d' }}>
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <linearGradient id="ep14-study-wall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0d2b22" />
              <stop offset="100%" stopColor="#133d30" />
            </linearGradient>
            <linearGradient id="ep14-study-floor" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b2618" />
              <stop offset="100%" stopColor="#1a1009" />
            </linearGradient>
            <radialGradient id="ep14-study-lamp" cx="50%" cy="20%" r="60%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0d2b22" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* === REAL WARMLY LIT LIBRARY / STUDY ROOM === */}
          <rect x="0" y="0" width="1080" height="1180" fill="url(#ep14-study-wall)" />
          <rect x="0" y="1180" width="1080" height="740" fill="url(#ep14-study-floor)" />
          <line x1="0" y1="1180" x2="1080" y2="1180" stroke="#5c3a28" strokeWidth="5" />

          {/* Lampu Gantung Hangat Ruangan */}
          <circle cx="540" cy="360" r="460" fill="url(#ep14-study-lamp)" />
          <line x1="540" y1="0" x2="540" y2="220" stroke="#94a3b8" strokeWidth="4" />
          <path d="M 480 260 L 600 260 L 575 220 L 505 220 Z" fill="#f59e0b" />

          {/* Rak Buku Terang di Samping Kiri & Kanan */}
          {[35, 865].map((rx, idx) => (
            <g key={idx} transform={`translate(${rx}, 320)`} opacity="0.5">
              <rect x="0" y="0" width="180" height="860" fill="#1e120a" stroke="#451a03" strokeWidth="5" />
              {[180, 380, 580, 760].map((sy, sIdx) => (
                <g key={sIdx}>
                  <rect x="6" y={sy} width="168" height="12" fill="#451a03" />
                  <rect x="18" y={sy - 68} width="24" height="68" rx="3" fill="#34d399" />
                  <rect x="46" y={sy - 80} width="26" height="80" rx="3" fill="#facc15" />
                  <rect x="76" y={sy - 62} width="22" height="62" rx="3" fill="#38bdf8" />
                  <rect x="104" y={sy - 74} width="26" height="74" rx="3" fill="#fb923c" />
                </g>
              ))}
            </g>
          ))}

          {/* === SUB-FASE 4A: Papan Tulis Kurva Naik Menuju Ahli Sebenarnya === */}
          <g opacity={op4A}>
            <rect x="140" y="340" width="800" height="540" rx="18" fill="#064e3b" stroke="#92400e" strokeWidth="14" />
            <line x1="210" y1="790" x2="870" y2="790" stroke="#6ee7b7" strokeWidth="4" opacity="0.6" />
            <path
              d="M 225 750 C 350 750 510 590 835 435"
              fill="none"
              stroke="#34d399"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="850"
              strokeDashoffset={850 * (1 - climbProgress)}
            />
            <circle cx="835" cy="435" r="22" fill="#facc15" stroke="#ffffff" strokeWidth="4" />
            <text x="690" y="398" textAnchor="middle" fill="#6ee7b7" fontSize="30" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              AHLI SEBENARNYA
            </text>

            {/* Meja Belajar + Tumpukan Buku di Bawah Papan Tulis */}
            <g transform="translate(290, 960)">
              <rect x="0" y="0" width="500" height="24" rx="6" fill="#78350f" />
              <rect x="35" y="24" width="22" height="196" fill="#451a03" />
              <rect x="443" y="24" width="22" height="196" fill="#451a03" />
              <rect x="75" y="-26" width="110" height="26" rx="4" fill="#38bdf8" />
              <rect x="85" y="-50" width="95" height="24" rx="4" fill="#f59e0b" />
              <rect x="330" y="-22" width="105" height="22" rx="4" fill="#34d399" />
            </g>
          </g>

          {/* === SUB-FASE 4B: MainCharacter + BrainMascot di Ruang Belajar Terang === */}
          <g opacity={op4B}>
            <ellipse cx="320" cy="1175" rx="145" ry="20" fill="#020617" opacity="0.6" />
            <g transform="translate(320, 915)">
              <MainCharacter mood="happy" scale={1.18} />
            </g>

            <ellipse cx="745" cy="1090" rx="135" ry="18" fill="#020617" opacity="0.55" />
            <g transform="translate(745, 875)">
              <BrainMascot mood="happy" scale={1.15} glasses />
            </g>

            <g transform={`translate(540, 1235) scale(${badgeSpring})`}>
              <rect x="-230" y="-38" width="460" height="76" rx="38" fill="#064e3b" stroke="#34d399" strokeWidth="3" />
              <text x="0" y="11" textAnchor="middle" fill="#ecfdf5" fontSize="32" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                TERUS BELAJAR
              </text>
            </g>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
