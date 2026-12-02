import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 3: Mekanisme Blind Spot — Perpustakaan Raksasa Gelap & Sorot Senter (9.0s - 21.5s | 375 frames)
 * Tanpa ParticleBackground: Rak-rak buku perpustakaan raksasa dalam bayangan gelap.
 * 3A: BrainMascot menatap lensa Metakognisi di lorong perpustakaan.
 * 3B: Crossfade 16f ke MainCharacter memegang senter kecil (10% Ilmu tersorot) di tengah rak gelap (90% Titik Buta).
 */
export const Scene3_BlindSpotMechanism: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const op3A = interpolate(frame, [0, 14, 126, 142], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op3B = interpolate(frame, [130, 146, 249], [0, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulse = interpolate(Math.sin((frame / fps) * Math.PI * 3), [-1, 1], [0.95, 1.06]);

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.06} startFrame={0} endFrame={249}>
      <AbsoluteFill style={{ backgroundColor: '#070b14' }}>
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <linearGradient id="ep14-lib-wall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#080d1a" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="ep14-lib-floor" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e120b" />
              <stop offset="100%" stopColor="#090503" />
            </linearGradient>
            <linearGradient id="ep14-flashlight-beam" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.55" />
              <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="ep14-blue-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* === REAL GIANT DARK LIBRARY BACKGROUND === */}
          <rect x="0" y="0" width="1080" height="1180" fill="url(#ep14-lib-wall)" />
          <rect x="0" y="1180" width="1080" height="740" fill="url(#ep14-lib-floor)" />
          <line x1="0" y1="1180" x2="1080" y2="1180" stroke="#334155" strokeWidth="4" />

          {/* Rak-Rak Buku Raksasa di Kiri, Tengah, Kanan (Dalam Gelap) */}
          {[40, 390, 740].map((rx, rIdx) => (
            <g key={rIdx} transform={`translate(${rx}, 180)`} opacity="0.55">
              <rect x="0" y="0" width="300" height="1000" fill="#0b1220" stroke="#1e293b" strokeWidth="5" />
              {[160, 320, 480, 640, 800].map((sy, sIdx) => (
                <g key={sIdx}>
                  <rect x="8" y={sy} width="284" height="12" fill="#1e293b" />
                  {/* Siluet deretan buku */}
                  {[22, 58, 92, 130, 168, 204, 240].map((bx, bIdx) => (
                    <rect
                      key={bIdx}
                      x={bx}
                      y={sy - (65 + ((bIdx + sIdx) % 3) * 14)}
                      width="26"
                      height={65 + ((bIdx + sIdx) % 3) * 14}
                      rx="3"
                      fill={(bIdx + rIdx) % 2 === 0 ? '#172554' : '#1e293b'}
                    />
                  ))}
                </g>
              ))}
            </g>
          ))}

          {/* === SUB-FASE 3A: BrainMascot + Lensa Metakognisi di Lorong Perpustakaan === */}
          <g opacity={op3A}>
            <ellipse cx="540" cy="680" rx="165" ry="22" fill="#020617" opacity="0.65" />
            <g transform="translate(540, 495)">
              <BrainMascot mood="thinking" scale={1.35} glasses />
            </g>

            <g transform={`translate(540, 880) scale(${pulse})`}>
              <circle cx="0" cy="0" r="165" fill="url(#ep14-blue-glow)" />
              <circle cx="0" cy="0" r="110" fill="#0f172a" fillOpacity="0.9" stroke="#38bdf8" strokeWidth="6" />
              <text x="0" y="12" textAnchor="middle" fill="#e0f2fe" fontSize="28" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                METAKOGNISI
              </text>
            </g>
          </g>

          {/* === SUB-FASE 3B: MainCharacter Memegang Senter Kecil (10% Ilmu vs 90% Rak Gelap) === */}
          <g opacity={op3B}>
            {/* Sorot Cahaya Senter Kecil ke Rak Kanan */}
            <polygon points="365,885 880,660 880,1040" fill="url(#ep14-flashlight-beam)" />

            {/* Buku-Buku yang Tersorot Cahaya Senter (10% Ilmu) */}
            <g transform="translate(745, 760)">
              <rect x="10" y="0" width="32" height="92" rx="4" fill="#38bdf8" />
              <rect x="48" y="-14" width="34" height="106" rx="4" fill="#facc15" />
              <rect x="88" y="8" width="28" height="84" rx="4" fill="#34d399" />
              <rect x="0" y="92" width="132" height="12" rx="4" fill="#94a3b8" />
            </g>

            {/* Label Kontras 10% Ilmu vs 90% Titik Buta */}
            <g transform="translate(745, 680)">
              <rect x="-120" y="-28" width="240" height="56" rx="28" fill="#0284c7" stroke="#facc15" strokeWidth="3" />
              <text x="0" y="9" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                10% ILMU
              </text>
            </g>

            <g transform="translate(540, 320)">
              <rect x="-210" y="-34" width="420" height="68" rx="34" fill="#0f172a" fillOpacity="0.92" stroke="#475569" strokeWidth="3" />
              <text x="0" y="10" textAnchor="middle" fill="#94a3b8" fontSize="28" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                90% TITIK BUTA GELAP
              </text>
            </g>

            {/* MainCharacter di Kiri Memegang Senter */}
            <ellipse cx="275" cy="1195" rx="145" ry="20" fill="#020617" opacity="0.65" />
            <g transform="translate(275, 935)">
              <MainCharacter mood="confused" scale={1.16} />
            </g>
            {/* Senter di Tangan Kanan */}
            <g transform="translate(348, 885) rotate(-14)">
              <rect x="-18" y="-10" width="44" height="20" rx="6" fill="#475569" stroke="#e2e8f0" strokeWidth="2.5" />
              <polygon points="26,-12 38,-17 38,17 26,12" fill="#facc15" />
            </g>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
