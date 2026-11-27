import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { BrainMascot } from '../../../shared/characters/BrainMascot';

export const Scene8_OutroCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Header Stamp Animation
  const stampPop = spring({
    frame: frame - 2,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  // 2. Poll cards entrance
  const pollSpring = spring({
    frame: frame - 6,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  // 3. CTA button pulse
  const ctaScale = 1 + Math.sin(frame * 0.25) * 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: '#030712' }}>
      <ParticleBackground theme="amber" />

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
          <linearGradient id="outroCtaGrad6" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="50%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>

          <filter id="ctaShadow6" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Header Stamp (Safe at Y=160, well above character head) */}
        <g transform={`translate(540, 160) rotate(-1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-270"
            y="-36"
            width="540"
            height="72"
            rx="26"
            fill="#451a03"
            stroke="#f59e0b"
            strokeWidth="3.5"
            filter="drop-shadow(0px 8px 24px rgba(245, 158, 11, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#fde047"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            POLL @TIBATIBAPAHAM 💬
          </text>
        </g>

        {/* 2. Character & Mascot Stage (Centered around Y=530, soles at Y=764, head well below header) */}
        {/* Ground Contact Shadows directly under soles */}
        <ellipse cx="380" cy="766" rx="105" ry="13" fill="rgba(0,0,0,0.55)" filter="blur(6px)" />
        <ellipse cx="700" cy="620" rx="70" ry="12" fill="rgba(0,0,0,0.45)" filter="blur(5px)" />

        <g transform="translate(380, 530)">
          <MainCharacter
            mood="happy"
            scale={1.10}
          />
          {/* Cute White Milk Moustache on Face */}
          <path
            d="M -16 -115 Q 0 -107 16 -115 Q 9 -120 0 -117 Q -9 -120 -16 -115 Z"
            fill="#ffffff"
            stroke="#e2e8f0"
            strokeWidth="1.5"
          />
          {/* Glass of Cold Milk held beside character */}
          <g transform="translate(100, -25)">
            <rect x="-18" y="-26" width="36" height="52" rx="6" fill="#ffffff" opacity="0.95" stroke="#38bdf8" strokeWidth="2" />
            <path d="M -15 -20 L 15 -20" stroke="#bae6fd" strokeWidth="3" />
            <text x="0" y="6" fill="#0284c7" fontSize="11" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              MILK
            </text>
          </g>
        </g>

        <g transform="translate(700, 520)">
          <BrainMascot mood="happy" scale={0.88} />
        </g>

        {/* 3. Interactive Poll Options (Centered at Y=890, safe < 1220) */}
        <g transform={`translate(540, 890) scale(${Math.max(0, pollSpring)})`}>
          {/* Option A: Mie Level Dewa */}
          <g transform="translate(-215, 0)">
            <rect
              x="-195"
              y="-65"
              width="390"
              height="130"
              rx="24"
              fill="#270707"
              stroke="#ef4444"
              strokeWidth="3.5"
              filter="url(#ctaShadow6)"
            />
            <text x="0" y="-12" fontSize="28" fontWeight="900" fill="#fca5a5" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              🍜 MIE LEVEL DEWA
            </text>
            <text x="0" y="24" fontSize="18" fontWeight="700" fill="#fecaca" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Pernah nangis tersiksa? 😭
            </text>
          </g>

          {/* Option B: Sambal Bawang */}
          <g transform="translate(215, 0)">
            <rect
              x="-195"
              y="-65"
              width="390"
              height="130"
              rx="24"
              fill="#451a03"
              stroke="#f59e0b"
              strokeWidth="3.5"
              filter="url(#ctaShadow6)"
            />
            <text x="0" y="-12" fontSize="28" fontWeight="900" fill="#fde047" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              🌶️ SAMBAL BAWANG
            </text>
            <text x="0" y="24" fontSize="18" fontWeight="700" fill="#fef08a" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Nyerah cari susu dingin! 🥛
            </text>
          </g>
        </g>

        {/* 4. Large CTA Comment Button (Centered at Y=1030, safe from 1220 max) */}
        <g transform={`translate(540, 1030) scale(${ctaScale})`}>
          <rect
            x="-380"
            y="-40"
            width="760"
            height="80"
            rx="40"
            fill="url(#outroCtaGrad6)"
            stroke="#ffffff"
            strokeWidth="3.5"
            filter="url(#ctaShadow6)"
          />
          <text
            x="0"
            y="12"
            fontSize="26"
            fontWeight="900"
            fill="#ffffff"
            textAnchor="middle"
            letterSpacing="0.5"
            fontFamily="'Fredoka', sans-serif"
          >
            👇 TULIS DI KOMENTAR SEKARANG!
          </text>
        </g>

        {/* 5. Channel Follow Pill (Centered at Y=1140, safe < 1220) */}
        <g transform="translate(540, 1140)">
          <rect x="-260" y="-22" width="520" height="44" rx="22" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
          <text
            x="0"
            y="7"
            fontSize="18"
            fontWeight="800"
            fill="#7dd3fc"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            FOLLOW @TibaTibaPaham • TIBA-TIBA PAHAM SAINS
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
