import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { CameraRig } from '../../../shared/effects/CameraRig';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 3: Mekanisme Otak — Lobus Temporal & Salah Jalur Memori (360 frames)
 * Sub-fase 3A (0..180): BrainMascot di ruang arsip gelap bersenter (Folder BARU vs LAMA).
 * Crossfade 16 frame (168..184) ->
 * Sub-fase 3B (168..360): Diagram anatomi kepala + jalur sinyal salah belok ke MEMORI LAMA.
 */
export const Scene3_TemporalLobe: React.FC = () => {
  const frame = useCurrentFrame();

  const phase3AOpacity = interpolate(frame, [124, 140], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const phase3BOpacity = interpolate(frame, [124, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const routeDraw = interpolate(frame, [142, 235], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.06} startFrame={0} endFrame={280}>
      <AbsoluteFill style={{ backgroundColor: '#0b1120' }}>
        <ParticleBackground theme="darkblue" />

        {/* === SUB-FASE 3A: RUANG ARSIP MEMORI BERSENTER === */}
        <AbsoluteFill style={{ opacity: phase3AOpacity }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            <rect x="0" y="1140" width="1080" height="780" fill="#0f172a" />
            <line x1="0" y1="1140" x2="1080" y2="1140" stroke="#38bdf8" strokeWidth="3" opacity="0.4" />

            {/* Rak Arsip Kiri (BARU) & Kanan (LAMA) */}
            <g transform="translate(110, 790)">
              <rect x="0" y="0" width="330" height="300" rx="22" fill="#172554" stroke="#38bdf8" strokeWidth="4" />
              <rect x="35" y="42" width="260" height="65" rx="12" fill="#0f172a" />
              <text x="165" y="85" textAnchor="middle" fill="#7dd3fc" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                MEMORI BARU
              </text>
              <rect x="35" y="135" width="260" height="45" rx="8" fill="#1e3a8a" />
              <rect x="35" y="200" width="260" height="45" rx="8" fill="#1e3a8a" />
            </g>

            <g transform="translate(640, 790)">
              <rect x="0" y="0" width="330" height="300" rx="22" fill="#311042" stroke="#facc15" strokeWidth="4" />
              <rect x="35" y="42" width="260" height="65" rx="12" fill="#0f172a" />
              <text x="165" y="85" textAnchor="middle" fill="#fde047" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                MEMORI LAMA
              </text>
              <rect x="35" y="135" width="260" height="45" rx="8" fill="#581c87" />
              <rect x="35" y="200" width="260" height="45" rx="8" fill="#581c87" />
            </g>

            {/* Maskot Otak di Atas Antara Dua Rak Arsip */}
            <g transform="translate(540, 560)">
              <BrainMascot mood="thinking" scale={1.18} glasses />
            </g>

            <g transform="translate(190, 1205)">
              <rect x="0" y="0" width="700" height="72" rx="36" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
              <text x="350" y="46" textAnchor="middle" fill="#e0f2fe" fontSize="28" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
                ARSIP MEMORI BARU VS LAMA
              </text>
            </g>
          </svg>
        </AbsoluteFill>

        {/* === SUB-FASE 3B: LOBUS TEMPORAL SALAH JALUR === */}
        <AbsoluteFill style={{ opacity: phase3BOpacity }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            {/* Siluet Kepala & Lobus Temporal */}
            <g transform="translate(0, 330)">
              <path
                d="M 335 765 C 350 725, 395 705, 445 695 L 445 595 C 405 592, 378 575, 372 545 C 368 525, 372 512, 378 504 C 364 498, 358 486, 366 475 C 356 468, 358 452, 372 444 L 332 412 C 320 402, 322 386, 336 372 L 368 326 C 365 292, 372 258, 390 226 C 425 160, 505 125, 595 130 C 720 136, 805 232, 795 368 C 788 455, 742 528, 692 578 L 692 695 C 748 706, 792 728, 808 765 Z"
                fill="#172033"
                stroke="#38bdf8"
                strokeWidth="6"
                strokeLinejoin="round"
              />
              {/* Otak & Area Lobus Temporal Highlight */}
              <g transform="translate(572, 315)">
                <path
                  d="M -135 8 C -145 -45, -108 -95, -52 -102 C -18 -112, 35 -112, 72 -94 C 122 -82, 152 -35, 142 18 C 134 54, 98 68, 52 54 C 18 68, -28 66, -62 48 C -105 56, -132 36, -135 8 Z"
                  fill="#0284c7"
                  stroke="#7dd3fc"
                  strokeWidth="4"
                />
                {/* Lobus Temporal Menyala Amber */}
                <ellipse cx="-18" cy="24" rx="68" ry="34" fill="#f59e0b" opacity="0.92" />
              </g>
            </g>

            {/* Sinyal Baru Masuk -> Salah Belok ke MEMORI LAMA */}
            <g transform="translate(155, 710)">
              <rect x="-85" y="-32" width="170" height="64" rx="32" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
              <text x="0" y="9" textAnchor="middle" fill="#e0f2fe" fontSize="24" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                INFO BARU
              </text>
            </g>

            <path
              d="M 245 710 C 370 710, 460 665, 555 668 C 660 672, 745 705, 815 745"
              fill="none"
              stroke="#facc15"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray="620"
              strokeDashoffset={interpolate(routeDraw, [0, 1], [620, 0])}
            />

            <g transform="translate(865, 765)">
              <rect x="-120" y="-34" width="240" height="68" rx="34" fill="#451a03" stroke="#facc15" strokeWidth="4" />
              <text x="0" y="9" textAnchor="middle" fill="#fef08a" fontSize="24" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                MEMORI LAMA
              </text>
            </g>

            <g transform="translate(170, 1205)">
              <rect x="0" y="0" width="740" height="72" rx="36" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
              <text x="370" y="46" textAnchor="middle" fill="#fef08a" fontSize="28" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
                SINYAL NYASAR KE JALUR LAMA
              </text>
            </g>
          </svg>
        </AbsoluteFill>

        {/* Header Atas */}
        <div style={{ position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <div style={{ backgroundColor: '#1e293b', borderRadius: 999, padding: '14px 52px', border: '3px solid #38bdf8' }}>
            <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 38, fontWeight: 900, color: '#f8fafc' }}>
              LOBUS TEMPORAL
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
