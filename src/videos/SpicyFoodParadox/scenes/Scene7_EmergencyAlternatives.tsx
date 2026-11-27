import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene7_EmergencyAlternatives: React.FC = () => {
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
          <linearGradient id="altBoxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#064e3b" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* 1. Header Stamp at Top */}
        <g transform={`translate(540, 230) rotate(-1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-310"
            y="-38"
            width="620"
            height="76"
            rx="28"
            fill="#064e3b"
            stroke="#34d399"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(52, 211, 153, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#dcfce7"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            PENOLONG DARURAT SAAT KEPEDASAN ✨
          </text>
        </g>

        {/* 2. Organic Kurzgesagt Alternatives Stage (Centered at y=845, Closer to Captions) */}
        <g transform={`translate(540, 845) scale(${Math.max(0, cardPop)})`}>
          {/* Subtle Ambient Backdrop Glow */}
          <circle cx="0" cy="0" r="380" fill="rgba(16, 185, 129, 0.12)" />

          {/* Subtitle Badge */}
          <g transform="translate(0, -325)">
            <rect x="-280" y="-24" width="560" height="48" rx="24" fill="#064e3b" stroke="#34d399" strokeWidth="2.5" />
            <text
              x="0"
              y="8"
              fill="#d1fae5"
              fontSize="22"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="0.5"
            >
              ⚡ 3 CARA CEPAT PADAMKAN LIDAH KEBAKARAN
            </text>
          </g>

          {/* ── ROW 1: SUSU / ES KRIM (GOLD STANDARD) ── */}
          <g transform="translate(0, -200)">
            <rect
              x="-385"
              y="-58"
              width="770"
              height="116"
              rx="26"
              fill="#064e3b"
              stroke="#34d399"
              strokeWidth="3.5"
              filter="drop-shadow(0 10px 24px rgba(0,0,0,0.5))"
            />
            {/* Icon Circle */}
            <circle cx="-305" cy="0" r="42" fill="#0f172a" stroke="#6ee7b7" strokeWidth="3" />
            <text x="-305" y="14" fontSize="42" textAnchor="middle">🥛</text>

            <text x="-235" y="-12" fill="#ffffff" fontSize="30" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              1. SUSU SEGAR / ES KRIM
            </text>
            <text x="-235" y="24" fill="#a7f3d0" fontSize="24" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              Kasein melarutkan capsaicin
            </text>
            {/* Best Badge */}
            <rect x="235" y="-22" width="130" height="44" rx="16" fill="#f59e0b" />
            <text x="300" y="8" fill="#0f172a" fontSize="20" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              TERBAIK ⭐
            </text>
          </g>

          {/* ── ROW 2: NASI HANGAT / ROTI ── */}
          <g transform="translate(0, -55)">
            <rect
              x="-385"
              y="-58"
              width="770"
              height="116"
              rx="26"
              fill="#0f172a"
              stroke="#38bdf8"
              strokeWidth="3.5"
              filter="drop-shadow(0 10px 24px rgba(0,0,0,0.5))"
            />
            {/* Icon Circle */}
            <circle cx="-305" cy="0" r="42" fill="#082f49" stroke="#38bdf8" strokeWidth="3" />
            <text x="-305" y="14" fontSize="42" textAnchor="middle">🍚</text>

            <text x="-235" y="-12" fill="#ffffff" fontSize="30" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              2. NASI HANGAT / ROTI
            </text>
            <text x="-235" y="24" fill="#bae6fd" fontSize="24" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              Menyerap minyak secara mekanis
            </text>
          </g>

          {/* ── ROW 3: GULA PASIR / MADU ── */}
          <g transform="translate(0, 90)">
            <rect
              x="-385"
              y="-58"
              width="770"
              height="116"
              rx="26"
              fill="#0f172a"
              stroke="#facc15"
              strokeWidth="3.5"
              filter="drop-shadow(0 10px 24px rgba(0,0,0,0.5))"
            />
            {/* Icon Circle */}
            <circle cx="-305" cy="0" r="42" fill="#451a03" stroke="#facc15" strokeWidth="3" />
            <text x="-305" y="14" fontSize="42" textAnchor="middle">🍯</text>

            <text x="-235" y="-12" fill="#ffffff" fontSize="30" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              3. GULA PASIR / MADU
            </text>
            <text x="-235" y="24" fill="#fde047" fontSize="24" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              Meredakan sinyal panas di lidah
            </text>
          </g>

          {/* ── BOTTOM SCIENTIFIC WARNING BANNER (Floating ribbon) ── */}
          <g transform="translate(0, 260)">
            <rect
              x="-360"
              y="-38"
              width="720"
              height="76"
              rx="26"
              fill="#450a0a"
              stroke="#ef4444"
              strokeWidth="3.5"
              filter="drop-shadow(0 12px 28px rgba(239, 68, 68, 0.45))"
            />
            <text x="0" y="12" fill="#fecaca" fontSize="28" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              🚫 HINDARI AIR PUTIH & AIR ES!
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
