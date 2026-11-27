import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';

export const Scene7_SocialValidation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampPop = spring({
    frame: frame - 4,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  const medalPop = spring({
    frame: frame - 10,
    fps,
    config: { damping: 11, stiffness: 130 },
  });

  const bubbleLeftPop = spring({
    frame: frame - 14,
    fps,
    config: { damping: 11, stiffness: 130 },
  });

  const bubbleRightPop = spring({
    frame: frame - 18,
    fps,
    config: { damping: 11, stiffness: 130 },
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
          <filter id="goldMedalGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="medalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>
        </defs>

        {/* 1. TOP HEADER STAMP: Validasi Otak Sehat (Safe at Y=160) */}
        <g transform={`translate(540, 160) rotate(-1.5) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-310"
            y="-38"
            width="620"
            height="76"
            rx="26"
            fill="#0f172a"
            stroke="#facc15"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(250, 204, 21, 0.45))"
          />
          <text
            x="0"
            y="12"
            fill="#fef08a"
            fontSize="30"
            fontWeight="900"
            textAnchor="middle"
            fontFamily="'Fredoka', sans-serif"
            letterSpacing="1"
          >
            BUKTI ILMIAH: EMPATI SEHAT! ✨
          </text>
        </g>

        {/* 2. CERTIFIED GOLDEN MEDAL (Centered at Y=280, label ends at Y=350, well above character head at Y=410) */}
        <g transform={`translate(540, 275) scale(${Math.max(0, medalPop)})`}>
          {/* Glowing Aura Ring */}
          <circle cx="0" cy="0" r="75" fill="rgba(250, 204, 21, 0.15)" filter="url(#goldMedalGlow)" />
          {/* Medal Outer Frame */}
          <circle cx="0" cy="0" r="58" fill="url(#medalGrad)" stroke="#ca8a04" strokeWidth="4" />
          <circle cx="0" cy="0" r="48" fill="#0f172a" stroke="#fef08a" strokeWidth="2.5" />
          {/* Medal Star */}
          <polygon points="0,-16 4,-6 15,-6 7,2 10,12 0,6 -10,12 -7,2 -15,-6 -4,-6" fill="#facc15" />

          {/* Golden Badge Label (Safe at y=65, ends at Y=355) */}
          <g transform="translate(0, 65)">
            <rect x="-160" y="-18" width="320" height="36" rx="18" fill="#065f46" stroke="#34d399" strokeWidth="2.5" />
            <text x="0" y="6" fill="#ecfdf5" fontSize="17" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              OTAK SOSIAL BEKERJA BAIK
            </text>
          </g>
        </g>

        {/* 3. FLOATING POSITIVE VALIDATION BUBBLES */}
        {/* Left Bubble */}
        <g transform={`translate(210, 560) scale(${Math.max(0, bubbleLeftPop)})`}>
          <rect
            x="-165"
            y="-38"
            width="330"
            height="76"
            rx="22"
            fill="#064e3b"
            stroke="#10b981"
            strokeWidth="3"
            filter="drop-shadow(0px 8px 20px rgba(0,0,0,0.45))"
          />
          <text x="0" y="-6" fill="#a7f3d0" fontSize="18" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            "Kamu peka sesama!"
          </text>
          <text x="0" y="19" fill="#ffffff" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            Ikatan Sosial Kuat 💖
          </text>
        </g>

        {/* Right Bubble */}
        <g transform={`translate(870, 560) scale(${Math.max(0, bubbleRightPop)})`}>
          <rect
            x="-165"
            y="-38"
            width="330"
            height="76"
            rx="22"
            fill="#0f172a"
            stroke="#38bdf8"
            strokeWidth="3"
            filter="drop-shadow(0px 8px 20px rgba(0,0,0,0.45))"
          />
          <text x="0" y="-6" fill="#bae6fd" fontSize="18" fontWeight="800" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
            "Neuron cermin aktif!"
          </text>
          <text x="0" y="19" fill="#38bdf8" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
            Refleks Alami 🧠
          </text>
        </g>

        {/* 4. PROUD MAIN CHARACTER (Positioned at Y=750, soles at Y=1016, safe above ribbon) */}
        {/* Ground shadow directly beneath soles */}
        <ellipse cx="540" cy="1018" rx="130" ry="16" fill="#000000" opacity="0.65" filter="blur(6px)" />

        <g transform="translate(540, 750)">
          <MainCharacter
            mood="happy"
            holdingItem="none"
            scale={1.25}
          />
          {/* Sparkle hearts around character */}
          {[-120, 120].map((sX, i) => (
            <path
              key={i}
              d="M 0 -10 C -12 -28 -28 -10 -12 6 L 0 18 L 12 6 C 28 -10 12 -28 0 -10 Z"
              transform={`translate(${sX}, -130) scale(0.9)`}
              fill="#34d399"
              opacity={0.85}
            />
          ))}
        </g>

        {/* 5. FLOATING BOTTOM SUMMARY RIBBON (At Y=1140, ends at Y=1182, 82px below soles) */}
        <g transform="translate(540, 1140)">
          <rect
            x="-460"
            y="-42"
            width="920"
            height="84"
            rx="22"
            fill="#064e3b"
            stroke="#10b981"
            strokeWidth="3.5"
            filter="drop-shadow(0 12px 28px rgba(16, 185, 129, 0.45))"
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
            Nguap Menular = Otak Punya Empati Sosial yang Sehat! ✨
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
