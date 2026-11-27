import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene3_MedicalIdentity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Header Stamp Pop
  const stampPop = spring({
    frame: frame - 2,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  // 2. Central HUD Card Entrance
  const cardScale = spring({
    frame: frame - 6,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  // 3. Muscle Twitch Wave & Electric Spark Pulse
  const twitchWave = Math.sin(frame * 1.6) * 4;
  const zapOpacity = 0.5 + Math.sin(frame * 1.2) * 0.5;

  return (
    <AbsoluteFill style={{ backgroundColor: '#050b14' }}>
      {/* ✨ 1. Animated Floating Particles (Cyber Theme) */}
      <ParticleBackground theme="cyber" />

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
          <radialGradient id="irisGrad3" cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="45%" stopColor="#0284c7" />
            <stop offset="90%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#082f49" />
          </radialGradient>

          <linearGradient id="muscleGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="50%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#e11d48" />
          </linearGradient>

          <linearGradient id="hudCardGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0c192e" />
            <stop offset="100%" stopColor="#071120" />
          </linearGradient>

          <filter id="electricGlow3" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Header Stamp (Safe at Y=175) */}
        <g transform={`translate(540, 175) rotate(1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-310"
            y="-38"
            width="620"
            height="76"
            rx="28"
            fill="#082f49"
            stroke="#38bdf8"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(56, 189, 248, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#e0f2fe"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            DIAGNOSIS MEDIS: MYOKYMIA
          </text>
        </g>

        {/* 2. Organic Kurzgesagt Science Stage (Centered at Y=845, Closer to Captions) */}
        <g transform={`translate(540, 845) scale(${Math.max(0, cardScale)})`}>
          {/* Futuristic Radial Glow Behind Eye Anatomy */}
          <circle cx="0" cy="-50" r="370" fill="rgba(2, 132, 199, 0.12)" filter="url(#electricGlow3)" />

          {/* Subtitle Badge */}
          <rect x="-260" y="-335" width="520" height="46" rx="23" fill="#0f2744" stroke="#38bdf8" strokeWidth="2.5" />
          <text
            x="0"
            y="-305"
            fontSize="24"
            fontWeight="800"
            fill="#7dd3fc"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            🔬 ANATOMI MIKRO OTOT MATA
          </text>

          {/* ═══════ EYE ANATOMY DIAGRAM ═══════ */}
          <g transform="translate(0, -50)">
            {/* Background Orbit Guide Rings */}
            <ellipse cx="0" cy="0" rx="330" ry="210" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="8 8" />
            <ellipse cx="0" cy="0" rx="370" ry="240" fill="none" stroke="#0f172a" strokeWidth="3" />

            {/* ORBICULARIS OCULI MUSCLE BANDS (Coral Pink Striated Rings) */}
            <g>
              {/* Outer Muscle Ring */}
              <ellipse
                cx="0"
                cy="0"
                rx="310"
                ry="195"
                fill="none"
                stroke="url(#muscleGrad3)"
                strokeWidth="30"
                strokeOpacity="0.45"
              />
              {/* Inner Muscle Ring */}
              <ellipse
                cx="0"
                cy="0"
                rx="270"
                ry="160"
                fill="none"
                stroke="url(#muscleGrad3)"
                strokeWidth="24"
                strokeOpacity="0.75"
              />
              {/* Lower Eyelid Twitching Zone (Target Fasciculation Area) */}
              <path
                d="M -240 55 Q 0 165 240 55"
                fill="none"
                stroke="#f43f5e"
                strokeWidth="36"
                strokeLinecap="round"
                filter="url(#electricGlow3)"
              />
              {/* Electric Zap Pulse along Lower Muscle */}
              <path
                d="M -210 60 Q 0 170 210 60"
                fill="none"
                stroke="#facc15"
                strokeWidth="6"
                strokeDasharray="20 15"
                strokeDashoffset={frame * 8}
                opacity={zapOpacity}
              />
            </g>

            {/* EYEBALL (Sclera) */}
            <path
              d="M -210 0 C -120 -105 120 -105 210 0 C 120 105 -120 105 -210 0 Z"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="5"
            />

            {/* IRIS */}
            <circle cx="0" cy="0" r="70" fill="url(#irisGrad3)" stroke="#082f49" strokeWidth="3" />

            {/* PUPIL & LIGHT REFLECTION */}
            <circle cx="0" cy="0" r="30" fill="#0f172a" />
            <circle cx="-12" cy="-12" r="10" fill="#ffffff" opacity="0.9" />
            <circle cx="10" cy="8" r="5" fill="#ffffff" opacity="0.7" />

            {/* UPPER EYELID LINE & EYELASHES */}
            <path
              d="M -210 0 C -120 -110 120 -110 210 0"
              fill="none"
              stroke="#0f172a"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Eyelashes */}
            {[-140, -90, -40, 10, 60, 110, 150].map((lx, i) => (
              <line
                key={i}
                x1={lx}
                y1={-52 - Math.sin((lx + 150) / 300 * Math.PI) * 45}
                x2={lx + (lx < 0 ? -12 : 12)}
                y2={-72 - Math.sin((lx + 150) / 300 * Math.PI) * 45}
                stroke="#0f172a"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}

            {/* LOWER EYELID TWITCH JITTER */}
            <g transform={`translate(0, ${twitchWave})`}>
              <path
                d="M -190 20 C -100 90 100 90 190 20"
                fill="none"
                stroke="#0284c7"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {/* Electric Spasms Sparks */}
              <g transform="translate(40, 75)" filter="url(#electricGlow3)">
                <polygon points="0,-16 6,-2 18,-6 8,6 14,18 2,10 -8,18 -4,6 -16,-2 -4,-4" fill="#facc15" />
              </g>
              <g transform="translate(-60, 78)" filter="url(#electricGlow3)">
                <polygon points="0,-12 4,-1 14,-4 6,5 10,14 1,8 -6,14 -3,4 -12,-1 -3,-3" fill="#facc15" />
              </g>
            </g>
          </g>

          {/* ═══════ EXPLANATORY LABELS & METRICS (Bottom of Card) ═══════ */}
          {/* Label 1: Otot Orbicularis Oculi */}
          <g transform="translate(-210, 220)">
            <rect x="-185" y="-40" width="370" height="80" rx="22" fill="#1e1b4b" stroke="#818cf8" strokeWidth="3" />
            <text x="0" y="-8" fontSize="24" fontWeight="900" fill="#c7d2fe" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              OTOT ORBICULARIS OCULI
            </text>
            <text x="0" y="22" fontSize="20" fontWeight="700" fill="#a5b4fc" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Cincin Otot Kelopak Mata
            </text>
          </g>

          {/* Label 2: Kejang Mikro (Fasciculation) */}
          <g transform="translate(210, 220)">
            <rect x="-185" y="-40" width="370" height="80" rx="22" fill="#3b0764" stroke="#e879f9" strokeWidth="3" />
            <text x="0" y="-8" fontSize="24" fontWeight="900" fill="#f5d0fe" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              FASIKULASI MIKRO ⚡
            </text>
            <text x="0" y="22" fontSize="20" fontWeight="700" fill="#f0abfc" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              Kedutan Spontan Serat Otot
            </text>
          </g>

          {/* Metric Pill at Bottom Center */}
          <g transform="translate(0, 310)">
            <rect x="-290" y="-24" width="580" height="48" rx="24" fill="#042f2e" stroke="#14b8a6" strokeWidth="2.5" />
            <text x="0" y="8" fontSize="22" fontWeight="800" fill="#5eead4" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif">
              BENIGN (JINAK) • 100% TIDAK BERBAHAYA
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
