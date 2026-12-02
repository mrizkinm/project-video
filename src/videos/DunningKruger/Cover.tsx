import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { MainCharacter } from '../../shared/characters/MainCharacter';

/**
 * Cover / Thumbnail Episode 14: "Efek Dunning-Kruger: Ilmu Dikit Malah Sok Tahu?"
 * Terdaftar di Root.tsx sebagai Ep14-Cover (1080 x 1920).
 * Komposisi: MainCharacter berdiri bangga di puncak bukit kecil "Mount Stupid" dengan bendera MERASA AHLI,
 * sementara di balik kabut belakang menjulang gunung yang jauh lebih tinggi.
 */
export const DunningKrugerCover: React.FC = () => {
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
          <radialGradient id="ep14-cov-bg" cx="50%" cy="46%" r="60%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="65%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#050814" />
          </radialGradient>
          <radialGradient id="ep14-cov-gold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ep14-cov-mist" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep14-cov-bg)" />

        {/* Gunung Raksasa Sebenarnya di Balik Kabut Kanan */}
        <polygon points="500,1350 855,610 1120,1350" fill="#172033" />
        <polygon points="755,825 855,610 955,825 900,795 855,830 810,795" fill="#e2e8f0" opacity="0.24" />
        <ellipse cx="760" cy="1020" rx="380" ry="70" fill="url(#ep14-cov-mist)" />

        {/* Glow di Puncak Bukit Pertama */}
        <circle cx="320" cy="925" r="240" fill="url(#ep14-cov-gold)" />

        {/* Bukit Mount Stupid + Lembah + Kurva Emas */}
        <path
          d="M 0 1350 L 0 1255 C 125 1220 225 935 320 935 C 415 935 465 1225 600 1225 C 745 1225 860 1015 1080 930 L 1080 1350 Z"
          fill="#1e293b"
        />
        <path
          d="M 20 1250 C 135 1215 225 935 320 935 C 415 935 465 1225 600 1225 C 745 1225 860 1015 1060 940"
          fill="none"
          stroke="#facc15"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* MainCharacter Berdiri Bangga di Puncak Bukit Kecil */}
        <g transform="translate(280, 800)">
          <MainCharacter mood="eureka" scale={0.7} />
        </g>

        {/* Bendera MERASA AHLI di Puncak */}
        <g transform="translate(385, 935)">
          <line x1="0" y1="0" x2="0" y2="-135" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
          <polygon points="4,-135 195,-100 4,-65" fill="#ef4444" />
          <text x="95" y="-92" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900" fontFamily="'Fredoka', sans-serif">
            MERASA AHLI
          </text>
        </g>

        {/* Panggung Horizon Kokoh di Y=1350 */}
        <path d="M 0 1350 Q 540 1320 1080 1350 L 1080 1920 L 0 1920 Z" fill="#060b16" />
        <path d="M 0 1350 Q 540 1320 1080 1350" fill="none" stroke="#facc15" strokeWidth="4" opacity="0.65" />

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

      {/* Judul Hook Raksasa (Zona Aman Center-Crop, Padding Atas Lapang Y=305) */}
      <div
        style={{
          position: 'absolute',
          top: 305,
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
            fontSize: 90,
            color: '#ffffff',
            textAlign: 'center',
            lineHeight: 1.02,
            textShadow: '0 10px 28px rgba(2, 6, 23, 0.95)',
          }}
        >
          ILMU DIKIT
          <br />
          <span style={{ color: '#facc15', fontSize: 98 }}>SOK TAHU?!</span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '3px solid #38bdf8',
            borderRadius: 999,
            padding: '12px 46px',
            boxShadow: '0 0 28px rgba(56, 189, 248, 0.25)',
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 27,
              color: '#e0f2fe',
            }}
          >
            JEBAKAN DUNNING-KRUGER
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
