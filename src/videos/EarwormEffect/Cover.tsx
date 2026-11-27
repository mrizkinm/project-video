import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { BrainMascot } from '../../shared/characters/BrainMascot';

/**
 * Cover / Thumbnail Episode 13: "Kenapa Lagu Suka Nyangkut di Kepala?" (Earworm)
 * Terdaftar di Root.tsx sebagai Ep13-Cover (1080 x 1920).
 * Variasi komposisi: BrainMascot solo mengenakan headphone di tengah piringan hitam raksasa.
 */
export const EarwormEffectCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b081a' }}>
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
          <radialGradient id="ep13-cov-bg" cx="50%" cy="48%" r="60%">
            <stop offset="0%" stopColor="#2e1065" />
            <stop offset="65%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#050814" />
          </radialGradient>
          <radialGradient id="ep13-cov-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#a855f7" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep13-cov-bg)" />
        <circle cx="540" cy="960" r="460" fill="url(#ep13-cov-aura)" />

        {/* Piringan Vinyl Raksasa sebagai Halo di Belakang BrainMascot */}
        <g transform="translate(540, 950)">
          <circle cx="0" cy="0" r="320" fill="#090d1a" stroke="#a855f7" strokeWidth="6" />
          <circle cx="0" cy="0" r="265" fill="none" stroke="#334155" strokeWidth="4" strokeDasharray="36 18" />
          <circle cx="0" cy="0" r="210" fill="none" stroke="#475569" strokeWidth="3" strokeDasharray="24 14" />
        </g>

        {/* Not Balok Mengambang */}
        <g transform="translate(185, 760)">
          <circle cx="0" cy="24" r="20" fill="#facc15" />
          <rect x="14" y="-36" width="9" height="60" fill="#facc15" />
          <path d="M 14 -36 L 48 -22 L 48 -6 L 14 -20 Z" fill="#facc15" />
        </g>
        <g transform="translate(865, 740)">
          <circle cx="0" cy="22" r="18" fill="#38bdf8" />
          <rect x="13" y="-32" width="8" height="54" fill="#38bdf8" />
          <path d="M 13 -32 L 44 -20 L 44 -5 L 13 -17 Z" fill="#38bdf8" />
        </g>

        {/* Panggung Horizon Kokoh di Y=1350 */}
        <path d="M 0 1350 Q 540 1320 1080 1350 L 1080 1920 L 0 1920 Z" fill="#060b16" />
        <path d="M 0 1350 Q 540 1320 1080 1350" fill="none" stroke="#facc15" strokeWidth="4" opacity="0.65" />

        {/* BrainMascot Hero + Headphone Emas */}
        <ellipse cx="540" cy="1210" rx="195" ry="26" fill="#020617" opacity="0.7" />
        <g transform="translate(540, 965)">
          <BrainMascot mood="thinking" scale={1.55} glasses />
          {/* Headphone Emas Besar */}
          <path d="M -165 -15 C -165 -195 165 -195 165 -15" fill="none" stroke="#f59e0b" strokeWidth="22" strokeLinecap="round" />
          <rect x="-190" y="-42" width="42" height="92" rx="20" fill="#f59e0b" stroke="#0f172a" strokeWidth="5" />
          <rect x="148" y="-42" width="42" height="92" rx="20" fill="#f59e0b" stroke="#0f172a" strokeWidth="5" />
        </g>

        {/* Tag Saluran @tibatibapaham */}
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

      {/* Judul Hook Raksasa (Zona Aman Center-Crop, Padding Atas Lapang Y=350) */}
      <div
        style={{
          position: 'absolute',
          top: 350,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 900,
            fontSize: 88,
            color: '#ffffff',
            textAlign: 'center',
            lineHeight: 1.02,
            textShadow: '0 10px 28px rgba(2, 6, 23, 0.95)',
          }}
        >
          LAGU TERUS
          <br />
          <span style={{ color: '#facc15', fontSize: 98 }}>NYANGKUT?!</span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '3px solid #c084fc',
            borderRadius: 999,
            padding: '12px 46px',
            boxShadow: '0 0 28px rgba(192, 132, 252, 0.25)',
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 27,
              color: '#f3e8ff',
            }}
          >
            EFEK EARWORM DI OTAKMU
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
