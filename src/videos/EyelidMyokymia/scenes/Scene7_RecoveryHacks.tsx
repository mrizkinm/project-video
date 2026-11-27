import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene7_RecoveryHacks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Header Stamp Pop
  const stampPop = spring({
    frame: frame - 2,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  // 2. Three Staggered Action Cards
  const card1Spring = spring({ frame: frame - 5, fps, config: { damping: 12, stiffness: 140 } });
  const card2Spring = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 140 } });
  const card3Spring = spring({ frame: frame - 15, fps, config: { damping: 12, stiffness: 140 } });

  return (
    <AbsoluteFill style={{ backgroundColor: '#050b14' }}>
      {/* ✨ 1. Animated Floating Particles (Darkblue Theme) */}
      <ParticleBackground theme="darkblue" />

      {/* 2. Main Visual Canvas */}
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          fontFamily: "'Fredoka', 'Plus Jakarta Sans', sans-serif",
        }}
      >
        <defs>
          <filter id="cardShadow7" x="-10%" y="-15%" width="120%" height="130%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Header Stamp (Safe at Y=180) */}
        <g transform={`translate(540, 180) rotate(1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-330"
            y="-38"
            width="660"
            height="76"
            rx="28"
            fill="#064e3b"
            stroke="#10b981"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(16, 185, 129, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#d1fae5"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            3 CARA CEPAT HENTIKAN KEDUTAN
          </text>
        </g>

        {/* ══════════════════════════════════════════════════════════════
            3 RECOVERY CARDS (Roomy 900px x 190px, Sits Closer to Captions)
            Y positions: 500, 725, 950
            ══════════════════════════════════════════════════════════════ */}

        {/* CARD 1: ATURAN 20-20-20 */}
        <g transform={`translate(540, 500) scale(${Math.max(0, card1Spring)})`}>
          <rect
            x="-450"
            y="-95"
            width="900"
            height="190"
            rx="32"
            fill="#06281e"
            stroke="#10b981"
            strokeWidth="4"
            filter="url(#cardShadow7)"
          />

          {/* Left Icon Badge: Stopwatch 20' */}
          <g transform="translate(-350, 0)">
            <circle cx="0" cy="0" r="54" fill="#047857" stroke="#34d399" strokeWidth="3.5" />
            <path d="M 0 -62 L 0 -54" stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
            <text x="0" y="11" fontSize="28" fontWeight="900" fill="#ffffff" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              20'
            </text>
          </g>

          {/* Card Text Content (Roomy 2-line layout, zero border touch) */}
          <g transform="translate(-270, 0)">
            <rect x="0" y="-68" width="130" height="30" rx="15" fill="#059669" />
            <text x="65" y="-48" fontSize="18" fontWeight="800" fill="#ecfdf5" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              SOLUSI #1
            </text>
            <text x="0" y="-12" fontSize="30" fontWeight="900" fill="#6ee7b7" fontFamily="'Fredoka', sans-serif">
              ATURAN 20-20-20
            </text>
            <text x="0" y="24" fontSize="22" fontWeight="700" fill="#e2e8f0" fontFamily="'Plus Jakarta Sans', sans-serif">
              Tiap 20 menit tatap layar HP / laptop,
            </text>
            <text x="0" y="54" fontSize="22" fontWeight="600" fill="#a7f3d0" fontFamily="'Plus Jakarta Sans', sans-serif">
              istirahatkan mata 20 detik ke jarak jauh.
            </text>
          </g>
        </g>

        {/* CARD 2: KOMPRES AIR HANGAT */}
        <g transform={`translate(540, 725) scale(${Math.max(0, card2Spring)})`}>
          <rect
            x="-450"
            y="-95"
            width="900"
            height="190"
            rx="32"
            fill="#2c1a06"
            stroke="#f59e0b"
            strokeWidth="4"
            filter="url(#cardShadow7)"
          />

          {/* Left Icon Badge: Warm Towel with Steam */}
          <g transform="translate(-350, 0)">
            <circle cx="0" cy="0" r="54" fill="#b45309" stroke="#fbbf24" strokeWidth="3.5" />
            <rect x="-28" y="-14" width="56" height="30" rx="9" fill="#fde68a" stroke="#d97706" strokeWidth="2.5" />
            <path d="M -16 -20 Q -8 -34 -16 -44" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 0 -20 Q 8 -34 0 -44" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 16 -20 Q 24 -34 16 -44" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          {/* Card Text Content */}
          <g transform="translate(-270, 0)">
            <rect x="0" y="-68" width="130" height="30" rx="15" fill="#d97706" />
            <text x="65" y="-48" fontSize="18" fontWeight="800" fill="#fef3c7" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              SOLUSI #2
            </text>
            <text x="0" y="-12" fontSize="30" fontWeight="900" fill="#fcd34d" fontFamily="'Fredoka', sans-serif">
              KOMPRES AIR HANGAT
            </text>
            <text x="0" y="24" fontSize="22" fontWeight="700" fill="#e2e8f0" fontFamily="'Plus Jakarta Sans', sans-serif">
              Tempel handuk hangat selama 5–10 menit
            </text>
            <text x="0" y="54" fontSize="22" fontWeight="600" fill="#fde68a" fontFamily="'Plus Jakarta Sans', sans-serif">
              untuk melancarkan darah & kendurkan otot.
            </text>
          </g>
        </g>

        {/* CARD 3: TIDUR CUKUP 7-8 JAM */}
        <g transform={`translate(540, 950) scale(${Math.max(0, card3Spring)})`}>
          <rect
            x="-450"
            y="-95"
            width="900"
            height="190"
            rx="32"
            fill="#101a36"
            stroke="#3b82f6"
            strokeWidth="4"
            filter="url(#cardShadow7)"
          />

          {/* Left Icon Badge: Pillow & 100% Battery */}
          <g transform="translate(-350, 0)">
            <circle cx="0" cy="0" r="54" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="3.5" />
            <rect x="-26" y="-18" width="52" height="36" rx="8" fill="#1e3a8a" stroke="#93c5fd" strokeWidth="3" />
            <rect x="27" y="-8" width="6" height="16" rx="2" fill="#93c5fd" />
            <rect x="-22" y="-14" width="44" height="28" rx="5" fill="#22c55e" />
          </g>

          {/* Card Text Content */}
          <g transform="translate(-270, 0)">
            <rect x="0" y="-68" width="130" height="30" rx="15" fill="#2563eb" />
            <text x="65" y="-48" fontSize="18" fontWeight="800" fill="#eff6ff" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              SOLUSI #3
            </text>
            <text x="0" y="-12" fontSize="30" fontWeight="900" fill="#93c5fd" fontFamily="'Fredoka', sans-serif">
              TIDUR CUKUP 7-8 JAM
            </text>
            <text x="0" y="24" fontSize="22" fontWeight="700" fill="#e2e8f0" fontFamily="'Plus Jakarta Sans', sans-serif">
              Tidur lelap 7–8 jam per malam untuk
            </text>
            <text x="0" y="54" fontSize="22" fontWeight="600" fill="#bfdbfe" fontFamily="'Plus Jakarta Sans', sans-serif">
              mereset saraf serta kurangi asupan kafein.
            </text>
          </g>
        </g>

        {/* ── BOTTOM FLOATING RIBBON: RECOVERY SUMMARY (Y=1140, Closer to captions) ── */}
        <g transform={`translate(540, 1140) scale(${Math.max(0, card3Spring)})`}>
          <rect
            x="-460"
            y="-42"
            width="920"
            height="84"
            rx="22"
            fill="#064e3b"
            stroke="#10b981"
            strokeWidth="3.5"
            filter="drop-shadow(0 12px 30px rgba(16, 185, 129, 0.4))"
          />
          <text
            x="0"
            y="12"
            fontFamily="'Fredoka', sans-serif"
            fontSize="24"
            fontWeight="900"
            fill="#d1fae5"
            textAnchor="middle"
            letterSpacing="0.5px"
          >
            Cegah Myokymia: Istirahat Cukup & Kurangi Kafein! ✨
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
