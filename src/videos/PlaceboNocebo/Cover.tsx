import React from 'react';
import { AbsoluteFill } from 'remotion';
import { AnatomyHeadBrain } from './components/AnatomyHeadBrain';

/**
 * Cover Episode 15: "Placebo vs Nocebo: Pikiran Bikin Sembuh/Sakit?"
 * Format: 1080 x 1920 (9:16), 1:1 / 3:4 center-crop safe (Y ~ 340..1350),
 * gaya organik pop-science Kurzgesagt/Vox tanpa kotak kartu PPT.
 */
export const PlaceboNoceboCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b1120' }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="ep15-cov-cyan" cx="28%" cy="52%" r="42%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0b1120" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ep15-cov-red" cx="72%" cy="52%" r="42%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0b1120" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ep15-cov-stage" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>

        {/* Latar Split Aura Dramatis */}
        <rect x="0" y="0" width="1080" height="1920" fill="#0b1120" />
        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep15-cov-cyan)" />
        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep15-cov-red)" />

        {/* Panggung Horizon Kokoh di Y = 1350 */}
        <rect x="0" y="1350" width="1080" height="570" fill="url(#ep15-cov-stage)" />
        <line x1="0" y1="1350" x2="1080" y2="1350" stroke="#475569" strokeWidth="4" />

        {/* Jalur Sinyal Kiri (Placebo -> Otak) & Kanan (Nocebo -> Otak) */}
        <path d="M 235 950 C 310 850, 390 830, 475 845" fill="none" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" opacity="0.85" />
        <path d="M 845 950 C 770 850, 690 830, 605 845" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" opacity="0.85" />

        {/* Siluet Anatomi Kepala & Otak Split Hero di Tengah (Tepat di Atas Horizon Y=1350) */}
        <g transform="translate(0, 585)">
          <ellipse cx="572" cy="762" rx="235" ry="20" fill="#020617" opacity="0.7" />
          <AnatomyHeadBrain variant="split" />
        </g>

        {/* Kapsul Kiri: PLACEBO (Cyan) */}
        <g transform="translate(175, 965) rotate(-18)">
          <rect x="-52" y="-105" width="104" height="210" rx="52" fill="#0f172a" stroke="#38bdf8" strokeWidth="6" />
          <path d="M -52 0 L 52 0 L 52 53 A 52 52 0 0 1 -52 53 Z" fill="#0284c7" />
        </g>
        <g transform="translate(175, 1175)">
          <rect x="-105" y="-28" width="210" height="56" rx="28" fill="#0284c7" stroke="#7dd3fc" strokeWidth="3" />
          <text x="0" y="9" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
            PLACEBO
          </text>
        </g>

        {/* Kapsul Kanan: NOCEBO (Merah) */}
        <g transform="translate(905, 965) rotate(18)">
          <rect x="-52" y="-105" width="104" height="210" rx="52" fill="#0f172a" stroke="#ef4444" strokeWidth="6" />
          <path d="M -52 0 L 52 0 L 52 53 A 52 52 0 0 1 -52 53 Z" fill="#dc2626" />
        </g>
        <g transform="translate(905, 1175)">
          <rect x="-105" y="-28" width="210" height="56" rx="28" fill="#dc2626" stroke="#fca5a5" strokeWidth="3" />
          <text x="0" y="9" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
            NOCEBO
          </text>
        </g>

        {/* Tag Channel di Bawah Horizon */}
        <text
          x="540"
          y="1500"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="28"
          fontWeight="800"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          letterSpacing="1.5"
        >
          @tibatibapaham
        </text>
      </svg>

      {/* Judul Hook Raksasa dengan Padding Atas Lapang (Y = 345) */}
      <div
        style={{
          position: 'absolute',
          top: 345,
          left: 55,
          right: 55,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: 84,
            fontWeight: 900,
            color: '#ffffff',
            textAlign: 'center',
            lineHeight: 1.05,
            textShadow: '0 10px 28px rgba(2, 6, 23, 0.95)',
          }}
        >
          PIKIRAN BISA
          <br />
          <span style={{ color: '#facc15' }}>SEMBUHKAN TUBUH?!</span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            borderRadius: 999,
            padding: '12px 44px',
            border: '3px solid #cbd5e1',
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 26,
              fontWeight: 800,
              color: '#f8fafc',
              letterSpacing: 1.5,
            }}
          >
            PLACEBO VS NOCEBO
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
