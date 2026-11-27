import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene6_MagnesiumDeficiency: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Header Stamp Pop
  const stampPop = spring({
    frame: frame - 2,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  // 2. Showcase Card Spring
  const cardScale = spring({
    frame: frame - 6,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  // 3. Atom Mascot Bobbing Motion
  const mgFloatY = Math.sin(frame * 0.15) * 6;
  const caShakeX = (frame % 6 < 3 ? 1 : -1) * 2;

  return (
    <AbsoluteFill style={{ backgroundColor: '#050b14' }}>
      {/* ✨ 1. Animated Floating Particles (Emerald Theme) */}
      <ParticleBackground theme="emerald" />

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
          <radialGradient id="mgGrad6" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#0e7490" />
          </radialGradient>

          <radialGradient id="caGrad6" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fca5a5" />
            <stop offset="50%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#991b1b" />
          </radialGradient>

          <filter id="ionGlow6" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Header Stamp (Safe at Y=180) */}
        <g transform={`translate(540, 180) rotate(1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-320"
            y="-38"
            width="640"
            height="76"
            rx="28"
            fill="#042f2e"
            stroke="#14b8a6"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(20, 184, 166, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#ccfbf1"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            KURANG MINERAL MAGNESIUM?
          </text>
        </g>

        {/* 2. Organic Ion Balance Stage (Centered at Y=845, Closer to Captions) */}
        <g transform={`translate(540, 845) scale(${Math.max(0, cardScale)})`}>
          {/* Subtle Emerald/Teal Ambient Glow */}
          <circle cx="0" cy="-50" r="360" fill="rgba(20, 184, 166, 0.12)" filter="url(#ionGlow6)" />

          {/* Subtitle Badge */}
          <rect x="-280" y="-335" width="560" height="46" rx="23" fill="#042f2e" stroke="#2dd4bf" strokeWidth="2.5" />
          <text
            x="0"
            y="-305"
            fontSize="24"
            fontWeight="800"
            fill="#5eead4"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            ⚖️ KESEIMBANGAN ION OTOT TUBUH
          </text>

          {/* ══════ TWO SIDES: CALCIUM VS MAGNESIUM ══════ */}

          {/* LEFT SIDE: CALCIUM (Ca²⁺) = KONTRAKSI */}
          <g transform={`translate(-210, -75) translate(${caShakeX}, 0)`}>
            {/* Ion Sphere */}
            <circle cx="0" cy="0" r="90" fill="url(#caGrad6)" stroke="#b91c1c" strokeWidth="4" filter="url(#ionGlow6)" />
            {/* Angry Brow */}
            <line x1="-35" y1="-25" x2="-10" y2="-15" stroke="#450a0a" strokeWidth="6" strokeLinecap="round" />
            <line x1="35" y1="-25" x2="10" y2="-15" stroke="#450a0a" strokeWidth="6" strokeLinecap="round" />
            {/* Eyes */}
            <circle cx="-22" cy="-6" r="9" fill="#450a0a" />
            <circle cx="22" cy="-6" r="9" fill="#450a0a" />
            {/* Grimace Mouth */}
            <path d="M -25 24 Q 0 10 25 24" fill="none" stroke="#450a0a" strokeWidth="6" strokeLinecap="round" />

            {/* Chemical Symbol */}
            <text x="0" y="62" fontSize="32" fontWeight="900" fill="#ffffff" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              Ca²⁺
            </text>

            {/* Roomy Label Card */}
            <g transform="translate(0, 145)">
              <rect x="-170" y="-42" width="340" height="84" rx="22" fill="#450a0a" stroke="#ef4444" strokeWidth="3.5" />
              <text x="0" y="-8" fontSize="26" fontWeight="900" fill="#fca5a5" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                KALSIUM (Ca²⁺)
              </text>
              <text x="0" y="24" fontSize="22" fontWeight="800" fill="#fecaca" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
                Pemicu Kontraksi Otot
              </text>
            </g>
          </g>

          {/* VS BADGE IN MIDDLE */}
          <g transform="translate(0, -75)">
            <circle cx="0" cy="0" r="36" fill="#0f172a" stroke="#475569" strokeWidth="3.5" />
            <text x="0" y="11" fontSize="26" fontWeight="900" fill="#cbd5e1" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              VS
            </text>
          </g>

          {/* RIGHT SIDE: MAGNESIUM (Mg²⁺) = RELAKSASI */}
          <g transform={`translate(210, -75) translate(0, ${mgFloatY})`}>
            {/* Ion Sphere */}
            <circle cx="0" cy="0" r="90" fill="url(#mgGrad6)" stroke="#0891b2" strokeWidth="4" filter="url(#ionGlow6)" />
            {/* Serene / Friendly Smiling Face */}
            <path d="M -35 -10 Q -20 -22 -5 -10" fill="none" stroke="#083344" strokeWidth="5" strokeLinecap="round" />
            <path d="M 5 -10 Q 20 -22 35 -10" fill="none" stroke="#083344" strokeWidth="5" strokeLinecap="round" />
            <path d="M -22 18 Q 0 38 22 18" fill="none" stroke="#083344" strokeWidth="5" strokeLinecap="round" />

            {/* Chemical Symbol */}
            <text x="0" y="62" fontSize="32" fontWeight="900" fill="#ffffff" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              Mg²⁺
            </text>

            {/* Roomy Label Card */}
            <g transform="translate(0, 145)">
              <rect x="-170" y="-42" width="340" height="84" rx="22" fill="#042f2e" stroke="#14b8a6" strokeWidth="3.5" />
              <text x="0" y="-8" fontSize="26" fontWeight="900" fill="#5eead4" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
                MAGNESIUM (Mg²⁺)
              </text>
              <text x="0" y="24" fontSize="22" fontWeight="800" fill="#ccfbf1" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
                Pelepas Rem Relaksasi
              </text>
            </g>
          </g>

          {/* ══════ DEFICIT WARNING METER AT BOTTOM (Enlarged Text) ══════ */}
          <g transform="translate(0, 225)">
            {/* Meter Bar Container */}
            <rect x="-390" y="-32" width="780" height="64" rx="32" fill="#0a1924" stroke="#1e293b" strokeWidth="3" />
            {/* Active Drop Bar */}
            <rect x="-385" y="-26" width="250" height="52" rx="26" fill="#ef4444" />
            <text x="-260" y="8" fontSize="22" fontWeight="900" fill="#ffffff" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              LEVEL Mg²⁺ DROP! 📉
            </text>
            <text x="125" y="8" fontSize="22" fontWeight="800" fill="#e2e8f0" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Otot Terkunci di Mode Kontraksi
            </text>
          </g>

          {/* Bottom Summary Pill */}
          <g transform="translate(0, 310)">
            <rect x="-360" y="-24" width="720" height="48" rx="24" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.5" />
            <text x="0" y="8" fontSize="22" fontWeight="800" fill="#e0e7ff" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              💡 Tanpa Magnesium, Kalsium Bikin Otot Mata Terus Kejang Mikro
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
