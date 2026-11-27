import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene6_EmpathyRadar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampPop = spring({
    frame: frame - 4,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  const cardPop = spring({
    frame: frame - 8,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      <ParticleBackground theme="emerald" />

      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 10,
          fontFamily: "'Fredoka', 'Plus Jakarta Sans', sans-serif",
        }}
      >
        <defs>
          <filter id="heartGlow6" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="meterHighGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <linearGradient id="meterLowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#f87171" />
          </linearGradient>
        </defs>

        {/* 1. TOP HEADER STAMP: Korelasi Empati Sosial (Safe at Y=200) */}
        <g transform={`translate(540, 200) rotate(-1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-380"
            y="-38"
            width="760"
            height="76"
            rx="26"
            fill="#0f172a"
            stroke="#10b981"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(16, 185, 129, 0.45))"
          />
          <text
            x="0"
            y="12"
            fill="#a7f3d0"
            fontSize="24"
            fontWeight="900"
            textAnchor="middle"
            fontFamily="'Fredoka', sans-serif"
            letterSpacing="0.5"
          >
            MAKIN EMPATIS = MAKIN GAMPANG NULAR!
          </text>
        </g>

        {/* 2. Organic Dual Comparison Stage (Centered at y=840, perfectly separated) */}
        <g transform={`translate(540, 840) scale(${Math.max(0, cardPop)})`}>
          {/* Subtle Ambient Glow */}
          <circle cx="-210" cy="-15" r="260" fill="rgba(16, 185, 129, 0.12)" />
          <circle cx="210" cy="-15" r="260" fill="rgba(239, 68, 68, 0.12)" />

          {/* Subtitle Badge: ⚖️ KORELASI EMPATI SOSIAL & CERMIN OTAK (Safe at y=-320, ends at y=-296, leaving 46px clean gap above cards) */}
          <g transform="translate(0, -320)">
            <rect x="-280" y="-24" width="560" height="48" rx="24" fill="#064e3b" stroke="#34d399" strokeWidth="2.5" />
            <text x="0" y="8" fontSize="22" fontWeight="900" fill="#a7f3d0" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              ⚖️ KORELASI EMPATI SOSIAL & CERMIN OTAK
            </text>
          </g>

          {/* ── LEFT COLUMN: EMPATI TINGGI (GREEN) (Top at y=-250, bottom at y=+220) ── */}
          <g transform="translate(-210, -15)">
            {/* Background Card */}
            <rect
              x="-180"
              y="-235"
              width="360"
              height="470"
              rx="28"
              fill="#064e3b"
              stroke="#10b981"
              strokeWidth="3.5"
              filter="drop-shadow(0px 10px 25px rgba(16, 185, 129, 0.3))"
            />

            {/* Glowing Heart Icon */}
            <circle cx="0" cy="-150" r="44" fill="#047857" stroke="#34d399" strokeWidth="3" filter="url(#heartGlow6)" />
            <path d="M 0 -140 C -18 -165 -36 -141 -18 -123 L 0 -107 L 18 -123 C 36 -141 18 -165 0 -140 Z" fill="#34d399" transform="translate(0, -12)" />

            {/* Title */}
            <text x="0" y="-74" fill="#a7f3d0" fontSize="25" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              EMPATI TINGGI
            </text>
            <text x="0" y="-44" fill="#6ee7b7" fontSize="17" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Sangat Peka & Hangat
            </text>

            {/* Meter Bar Gauge (95%) */}
            <g transform="translate(0, 10)">
              <rect x="-140" y="-15" width="280" height="30" rx="15" fill="#065f46" stroke="#10b981" strokeWidth="2" />
              <rect x="-140" y="-15" width="265" height="30" rx="15" fill="url(#meterHighGrad)" />
              <text x="0" y="6" fill="#064e3b" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                95% SANGAT PEKA
              </text>
            </g>

            {/* Result Stamp */}
            <g transform="translate(0, 130)">
              <rect x="-140" y="-34" width="280" height="68" rx="18" fill="#047857" stroke="#6ee7b7" strokeWidth="2" />
              <text x="0" y="-5" fill="#ffffff" fontSize="19" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                CEPAT TERTULAR!
              </text>
              <text x="0" y="19" fill="#a7f3d0" fontSize="15" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
                Langsung ikutan nguap
              </text>
            </g>
          </g>

          {/* ── RIGHT COLUMN: MINIM EMPATI / KEBAL (RED) (Top at y=-250, bottom at y=+220) ── */}
          <g transform="translate(210, -15)">
            {/* Background Card */}
            <rect
              x="-180"
              y="-235"
              width="360"
              height="470"
              rx="28"
              fill="#450a0a"
              stroke="#ef4444"
              strokeWidth="3.5"
              filter="drop-shadow(0px 10px 25px rgba(239, 68, 68, 0.3))"
            />

            {/* Frozen Shield Icon */}
            <circle cx="0" cy="-150" r="44" fill="#7f1d1d" stroke="#f87171" strokeWidth="3" />
            <path d="M 0 -166 L 17 -158 L 17 -144 C 17 -131 0 -124 0 -124 C 0 -124 -17 -131 -17 -144 L -17 -158 Z" fill="none" stroke="#f87171" strokeWidth="3" strokeLinejoin="round" />

            {/* Title */}
            <text x="0" y="-74" fill="#fecaca" fontSize="25" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              MINIM EMPATI
            </text>
            <text x="0" y="-44" fill="#fca5a5" fontSize="17" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Cenderung Kebal & Dingin
            </text>

            {/* Meter Bar Gauge (10%) */}
            <g transform="translate(0, 10)">
              <rect x="-140" y="-15" width="280" height="30" rx="15" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2" />
              <rect x="-140" y="-15" width="40" height="30" rx="15" fill="url(#meterLowGrad)" />
              <text x="0" y="6" fill="#fca5a5" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                10% KEBAL
              </text>
            </g>

            {/* Result Stamp */}
            <g transform="translate(0, 130)">
              <rect x="-140" y="-34" width="280" height="68" rx="18" fill="#7f1d1d" stroke="#fca5a5" strokeWidth="2" />
              <text x="0" y="-5" fill="#ffffff" fontSize="19" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                SUSAH KETULARAN!
              </text>
              <text x="0" y="19" fill="#fca5a5" fontSize="15" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
                Neuron cermin tidak merespon
              </text>
            </g>
          </g>

          {/* 3. SCIENTIFIC TAKEAWAY BANNER (Centered at y=290, top at y=248, leaving 28px gap below cards) */}
          <g transform="translate(0, 290)">
            <rect
              x="-370"
              y="-42"
              width="740"
              height="84"
              rx="22"
              fill="rgba(12, 74, 110, 0.95)"
              stroke="#0284c7"
              strokeWidth="3"
              filter="drop-shadow(0 12px 28px rgba(2, 132, 199, 0.45))"
            />
            <text
              x="0"
              y="-8"
              fill="#bae6fd"
              fontSize="22"
              fontWeight="800"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
            >
              Penelitian membuktikan individu manipulatif
            </text>
            <text
              x="0"
              y="24"
              fill="#38bdf8"
              fontSize="22"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
            >
              dan minim empati justru sangat kebal ketularan nguap!
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
