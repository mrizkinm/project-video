import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 5: Glitch Saraf Trigeminal — Cross-Talk V1 & V2
 * Gaya: Pure Kurzgesagt Organic Neural Tree (Font Besar, Jelas & Bebas Overlap).
 * Visual: Sirkuit saraf Nervus V berpendar neon meliuk organik,
 * pembengkakan V2 memicu lompatan petir listrik korslet langsung ke cabang dahi V1!
 */
export const Scene5_TrigeminalGlitch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Electric arc flicker & jitter
  const zapFlicker = Math.sin(frame * 0.8) > 0 ? 1 : 0.25;
  const sparkX = Math.sin(frame * 1.5) * 12;

  return (
    <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. ACTIVE CYBER BACKGROUND ── */}
      <ParticleBackground theme="cyber" transparentBg={false} />

      {/* ── 2. TOP HEADER STAMP (Safe at Y=175) ── */}
      <div
        style={{
          position: 'absolute',
          top: '175px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            backgroundColor: '#0f172a',
            border: '4px solid #f59e0b',
            borderRadius: '999px',
            padding: '14px 50px',
            boxShadow: '0 12px 30px rgba(245, 158, 11, 0.45)',
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'Fredoka',
              fontSize: '34px',
              fontWeight: 'bold',
              color: '#facc15',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            KONSLETING SARAF TRIGEMINAL ⚡
          </span>
        </div>
      </div>

      {/* ── 3. FULL-CANVAS ORGANIC NEURAL NETWORK (Zero PPT Cards) ── */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        <defs>
          {/* Intense Electrical Zap Glow */}
          <filter id="lightningGlowEp5" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Glitch Distortion */}
          <radialGradient id="glitchAuraEp5">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── TOP BRAIN STEM / PONS (Origin of Trigeminal Nerve at X=540, Y=430) ── */}
        <g transform={`translate(540, 430) scale(${enterSpring})`}>
          {/* Brain Contour Glow */}
          <rect
            x="-190"
            y="-46"
            width="380"
            height="92"
            rx="30"
            fill="rgba(99, 102, 241, 0.25)"
            filter="url(#lightningGlowEp5)"
          />
          <rect
            x="-180"
            y="-42"
            width="360"
            height="84"
            rx="26"
            fill="#1e1b4b"
            stroke="#818cf8"
            strokeWidth="3.5"
          />
          <text x="0" y="-8" fontFamily="Fredoka" fontSize="25" fontWeight="bold" fill="#c7d2fe" textAnchor="middle">
            BATANG OTAK (PONS) 🧠
          </text>
          <text x="0" y="22" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="bold" fill="#94a3b8" textAnchor="middle">
            Pusat Induk Saraf V
          </text>
        </g>

        {/* ── NEURAL TREE BRANCHES (Nervus V) ── */}
        <g transform={`translate(540, 495) scale(${enterSpring})`}>
          {/* Main Nerve Trunk going down */}
          <path
            d="M 0 0 L 0 115"
            stroke="#facc15"
            strokeWidth="16"
            strokeLinecap="round"
            filter="url(#lightningGlowEp5)"
          />
          {/* Main Ganglion Joint */}
          <circle cx="0" cy="115" r="30" fill="#f59e0b" stroke="#ffffff" strokeWidth="4" filter="url(#lightningGlowEp5)" />
          <text x="0" y="123" fontFamily="Fredoka" fontSize="20" fontWeight="bold" fill="#ffffff" textAnchor="middle">
            V
          </text>

          {/* BRANCH 1: V2 - MAXILLARY (To Roof of the Mouth at left: x=-270, y=290) */}
          <path
            d="M -20 125 C -100 160 -180 215 -270 290"
            stroke="#38bdf8"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />

          {/* BRANCH 2: V1 - OPHTHALMIC (To Forehead at right: x=270, y=290) */}
          <path
            d="M 20 125 C 100 160 180 215 270 290"
            stroke="#f43f5e"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />

          {/* ⚡ MASSIVE CROSS-TALK ELECTRICAL ARC JUMPING BETWEEN V2 AND V1 ⚡ */}
          <g opacity={zapFlicker}>
            <path
              d={`M -210 260 Q ${sparkX} 170 210 260`}
              stroke="#fef08a"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
              filter="url(#lightningGlowEp5)"
            />
            <path
              d={`M -200 265 Q ${-sparkX * 1.2} 200 200 265`}
              stroke="#38bdf8"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
            {/* Center Electric Explosion */}
            <g transform={`translate(${sparkX}, 190)`}>
              <circle cx="0" cy="0" r="48" fill="url(#glitchAuraEp5)" />
              <polygon points="0,-36 12,-10 36,0 12,10 0,36 -12,10 -36,0 -12,-10" fill="#ffffff" filter="url(#lightningGlowEp5)" />
            </g>
          </g>

          {/* NODE 1: CABANG V2 (Spacious Capsule, Zero Text Overflow, Wide 340px) */}
          <g transform="translate(-270, 310)">
            <rect
              x="-170"
              y="-48"
              width="340"
              height="96"
              rx="24"
              fill="#1e1b4b"
              stroke="#f43f5e"
              strokeWidth="3.5"
              filter="drop-shadow(0 10px 25px rgba(244, 63, 94, 0.4))"
            />
            <text x="0" y="-10" fontFamily="Fredoka" fontSize="24" fontWeight="bold" fill="#ffffff" textAnchor="middle">
              CABANG V2 (SENSORIK)
            </text>
            <text x="0" y="22" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="bold" fill="#fecdd3" textAnchor="middle">
              ❄️ Atap Mulut (Beku)
            </text>
            {/* Pulsing indicator tag */}
            <g transform="translate(-170, 0)">
              <circle cx="0" cy="0" r="16" fill="#be123c" stroke="#f43f5e" strokeWidth="2.5" />
              <text x="0" y="5" fontSize="14" textAnchor="middle">⚡</text>
            </g>
          </g>

          {/* NODE 2: CABANG V1 (Spacious Capsule, Zero Text Overflow, Wide 340px) */}
          <g transform="translate(270, 310)">
            <rect
              x="-170"
              y="-48"
              width="340"
              height="96"
              rx="24"
              fill="#1e1b4b"
              stroke="#facc15"
              strokeWidth="3.5"
              filter="drop-shadow(0 10px 25px rgba(250, 204, 21, 0.4))"
            />
            <text x="0" y="-10" fontFamily="Fredoka" fontSize="24" fontWeight="bold" fill="#ffffff" textAnchor="middle">
              CABANG V1 (OFTHALMIK)
            </text>
            <text x="0" y="22" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="bold" fill="#fef08a" textAnchor="middle">
              🤯 Area Dahi (Tertusuk)
            </text>
            {/* Pulsing indicator tag */}
            <g transform="translate(170, 0)">
              <circle cx="0" cy="0" r="16" fill="#b45309" stroke="#facc15" strokeWidth="2.5" />
              <text x="0" y="5" fontSize="14" textAnchor="middle">⚡</text>
            </g>
          </g>

          {/* Comic Action Glitch Stamp in Center (Safe at Y=430, Wide 520px) */}
          <g transform="translate(0, 430) rotate(-1.5)">
            <rect
              x="-260"
              y="-34"
              width="520"
              height="68"
              rx="20"
              fill="#78350f"
              stroke="#facc15"
              strokeWidth="4"
              filter="drop-shadow(0 10px 25px rgba(250, 204, 21, 0.5))"
            />
            <text
              x="0"
              y="12"
              fontFamily="Fredoka"
              fontSize="27"
              fontWeight="bold"
              fill="#fef08a"
              textAnchor="middle"
              letterSpacing="1px"
            >
              ⚡ KORSLETING CROSS-TALK! ⚡
            </text>
          </g>
        </g>

        {/* ── POP-SCIENCE EXPLANATION CALLOUTS (Bottom Zone Y=1130, Lebar 940px, Font Jelas & Nyaman Dibaca) ── */}
        <g transform={`translate(540, 1130) scale(${enterSpring})`}>
          <rect
            x="-470"
            y="-56"
            width="940"
            height="112"
            rx="26"
            fill="#0f172a"
            stroke="#f59e0b"
            strokeWidth="4"
            filter="drop-shadow(0 14px 35px rgba(245, 158, 11, 0.4))"
          />
          <text
            x="0"
            y="-10"
            fontFamily="Fredoka"
            fontSize="30"
            fontWeight="bold"
            fill="#facc15"
            textAnchor="middle"
          >
            1 JALUR INDUK, MEMBAWA 2 CABANG KABEL!
          </text>
          <text
            x="0"
            y="30"
            fontFamily="Plus Jakarta Sans"
            fontSize="22"
            fontWeight="bold"
            fill="#e2e8f0"
            textAnchor="middle"
          >
            Sinyal dingin atap mulut (V2) korslet memicu nyeri dahi (V1)! 🤯
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
