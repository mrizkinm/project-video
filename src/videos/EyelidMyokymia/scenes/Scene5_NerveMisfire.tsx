import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene5_NerveMisfire: React.FC = () => {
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

  // 3. Electrical Action Potential Pulse
  const sparkOffset = (frame * 24) % 600;
  const jitterY = (frame % 4 < 2 ? 1 : -1) * 3;
  const flashAlpha = 0.4 + Math.sin(frame * 0.8) * 0.4;

  return (
    <AbsoluteFill style={{ backgroundColor: '#050b14' }}>
      {/* ✨ 1. Animated Floating Particles (Rose/Red Theme) */}
      <ParticleBackground theme="rose" />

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
          <linearGradient id="axonGrad5" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>

          <linearGradient id="musclePlateGrad5" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#9f1239" />
          </linearGradient>

          <filter id="electricZap5" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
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
            fill="#450a0a"
            stroke="#ef4444"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(239, 68, 68, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#fee2e2"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            KONSLETING SARAF MIKRO ⚡
          </text>
        </g>

        {/* 2. Organic Neuromuscular Stage (Centered at Y=845, Closer to Captions) */}
        <g transform={`translate(540, 845) scale(${Math.max(0, cardScale)})`}>
          {/* Subtle Electric Ambient Glow */}
          <circle cx="0" cy="-50" r="360" fill="rgba(239, 68, 68, 0.10)" filter="url(#electricZap5)" />

          {/* Subtitle Badge */}
          <rect x="-280" y="-335" width="560" height="46" rx="23" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.5" />
          <text
            x="0"
            y="-305"
            fontSize="24"
            fontWeight="800"
            fill="#c7d2fe"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            🔬 NEUROMUSCULAR JUNCTION OVERLOAD
          </text>

          {/* ══════ MOTOR AXON (Top Cable Section) ══════ */}
          <g transform="translate(0, -170)">
            {/* Guide line & myelin sheaths */}
            <line x1="-360" y1="0" x2="360" y2="0" stroke="#0f172a" strokeWidth="26" strokeLinecap="round" />
            {[-280, -140, 0, 140, 280].map((mx, idx) => (
              <g key={idx} transform={`translate(${mx}, 0)`}>
                <rect x="-55" y="-24" width="110" height="48" rx="14" fill="#0369a1" stroke="#38bdf8" strokeWidth="3" />
                <line x1="-40" y1="0" x2="40" y2="0" stroke="#7dd3fc" strokeWidth="3.5" strokeDasharray="6 4" />
              </g>
            ))}

            {/* Roomy Axon Label Pill */}
            <rect x="-190" y="-76" width="380" height="44" rx="22" fill="#082f49" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="0" y="-48" fontSize="22" fontWeight="900" fill="#bae6fd" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              SERAT SARAF MOTORIK (AXON)
            </text>

            {/* Erratic Electrical Sparks Traversing */}
            <g transform={`translate(${sparkOffset - 300}, 0)`} filter="url(#electricZap5)">
              <polygon points="0,-24 8,-4 22,-8 10,8 18,24 2,12 -10,24 -4,8 -20,-2 -4,-6" fill="#facc15" />
            </g>
          </g>

          {/* ══════ SYNAPSE TERMINAL (Middle Bouton Section) ══════ */}
          <g transform="translate(0, -20)">
            {/* Terminal Bulb */}
            <path
              d="M -50 -100 L -50 -45 C -120 -15 -130 55 0 75 C 130 55 120 -15 50 -45 L 50 -100 Z"
              fill="#0284c7"
              stroke="#38bdf8"
              strokeWidth="4"
            />
            {/* Inner glow */}
            <ellipse cx="0" cy="25" rx="60" ry="35" fill="#38bdf8" fillOpacity="0.3" />

            {/* Neurotransmitter Vesicles (ACh Bubbles Bursting) */}
            {[-45, -20, 0, 25, 50, -30, 20].map((vx, i) => (
              <circle
                key={i}
                cx={vx}
                cy={45 + ((frame * 3 + i * 20) % 70)}
                r="8"
                fill="#facc15"
                stroke="#ca8a04"
                strokeWidth="2"
              />
            ))}

            {/* Electric Misfire Flash */}
            <g filter="url(#electricZap5)" opacity={flashAlpha}>
              <path
                d="M -70 85 Q -30 115 0 90 Q 40 125 70 90"
                fill="none"
                stroke="#facc15"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* ══════ MUSCLE FIBERS UNDERNEATH (Spacious Section) ══════ */}
          <g transform={`translate(0, 165) translate(0, ${jitterY})`}>
            {/* Muscle Surface Plate */}
            <rect
              x="-390"
              y="-15"
              width="780"
              height="88"
              rx="22"
              fill="url(#musclePlateGrad5)"
              stroke="#fb7185"
              strokeWidth="4"
            />

            {/* Muscle Fiber Striations */}
            {[-330, -260, -190, -120, -50, 20, 90, 160, 230, 300].map((sx, i) => (
              <line key={i} x1={sx} y1="-5" x2={sx + 10} y2="65" stroke="#fecdd3" strokeWidth="3.5" strokeOpacity="0.4" />
            ))}

            {/* Muscle Receptors */}
            {[-90, -45, 0, 45, 90].map((rx, i) => (
              <path
                key={i}
                d={`M ${rx - 14} -15 C ${rx - 14} -30 ${rx + 14} -30 ${rx + 14} -15`}
                fill="#fda4af"
                stroke="#f43f5e"
                strokeWidth="3.5"
              />
            ))}

            {/* Roomy Muscle Title */}
            <text x="0" y="40" fontSize="24" fontWeight="900" fill="#ffffff" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              SERAT OTOT BERKONTRAKSI CEPAT (KEJANG MIKRO)
            </text>
          </g>

          {/* ══════ ALERT STATUS FOOTER (Roomy, High Contrast) ══════ */}
          <g transform="translate(0, 285)">
            <rect
              x="-390"
              y="-30"
              width="780"
              height="60"
              rx="30"
              fill="#270707"
              stroke="#ef4444"
              strokeWidth="3.5"
            />
            <text
              x="0"
              y="9"
              fontSize="24"
              fontWeight="900"
              fill="#fca5a5"
              textAnchor="middle"
              fontFamily="'Plus Jakarta Sans', sans-serif"
            >
              ⚠️ SINYAL KACAU: OTOT MERESPON TANPA PERINTAH OTAK
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
