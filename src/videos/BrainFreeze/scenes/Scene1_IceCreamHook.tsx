import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';

/**
 * Scene 1: Hook Keresahan — Dahi Tertusuk Es (Brain Freeze Hook)
 * Konsep: Karakter menikmati es krim di kafe gelato cerah & hangat,
 * mendadak kepalanya membeku dan dahi serasa tertusuk jarum es beku!
 */
export const Scene1_IceCreamHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring animation
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Frost shock vibration (brain freeze pulse)
  const freezeShake = frame > 15 ? Math.sin(frame * 0.9) * (frame < 55 ? 5 : 2.5) : 0;
  const freezeOpacity = interpolate(frame, [15, 30], [0, 0.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a', overflow: 'hidden' }}>
      {/* ── 1. VIBRANT GELATO CAFE SCENE (FULL SVG CANVAS) ── */}
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          width: '1080px',
          height: '1920px',
        }}
      >
        <defs>
          {/* Cafe Wall Gradient */}
          <linearGradient id="cafeWallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          {/* Warm Lamp Glow */}
          <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>

          {/* Wood Counter Gradient */}
          <linearGradient id="woodCounter" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9a3412" />
            <stop offset="25%" stopColor="#78350f" />
            <stop offset="70%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c0a00" />
          </linearGradient>

          {/* Glow Zap filter */}
          <filter id="glowZap" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Base Wall */}
        <rect width="1080" height="1920" fill="url(#cafeWallGrad)" />

        {/* Cafe Wall Wooden Wainscoting Paneling (Middle-Bottom) */}
        <rect x="0" y="860" width="1080" height="500" fill="#1e2230" opacity="0.65" />
        <line x1="0" y1="860" x2="1080" y2="860" stroke="#334155" strokeWidth="6" />
        <line x1="0" y1="1060" x2="1080" y2="1060" stroke="#334155" strokeWidth="3" opacity="0.5" />
        {[100, 220, 340, 460, 580, 700, 820, 940, 1060].map((x) => (
          <line key={x} x1={x} y1="860" x2={x} y2="1360" stroke="#334155" strokeWidth="2.5" opacity="0.3" />
        ))}

        {/* ── CHALKBOARD CAFE MENU (Ringkas, Tebal, Bersih) ── */}
        <g transform="translate(140, 280)">
          {/* Board Frame */}
          <rect x="0" y="0" width="800" height="260" rx="20" fill="#1a1f2c" stroke="#475569" strokeWidth="6" />
          <rect x="12" y="12" width="776" height="236" rx="14" fill="#0b0f19" />

          {/* Chalkboard Header */}
          <text
            x="400"
            y="65"
            textAnchor="middle"
            fill="#facc15"
            fontFamily="Fredoka"
            fontSize="34"
            fontWeight="bold"
            letterSpacing="2"
          >
            🍨 GELATO &amp; BOBA 🧋
          </text>
          <line x1="160" y1="88" x2="640" y2="88" stroke="#facc15" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.75" />

          {/* Big Punchy Items */}
          <text x="400" y="150" textAnchor="middle" fill="#38bdf8" fontFamily="Fredoka" fontSize="30" fontWeight="bold">
            EXTRA ICE: -18°C ❄️
          </text>

          <text x="400" y="205" textAnchor="middle" fill="#f43f5e" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="bold">
            ⚠️ Awas Sensasi Beku Mendadak!
          </text>
        </g>

        {/* ── 2 WARM HANGING PENDANT LAMPS ── */}
        <g transform="translate(190, 0)">
          <line x1="0" y1="0" x2="0" y2="240" stroke="#64748b" strokeWidth="3.5" />
          <path d="M -35 240 L 35 240 L 22 280 L -22 280 Z" fill="#334155" stroke="#475569" strokeWidth="2" />
          <circle cx="0" cy="285" r="14" fill="#fef08a" />
          <circle cx="0" cy="290" r="130" fill="url(#lampGlow)" />
        </g>

        <g transform="translate(890, 0)">
          <line x1="0" y1="0" x2="0" y2="240" stroke="#64748b" strokeWidth="3.5" />
          <path d="M -35 240 L 35 240 L 22 280 L -22 280 Z" fill="#334155" stroke="#475569" strokeWidth="2" />
          <circle cx="0" cy="285" r="14" fill="#fef08a" />
          <circle cx="0" cy="290" r="130" fill="url(#lampGlow)" />
        </g>

        {/* ── 2. MAIN CHARACTER (Center Behind Table at translate 540, 1020) ── */}
        <g
          transform={`translate(${540 + freezeShake}, 1020) scale(${enterSpring})`}
          filter="drop-shadow(0 15px 30px rgba(0,0,0,0.6))"
        >
          <MainCharacter
            mood="shocked"
            sweatDrop={true}
            scale={1.62}
          />

          {/* Brain Freeze Frost & Lightning at Forehead */}
          <g opacity={freezeOpacity} transform="translate(0, -210)">
            <path d="M -30 0 L -75 -20 L -95 -5" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M -40 -30 L -80 -45" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M 30 0 L 75 -20 L 95 -5" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 40 -30 L 80 -45" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path
              d="M -5 -70 L 10 -40 L -5 -25 L 15 5"
              stroke="#facc15"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              filter="url(#glowZap)"
            />
            <text x="-105" y="-30" fontSize="30">❄️</text>
            <text x="85" y="-30" fontSize="30">❄️</text>
          </g>
        </g>

        {/* ── CAFE TABLE SURFACE (Grounded at Y=1160) ── */}
        <g transform="translate(0, 1160)">
          <rect x="0" y="0" width="1080" height="26" fill="#b45309" />
          <rect x="0" y="26" width="1080" height="150" fill="url(#woodCounter)" />
          <rect x="0" y="176" width="1080" height="30" fill="#000000" opacity="0.5" />
        </g>

        {/* ── COUNTER PROPS LEFT: ICE CREAM ON STAND (At Y=1000) ── */}
        <g transform="translate(200, 1000)" filter="drop-shadow(0 10px 15px rgba(0,0,0,0.4))">
          <ellipse cx="60" cy="165" rx="45" ry="10" fill="#000000" opacity="0.3" />
          <path d="M 30 160 L 90 160 L 65 95 L 55 95 Z" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="2" />
          <ellipse cx="60" cy="95" rx="35" ry="8" fill="#64748b" stroke="#cbd5e1" strokeWidth="2" />

          {/* Waffle Cone in Stand */}
          <polygon points="30,85 90,85 60,175" fill="#d97706" stroke="#92400e" strokeWidth="3.5" />
          <line x1="38" y1="95" x2="80" y2="150" stroke="#b45309" strokeWidth="2" />
          <line x1="82" y1="95" x2="40" y2="150" stroke="#b45309" strokeWidth="2" />

          {/* Lower Scoop */}
          <circle cx="60" cy="70" r="34" fill="#2dd4bf" stroke="#0f766e" strokeWidth="3" />
          <circle cx="48" cy="62" r="4" fill="#451a03" />
          <circle cx="72" cy="66" r="4" fill="#451a03" />

          {/* Top Scoop */}
          <circle cx="60" cy="35" r="30" fill="#f43f5e" stroke="#9f1239" strokeWidth="3" />
          <path
            d="M 38 35 Q 45 55 50 42 Q 56 62 62 42 Q 70 58 78 37 Q 86 35 88 35"
            fill="#451a03"
            stroke="#451a03"
            strokeWidth="2.5"
          />
          <ellipse cx="50" cy="22" rx="8" ry="4" fill="#ffffff" opacity="0.6" transform="rotate(-25 50 22)" />
          <circle cx="60" cy="5" r="8" fill="#38bdf8" opacity="0.45" />
          <circle cx="72" cy="-3" r="6" fill="#bae6fd" opacity="0.55" />
        </g>

        {/* ── COUNTER PROPS RIGHT: ICED BOBA CUP (At Y=1020) ── */}
        <g transform="translate(840, 1020)" filter="drop-shadow(0 10px 15px rgba(0,0,0,0.4))">
          <ellipse cx="40" cy="155" rx="50" ry="12" fill="#000000" opacity="0.35" />
          <path d="M 0 0 L 80 0 L 68 150 L 12 150 Z" fill="#38bdf8" fillOpacity="0.25" stroke="#bae6fd" strokeWidth="3" />
          <path d="M 4 35 L 76 35 L 67 148 L 13 148 Z" fill="#d97706" fillOpacity="0.85" />
          <rect x="18" y="45" width="22" height="20" rx="4" fill="#ffffff" fillOpacity="0.65" stroke="#bae6fd" strokeWidth="2" />
          <rect x="42" y="55" width="20" height="20" rx="4" fill="#ffffff" fillOpacity="0.65" stroke="#bae6fd" strokeWidth="2" />
          <circle cx="25" cy="130" r="7" fill="#1c1917" />
          <circle cx="42" cy="135" r="8" fill="#1c1917" />
          <circle cx="58" cy="128" r="7" fill="#1c1917" />
          <circle cx="34" cy="118" r="7" fill="#1c1917" />
          <line x1="45" y1="-25" x2="35" y2="145" stroke="#f43f5e" strokeWidth="10" strokeLinecap="round" />
        </g>

        {/* ── COMIC ACTION BADGE: "NYUT-NYUT! ❄️" (Safe at Y=740, X=750) ── */}
        <g transform={`translate(750, 750) rotate(10) scale(${interpolate(frame, [15, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`}>
          <rect
            x="-110"
            y="-36"
            width="220"
            height="72"
            rx="24"
            fill="#0f172a"
            stroke="#38bdf8"
            strokeWidth="4"
            filter="drop-shadow(0 8px 24px rgba(56, 189, 248, 0.5))"
          />
          <text
            x="0"
            y="12"
            textAnchor="middle"
            fill="#38bdf8"
            fontFamily="Fredoka"
            fontSize="28"
            fontWeight="bold"
            letterSpacing="1.5"
          >
            NYUT-NYUT! ❄️
          </text>
        </g>
      </svg>

      {/* ── 3. COLD FROST VIGNETTE AT EDGES ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 25%, transparent 55%, rgba(56, 189, 248, 0.2) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── 4. POP-SCIENCE TOP HEADER STAMP (100% 1 Baris Saja) ── */}
      <div
        style={{
          position: 'absolute',
          top: '180px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            backgroundColor: '#0284c7',
            border: '4px solid #bae6fd',
            borderRadius: '999px',
            padding: '14px 50px',
            boxShadow: '0 12px 30px rgba(2, 132, 199, 0.5)',
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'Fredoka',
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#ffffff',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            KENA BRAIN FREEZE! 🥶
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
