import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { AnatomyHeadBrain } from './components/AnatomyHeadBrain';

/**
 * Cover Episode 15: "Placebo vs Nocebo: Pikiran Bikin Sembuh/Sakit?"
 * Diselaraskan dengan style garis, lengkungan horizon emas, dan tipografi Ep14-Cover.
 */
export const PlaceboNoceboCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#080c18' }}>
      <style>{`
        @font-face {
          font-family: 'Fredoka';
          src: url('${staticFile('fonts/Fredoka.ttf')}') format('truetype');
          font-weight: 400 900;
          font-style: normal;
        }
        @font-face {
          font-family: 'Plus Jakarta Sans';
          src: url('${staticFile('fonts/PlusJakartaSans.ttf')}') format('truetype');
          font-weight: 400 800;
          font-style: normal;
        }
      `}</style>

      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="ep15-cov-bg" cx="50%" cy="46%" r="60%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="65%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#050814" />
          </radialGradient>
          <radialGradient id="ep15-cov-cyan" cx="24%" cy="54%" r="38%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ep15-cov-red" cx="76%" cy="54%" r="38%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep15-cov-bg)" />
        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep15-cov-cyan)" />
        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep15-cov-red)" />

        {/* Jalur Sinyal Kurva Tegas Kiri (Placebo -> Otak) & Kanan (Nocebo -> Otak) */}
        <path d="M 235 955 C 315 845, 395 825, 480 842" fill="none" stroke="#38bdf8" strokeWidth="11" strokeLinecap="round" />
        <path d="M 845 955 C 765 845, 685 825, 600 842" fill="none" stroke="#ef4444" strokeWidth="11" strokeLinecap="round" />

        {/* Siluet Anatomi Kepala & Otak Split Hero di Tengah */}
        <g transform="translate(0, 580)">
          <ellipse cx="572" cy="755" rx="235" ry="20" fill="#020617" opacity="0.7" />
          <AnatomyHeadBrain variant="split" />
        </g>

        {/* Kapsul Kiri: PLACEBO (Cyan) */}
        <g transform="translate(175, 965) rotate(-18)">
          <rect x="-52" y="-105" width="104" height="210" rx="52" fill="#0f172a" stroke="#38bdf8" strokeWidth="7" />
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
          <rect x="-52" y="-105" width="104" height="210" rx="52" fill="#0f172a" stroke="#ef4444" strokeWidth="7" />
          <path d="M -52 0 L 52 0 L 52 53 A 52 52 0 0 1 -52 53 Z" fill="#dc2626" />
        </g>
        <g transform="translate(905, 1175)">
          <rect x="-105" y="-28" width="210" height="56" rx="28" fill="#dc2626" stroke="#fca5a5" strokeWidth="3" />
          <text x="0" y="9" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
            NOCEBO
          </text>
        </g>

        {/* Panggung Horizon Melengkung Kokoh di Y=1350 (Konsisten dengan Ep 14) */}
        <path d="M 0 1350 Q 540 1320 1080 1350 L 1080 1920 L 0 1920 Z" fill="#060b16" />
        <path d="M 0 1350 Q 540 1320 1080 1350" fill="none" stroke="#facc15" strokeWidth="4" opacity="0.65" />

        {/* Tag Channel @tibatibapaham */}
        <text
          x="540"
          y="1500"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="28"
          fontWeight="800"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          letterSpacing="2"
        >
          @tibatibapaham
        </text>
      </svg>

      {/* Judul Hook Raksasa (Zona Aman Center-Crop, Selaras dengan Ep 14) */}
      <div
        style={{
          position: 'absolute',
          top: 305,
          left: 40,
          right: 40,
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
            lineHeight: 1.04,
            textShadow: '0 8px 26px rgba(0, 0, 0, 0.9)',
          }}
        >
          PIKIRAN BISA
          <br />
          <span style={{ color: '#facc15' }}>SEMBUHKAN TUBUH?!</span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            borderRadius: 999,
            padding: '12px 44px',
            border: '3px solid #38bdf8',
            boxShadow: '0 0 24px rgba(56, 189, 248, 0.35)',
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
