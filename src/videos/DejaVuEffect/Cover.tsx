import React from 'react';
import { AbsoluteFill } from 'remotion';
import { MainCharacter } from '../../shared/characters/MainCharacter';

/**
 * Cover Episode 16: "Kenapa Sering Merasa Deja Vu? Ini Kata Sains!"
 * Format: 1080 x 1920 (9:16), 1:1 / 3:4 center-crop safe (Y ~ 340..1350).
 */
export const DejaVuEffectCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0f1d' }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="ep16-cov-purple" cx="50%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.38" />
            <stop offset="60%" stopColor="#0284c7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0b0f1d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ep16-cov-stage" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill="#0b0f1d" />
        <rect x="0" y="0" width="1080" height="1920" fill="url(#ep16-cov-purple)" />

        {/* Panggung Horizon Kokoh di Y = 1350 */}
        <rect x="0" y="1350" width="1080" height="570" fill="url(#ep16-cov-stage)" />
        <line x1="0" y1="1350" x2="1080" y2="1350" stroke="#6366f1" strokeWidth="4" />

        {/* Lingkaran Orbit Waktu di Belakang Karakter */}
        <circle cx="540" cy="960" r="295" fill="none" stroke="#38bdf8" strokeWidth="5" strokeDasharray="24 16" opacity="0.45" />
        <circle cx="540" cy="960" r="235" fill="none" stroke="#a78bfa" strokeWidth="4" opacity="0.4" />

        {/* Bayangan Double-Echo Kiri (Purple) & Kanan (Emerald/Cyan) */}
        <g transform="translate(360, 1055)" opacity="0.38">
          <MainCharacter mood="shocked" scale={1.36} shirtColor="purple" />
        </g>
        <g transform="translate(720, 1055)" opacity="0.38">
          <MainCharacter mood="shocked" scale={1.36} shirtColor="emerald" />
        </g>

        {/* Karakter Hero Utama di Tengah (Berdiri di Horizon Y = 1350) */}
        <g transform="translate(540, 1045)">
          <ellipse cx="0" cy="302" rx="185" ry="22" fill="#020617" opacity="0.7" />
          <MainCharacter mood="shocked" scale={1.45} />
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
            fontSize: 86,
            fontWeight: 900,
            color: '#ffffff',
            textAlign: 'center',
            lineHeight: 1.05,
            textShadow: '0 10px 28px rgba(2, 6, 23, 0.95)',
          }}
        >
          SERING MERASA
          <br />
          <span style={{ color: '#facc15' }}>DEJA VU?!</span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            borderRadius: 999,
            padding: '12px 44px',
            border: '3px solid #a78bfa',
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
