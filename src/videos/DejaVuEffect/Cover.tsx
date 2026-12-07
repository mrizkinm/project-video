import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { MainCharacter } from '../../shared/characters/MainCharacter';

/**
 * Cover Episode 16: "Kenapa Sering Merasa Deja Vu? Ini Kata Sains!"
 * Diselaraskan dengan style garis, lengkungan horizon emas, dan tipografi Ep14-Cover.
 */
export const DejaVuEffectCover: React.FC = () => {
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
          <radialGradient id="ep16-cov-bg" cx="50%" cy="46%" r="60%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="65%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#050814" />
          </radialGradient>
          <radialGradient id="ep16-cov-purple" cx="50%" cy="54%" r="45%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep16-cov-bg)" />
        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep16-cov-purple)" />

        {/* Kurva Orbit Waktu Halus & Tegas di Belakang Karakter */}
        <path
          d="M 120 1120 C 260 720, 820 720, 960 1120"
          fill="none"
          stroke="#facc15"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M 210 1190 C 330 850, 750 850, 870 1190"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Bayangan Double-Echo Kiri (Purple) & Kanan (Emerald) */}
        <g transform="translate(360, 1045)" opacity="0.38">
          <MainCharacter mood="shocked" scale={1.34} shirtColor="purple" />
        </g>
        <g transform="translate(720, 1045)" opacity="0.38">
          <MainCharacter mood="shocked" scale={1.34} shirtColor="emerald" />
        </g>

        {/* Karakter Hero Utama di Tengah (Berdiri di Lengkungan Horizon Y~1335) */}
        <g transform="translate(540, 1035)">
          <ellipse cx="0" cy="300" rx="185" ry="22" fill="#020617" opacity="0.7" />
          <MainCharacter mood="shocked" scale={1.45} />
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
            fontSize: 90,
            fontWeight: 900,
            color: '#ffffff',
            textAlign: 'center',
            lineHeight: 1.04,
            textShadow: '0 8px 26px rgba(0, 0, 0, 0.9)',
          }}
        >
          SERING MERASA
          <br />
          <span style={{ color: '#facc15' }}>DEJA VU?!</span>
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
            GLITCH MEMORI OTAK
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
