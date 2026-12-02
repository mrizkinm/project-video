import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { CameraRig } from '../../../shared/effects/CameraRig';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { AnatomyHeadBrain } from '../components/AnatomyHeadBrain';

/**
 * Scene 3: Mekanisme Otak — Apotek Alami Otak (249 frames)
 * Sub-fase 3A (0..120): BrainMascot di ruang kontrol mengaktifkan tuas EKSPEKTASI.
 * Crossfade 16 frame (108..124) ->
 * Sub-fase 3B (108..249): Siluet anatomi kepala melepas ENDORFIN & DOPAMIN meredam sinyal nyeri.
 */
export const Scene3_BrainPharmacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase3AOpacity = interpolate(frame, [108, 124], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const phase3BOpacity = interpolate(frame, [108, 124], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const leverPull = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const leverAngle = interpolate(leverPull, [0, 1], [-32, 28]);

  const neuralFlow = interpolate(frame, [118, 220], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const painOpacity = interpolate(frame, [145, 220], [0.95, 0.18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.06} startFrame={0} endFrame={249}>
      <AbsoluteFill style={{ backgroundColor: '#0b1120' }}>
        <ParticleBackground theme="darkblue" />

        {/* === SUB-FASE 3A: RUANG KONTROL OTAK === */}
        <AbsoluteFill style={{ opacity: phase3AOpacity }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            {/* Meja Konsol Kontrol */}
            <rect x="0" y="1130" width="1080" height="790" fill="#0f172a" />
            <line x1="0" y1="1130" x2="1080" y2="1130" stroke="#38bdf8" strokeWidth="3" opacity="0.4" />

            <g transform="translate(170, 910)">
              <rect x="0" y="35" width="740" height="185" rx="28" fill="#1e293b" stroke="#475569" strokeWidth="5" />
              {/* Panel Indikator */}
              <rect x="55" y="75" width="220" height="86" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
              <text x="165" y="128" textAnchor="middle" fill="#38bdf8" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                APOTEK OTAK
              </text>

              {/* Tuas EKSPEKTASI */}
              <g transform="translate(530, 85)">
                <rect x="-50" y="20" width="100" height="36" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
                <g transform={`rotate(${leverAngle}, 0, 20)`}>
                  <line x1="0" y1="20" x2="0" y2="-85" stroke="#cbd5e1" strokeWidth="12" strokeLinecap="round" />
                  <circle cx="0" cy="-95" r="24" fill="#facc15" stroke="#fef08a" strokeWidth="4" />
                </g>
              </g>
            </g>

            {/* Maskot Otak di Belakang Meja Kontrol */}
            <g transform="translate(540, 725)">
              <BrainMascot mood="waving" scale={1.4} glasses />
            </g>

            {/* Label Bawah 3A */}
            <g transform="translate(220, 1200)">
              <rect x="0" y="0" width="640" height="70" rx="35" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
              <text x="320" y="45" textAnchor="middle" fill="#fef08a" fontSize="28" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                TUAS EKSPEKTASI AKTIF
              </text>
            </g>
          </svg>
        </AbsoluteFill>

        {/* === SUB-FASE 3B: SILUET ANATOMI & PELEPASAN ENDORFIN === */}
        <AbsoluteFill style={{ opacity: phase3BOpacity }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <radialGradient id="ep15-brain-aura" cx="50%" cy="40%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0b1120" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="540" cy="680" r="350" fill="url(#ep15-brain-aura)" />

            {/* Siluet Anatomi Kepala & Otak Berlapis (Gaya Kurzgesagt / Vox) */}
            <g transform="translate(0, 340)">
              <AnatomyHeadBrain variant="endorfin" />
            </g>

            {/* Jalur Saraf Turun Melepas Endorfin & Dopamin */}
            <path
              d="M 572 780 C 572 860, 560 930, 568 1030"
              fill="none"
              stroke="#34d399"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray="400"
              strokeDashoffset={interpolate(neuralFlow, [0, 1], [400, 0])}
            />

            {/* Partikel Endorfin & Dopamin (Staggered) */}
            {[
              { x: 430, y: 840, label: 'ENDORFIN', delay: 125, color: '#34d399' },
              { x: 690, y: 920, label: 'DOPAMIN', delay: 138, color: '#38bdf8' },
            ].map((item) => {
              const pOpacity = interpolate(frame, [item.delay, item.delay + 15], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <g key={item.label} transform={`translate(${item.x}, ${item.y})`} opacity={pOpacity}>
                  <rect x="-105" y="-28" width="210" height="56" rx="28" fill="#0f172a" stroke={item.color} strokeWidth="4" />
                  <text x="0" y="9" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                    {item.label}
                  </text>
                </g>
              );
            })}

            {/* Area Sinyal Nyeri Merah yang Meredup di Leher/Bahu */}
            <g transform="translate(568, 1045)" opacity={painOpacity}>
              <circle cx="0" cy="0" r="46" fill="#ef4444" opacity="0.35" />
              <circle cx="0" cy="0" r="24" fill="#ef4444" />
            </g>

            {/* Pita Informasi Bawah (Aman di Y=1200) */}
            <g transform="translate(170, 1200)">
              <rect x="0" y="0" width="740" height="72" rx="36" fill="#0f172a" stroke="#34d399" strokeWidth="4" />
              <text x="370" y="46" textAnchor="middle" fill="#d1fae5" fontSize="28" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
                SINYAL NYERI MEREDUP ALAMI
              </text>
            </g>
          </svg>
        </AbsoluteFill>

        {/* Header Atas */}
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: '#1e293b',
              borderRadius: 999,
              padding: '14px 52px',
              border: '3px solid #38bdf8',
            }}
          >
            <span
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 38,
                fontWeight: 900,
                color: '#f8fafc',
              }}
            >
              APOTEK ALAMI OTAK
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
