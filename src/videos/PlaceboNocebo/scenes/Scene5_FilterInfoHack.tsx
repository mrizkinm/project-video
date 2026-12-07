import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 5: Solusi Praktis — Kelola Ekspektasi & Filter Info
 * Ruang konsultasi hangat dengan MainCharacter + BrainMascot + 2 kartu checklist staggered.
 */
export const Scene5_FilterInfoHack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { label: 'KELOLA EKSPEKTASI', delay: 12 },
    { label: 'SARING INFO PANIK', delay: 24 },
  ];

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.04} startFrame={0} endFrame={167}>
      <AbsoluteFill style={{ backgroundColor: '#0b1918' }}>
        <ParticleBackground theme="emerald" />

        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
          {/* Lantai Panggung Hangat */}
          <rect x="0" y="1140" width="1080" height="780" fill="#0f2421" />
          <line x1="0" y1="1140" x2="1080" y2="1140" stroke="#10b981" strokeWidth="3" opacity="0.45" />

          {/* MainCharacter Kiri (Happy) & BrainMascot di Kanan Atas Checklist */}
          <g transform="translate(245, 955)">
            <ellipse cx="0" cy="215" rx="110" ry="16" fill="#020617" opacity="0.55" />
            <MainCharacter mood="happy" scale={1.22} />
          </g>
          <g transform="translate(745, 510)">
            <BrainMascot mood="happy" scale={1.2} glasses />
          </g>

          {/* Checklist Kartu Kanan (Staggered Entrance) */}
          {items.map((item, idx) => {
            const p = spring({
              frame: Math.max(0, frame - item.delay),
              fps,
              config: { damping: 12, stiffness: 170 },
            });
            const slideX = interpolate(p, [0, 1], [120, 0]);
            const y = 700 + idx * 145;

            return (
              <g key={item.label} transform={`translate(${505 + slideX}, ${y})`} opacity={p}>
                <rect x="0" y="0" width="485" height="110" rx="28" fill="#0f172a" stroke="#10b981" strokeWidth="4" />
                <circle cx="58" cy="55" r="24" fill="#10b981" />
                <path d="M 46 55 L 55 64 L 72 45" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <text x="104" y="64" fill="#ecfdf5" fontSize="28" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                  {item.label}
                </text>
              </g>
            );
          })}
        </svg>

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
              backgroundColor: '#059669',
              borderRadius: 999,
              padding: '14px 54px',
              border: '3px solid #6ee7b7',
              boxShadow: '0 10px 28px rgba(16, 185, 129, 0.35)',
            }}
          >
            <span
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 40,
                fontWeight: 900,
                color: '#ffffff',
              }}
            >
              FILTER PIKIRANMU
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
