import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { MainCharacter } from '../../shared/characters/MainCharacter';
import { BrainMascot } from '../../shared/characters/BrainMascot';

/**
 * Facebook Page Cover Photo — Tiba-Tiba Paham (@tibatibapaham)
 * Resolusi: 1640 x 924 (2x 16:9, aman untuk crop Desktop 820x312 & Mobile 640x360)
 * Seluruh elemen utama berada di zona aman tengah (Y: 160 - 760, X: 140 - 1500).
 */
export const FacebookCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070b16' }}>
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

      <svg width="1640" height="924" viewBox="0 0 1640 924" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="fb-bg" cx="50%" cy="48%" r="62%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="65%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#050814" />
          </radialGradient>
          <radialGradient id="fb-aura-left" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="fb-aura-right" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="0" y="0" width="1640" height="924" fill="url(#fb-bg)" />
        <circle cx="430" cy="470" r="340" fill="url(#fb-aura-left)" />
        <circle cx="1120" cy="450" r="360" fill="url(#fb-aura-right)" />

        {/* Subtle Pop-Science Orbit & Sparkle Motifs */}
        <g opacity="0.18" stroke="#38bdf8" strokeWidth="2.5" fill="none">
          <ellipse cx="430" cy="440" rx="280" ry="95" transform="rotate(-18 430 440)" />
          <ellipse cx="430" cy="440" rx="280" ry="95" transform="rotate(24 430 440)" />
          <circle cx="1450" cy="240" r="70" />
          <circle cx="190" cy="240" r="45" stroke="#facc15" />
        </g>
        <g fill="#fde047" opacity="0.45">
          <circle cx="240" cy="310" r="5" />
          <circle cx="660" cy="250" r="6" />
          <circle cx="1390" cy="640" r="5" />
          <circle cx="880" cy="230" r="4" />
        </g>

        {/* Grounded Horizon Stage (Aman di Dalam Safe Zone) */}
        <path d="M 0 695 Q 820 665 1640 695 L 1640 924 L 0 924 Z" fill="#060a14" />
        <path d="M 0 695 Q 820 665 1640 695" fill="none" stroke="#38bdf8" strokeWidth="3.5" opacity="0.6" />

        {/* Karakter Duo di Kiri (Zona Aman Desktop & Mobile, Bebas Overlap) */}
        <ellipse cx="245" cy="668" rx="105" ry="15" fill="#020617" opacity="0.7" />
        <g transform="translate(245, 472)">
          <MainCharacter mood="eureka" scale={0.96} />
        </g>

        <ellipse cx="485" cy="655" rx="95" ry="14" fill="#020617" opacity="0.65" />
        <g transform="translate(485, 515)">
          <BrainMascot mood="happy" scale={0.82} glasses />
        </g>
      </svg>

      {/* Tipografi Brand di Kanan (Zona Aman Tengah-Kanan) */}
      <div
        style={{
          position: 'absolute',
          top: 295,
          left: 700,
          right: 110,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 16,
        }}
      >
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 900,
            fontSize: 78,
            color: '#ffffff',
            lineHeight: 1.04,
            textShadow: '0 8px 24px rgba(2, 6, 23, 0.9)',
          }}
        >
          TIBA-TIBA <span style={{ color: '#facc15' }}>PAHAM</span>
        </div>

        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: 28,
            color: '#e0f2fe',
            lineHeight: 1.35,
          }}
        >
          Sains &amp; Psikologi Keseharian yang Bikin Penasaran
        </div>

        <div
          style={{
            marginTop: 8,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '2.5px solid #38bdf8',
            borderRadius: 999,
            padding: '10px 34px',
            boxShadow: '0 0 24px rgba(56, 189, 248, 0.25)',
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 24,
              color: '#7dd3fc',
              letterSpacing: '0.04em',
            }}
          >
            @tibatibapaham
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
