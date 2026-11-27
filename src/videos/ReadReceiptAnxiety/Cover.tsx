import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { MainCharacter } from '../../shared/characters/MainCharacter';

/**
 * Cover / Thumbnail Episode 12: "Kenapa Chat Di-Read Doang Bikin Overthinking?"
 * Terdaftar di Root.tsx sebagai Ep12-Cover (1080 x 1920).
 */
export const ReadReceiptAnxietyCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#090d1a' }}>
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
          <radialGradient id="ep12-cov-bg" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="65%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#050814" />
          </radialGradient>
          <radialGradient id="ep12-cov-blue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ep12-cov-red" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep12-cov-bg)" />
        <circle cx="340" cy="960" r="320" fill="url(#ep12-cov-red)" />
        <circle cx="745" cy="920" r="340" fill="url(#ep12-cov-blue)" />

        {/* Panggung Horizon Kokoh di Y=1350 */}
        <path d="M 0 1350 Q 540 1320 1080 1350 L 1080 1920 L 0 1920 Z" fill="#060b16" />
        <path d="M 0 1350 Q 540 1320 1080 1350" fill="none" stroke="#38bdf8" strokeWidth="4" opacity="0.65" />

        {/* MainCharacter Confused di Kiri (Kaki bersih di atas horizon Y=1350) */}
        <ellipse cx="330" cy="1325" rx="165" ry="22" fill="#020617" opacity="0.7" />
        <g transform="translate(330, 1055)">
          <MainCharacter mood="confused" scale={1.36} sweatDrop />
        </g>

        {/* Balon Chat Raksasa "Read 14:02" Antropomorfik di Kanan */}
        <g transform="translate(745, 930)">
          <rect x="-210" y="-140" width="420" height="255" rx="48" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="5.5" />
          <polygon points="-155,112 -215,168 -95,112" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="5.5" />
          <rect x="-204" y="-134" width="408" height="243" rx="42" fill="#0ea5e9" opacity="0.22" />

          {/* Mata Ekspresif */}
          <g transform="translate(-68, -48)">
            <ellipse cx="0" cy="0" rx="28" ry="34" fill="#ffffff" />
            <circle cx="-6" cy="4" r="14" fill="#0f172a" />
            <circle cx="-11" cy="-3" r="5" fill="#ffffff" />
          </g>
          <g transform="translate(68, -48)">
            <ellipse cx="0" cy="0" rx="28" ry="34" fill="#ffffff" />
            <circle cx="-6" cy="4" r="14" fill="#0f172a" />
            <circle cx="-11" cy="-3" r="5" fill="#ffffff" />
          </g>
          <line x1="-98" y1="-94" x2="-40" y2="-86" stroke="#e0f2fe" strokeWidth="8" strokeLinecap="round" />
          <line x1="40" y1="-86" x2="98" y2="-94" stroke="#e0f2fe" strokeWidth="8" strokeLinecap="round" />

          {/* Pill Read 14:02 */}
          <rect x="-142" y="22" width="284" height="62" rx="31" fill="#020617" opacity="0.9" />
          <path d="M -104 53 L -90 67 L -68 42" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -88 53 L -74 67 L -52 42" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="36" y="62" textAnchor="middle" fill="#e0f2fe" fontSize="28" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
            Read 14:02
          </text>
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
            fontSize: 94,
            color: '#ffffff',
            textAlign: 'center',
            lineHeight: 1.02,
            textShadow: '0 10px 28px rgba(2, 6, 23, 0.95)',
          }}
        >
          DI-READ
          <br />
          <span style={{ color: '#38bdf8', fontSize: 100 }}>DOANG?!</span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '3px solid #facc15',
            borderRadius: 999,
            padding: '12px 46px',
            boxShadow: '0 0 28px rgba(250, 204, 21, 0.25)',
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 27,
              color: '#fef08a',
            }}
          >
            KENAPA OTAK AUTO OVERTHINKING?
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
