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
      <ParticleBackground theme="indigo" />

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
          <linearGradient id="outroCtaGrad5" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>

          <filter id="ctaShadow5" x="-20%" y="-20%" width="140%" height="140%">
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
            fill="#1e1b4b"
            stroke="#818cf8"
            strokeWidth="3.5"
            filter="drop-shadow(0px 8px 24px rgba(129, 140, 248, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#e0e7ff"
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
          {/* Floating Zzz / Yawn mood particles */}
          {['Z', 'z', 'z'].map((item, idx) => {
            const floatOffset = ((frame * 2.2 + idx * 30) % 90);
            return (
              <text
                key={idx}
                x={70 + idx * 20}
                y={-120 - floatOffset}
                fill="#a5b4fc"
                fontSize={20 + idx * 3}
                fontWeight="900"
                fontFamily="'Fredoka', sans-serif"
                opacity={1 - floatOffset / 90}
              >
                {item}
              </text>
            );
          })}
        </g>

        <g transform="translate(700, 520)">
          <BrainMascot mood="happy" scale={0.88} glasses={true} />
        </g>

        {/* 3. Interactive Poll Options (Centered at Y=890, safe < 1220) */}
        <g transform={`translate(540, 890) scale(${Math.max(0, pollSpring)})`}>
          {/* Option A: 1 - 2 Kali */}
          <g transform="translate(-215, 0)">
            <rect
              x="-195"
              y="-65"
              width="390"
              height="130"
              rx="24"
              fill="#1e1b4b"
              stroke="#818cf8"
              strokeWidth="3.5"
              filter="url(#ctaShadow5)"
            />
            <text x="0" y="-12" fontSize="28" fontWeight="900" fill="#c7d2fe" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              🥱 1 - 2 KALI
            </text>
            <text x="0" y="24" fontSize="18" fontWeight="700" fill="#e0e7ff" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Peka & Empati Tinggi! ✨
            </text>
          </g>

          {/* Option B: Kebal Total */}
          <g transform="translate(215, 0)">
            <rect
              x="-195"
              y="-65"
              width="390"
              height="130"
              rx="24"
              fill="#0f172a"
              stroke="#38bdf8"
              strokeWidth="3.5"
              filter="url(#ctaShadow5)"
            />
            <text x="0" y="-12" fontSize="28" fontWeight="900" fill="#7dd3fc" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              🛡️ KEBAL TOTAL
            </text>
            <text x="0" y="24" fontSize="18" fontWeight="700" fill="#bae6fd" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Hati Baja atau Ngantuk Berat? 😴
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
            fill="url(#outroCtaGrad5)"
            stroke="#ffffff"
            strokeWidth="3.5"
            filter="url(#ctaShadow5)"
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
          <rect x="-260" y="-22" width="520" height="44" rx="22" fill="#0f172a" stroke="#818cf8" strokeWidth="2" />
          <text
            x="0"
            y="7"
            fontSize="18"
            fontWeight="800"
            fill="#a5b4fc"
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
