import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 2: Patahkan Mitos — Otak Gak Punya Sensor Sakit!
 * Gaya: Pure Kurzgesagt Organic World (Zero PPT Cards).
 * Visual: Maskot Otak bertameng sains memantulkan balok es yang retak berkeping-keping,
 * didampingi Karakter Utama yang mengangguk paham di lantai ruang dinamis.
 */
export const Scene2_BrainDoesNotFreeze: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dynamic springs
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const shieldPulse = interpolate(Math.sin(frame * 0.12), [-1, 1], [0.96, 1.04]);
  const brainBob = Math.sin(frame * 0.08) * 8;
  const iceCrackAnim = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. ACTIVE CYBER/DEEP SPACE BACKGROUND ── */}
      <ParticleBackground theme="cyber" transparentBg={false} />

      {/* ── 2. TOP HEADER STAMP (100% 1 Baris Saja) ── */}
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
            backgroundColor: '#0f172a',
            border: '4px solid #38bdf8',
            borderRadius: '999px',
            padding: '14px 50px',
            boxShadow: '0 12px 30px rgba(56, 189, 248, 0.45)',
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
              color: '#38bdf8',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            OTAK TIDAK BISA BEKU! ❌
          </span>
        </div>
      </div>

      {/* ── 3. FULL-CANVAS ORGANIC STAGE (No Rectangular PPT Cards) ── */}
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
          {/* Ice Shard Gradient */}
          <linearGradient id="iceShardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.7" />
          </linearGradient>

          {/* Golden Shield Glow */}
          <radialGradient id="shieldGlow">
            <stop offset="60%" stopColor="#facc15" stopOpacity="0" />
            <stop offset="85%" stopColor="#facc15" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0.7" />
          </radialGradient>

          {/* Impact Flash Filter */}
          <filter id="impactGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── LEFT HERO: MAIN CHARACTER REALIZING FACT (X=270, Y=750, Bebas Menutupi Maskot) ── */}
        <ellipse cx="270" cy="1005" rx="125" ry="16" fill="rgba(0,0,0,0.5)" filter="blur(6px)" />

        <g
          transform={`translate(270, 750) scale(${enterSpring})`}
          filter="drop-shadow(0 15px 35px rgba(0,0,0,0.65))"
        >
          <MainCharacter
            mood="eureka"
            scale={1.20}
          />
        </g>

        {/* ── RIGHT HERO: BRAIN MASCOT WITH FORCEFIELD SHIELD (X=765, Y=560) ── */}
        <g transform={`translate(765, ${560 + brainBob}) scale(${enterSpring})`}>
          {/* Ambient Glow Aura */}
          <circle cx="0" cy="0" r="210" fill="rgba(56, 189, 248, 0.15)" filter="url(#impactGlow)" />

          {/* Neon Forcefield Shield (Pulsing around Brain) */}
          <circle
            cx="0"
            cy="0"
            r="175"
            fill="url(#shieldGlow)"
            stroke="#facc15"
            strokeWidth="5"
            strokeDasharray="16 10"
            transform={`scale(${shieldPulse})`}
            filter="drop-shadow(0 0 20px rgba(250, 204, 21, 0.6))"
          />

          {/* Brain Mascot inside Forcefield */}
          <BrainMascot
            mood="happy"
            scale={1.20}
          />

          {/* Shield Badge Label below Brain (Lebar & Nyaman) */}
          <g transform="translate(0, 150)">
            <rect
              x="-190"
              y="-28"
              width="380"
              height="56"
              rx="28"
              fill="#064e3b"
              stroke="#10b981"
              strokeWidth="3.5"
              filter="drop-shadow(0 8px 20px rgba(16, 185, 129, 0.45))"
            />
            <text
              x="0"
              y="9"
              fontFamily="Fredoka"
              fontSize="23"
              fontWeight="bold"
              fill="#a7f3d0"
              textAnchor="middle"
            >
              🛡️ BEBAS SENSOR SAKIT!
            </text>
          </g>
        </g>

        {/* ── MIDDLE IMPACT: SHATTERING ICE BLOCK (X=440, Y=360, Di Atas Bersih) ── */}
        <g transform={`translate(440, ${360 + Math.sin(frame * 0.1) * 6}) scale(${enterSpring})`}>
          {/* Big Cracking Ice Cube */}
          <polygon
            points="-70,-65 60,-75 80,55 -50,65"
            fill="url(#iceShardGrad)"
            stroke="#ffffff"
            strokeWidth="3"
            filter="drop-shadow(0 15px 30px rgba(2, 132, 199, 0.5))"
          />
          {/* Dramatic Crack Lines */}
          <path
            d="M -10 -70 L 15 -35 L -15 10 L 25 35 L 10 60"
            stroke="#ffffff"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 15 -35 L 50 -25 L 75 10"
            stroke="#ffffff"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Flying Ice Shards */}
          {[
            { x: -85, y: -30, rot: 25, s: 0.7 },
            { x: 90, y: -65, rot: -35, s: 0.6 },
            { x: 100, y: 45, rot: 45, s: 0.8 },
            { x: -70, y: 75, rot: -15, s: 0.5 },
          ].map((shard, idx) => (
            <polygon
              key={idx}
              points="0,-16 12,8 -12,8"
              fill="url(#iceShardGrad)"
              stroke="#ffffff"
              strokeWidth="2"
              transform={`translate(${shard.x * iceCrackAnim}, ${shard.y * iceCrackAnim}) rotate(${shard.rot}) scale(${shard.s})`}
            />
          ))}

          {/* Comic Action Stamp: SALAH TOTAL! ❌ */}
          <g transform="translate(0, 0) rotate(-6)">
            <rect
              x="-105"
              y="-25"
              width="210"
              height="50"
              rx="14"
              fill="#be123c"
              stroke="#ffffff"
              strokeWidth="3.5"
              filter="drop-shadow(0 8px 18px rgba(190, 18, 60, 0.6))"
            />
            <text
              x="0"
              y="9"
              fontFamily="Fredoka"
              fontSize="21"
              fontWeight="bold"
              fill="#ffffff"
              textAnchor="middle"
            >
              SALAH TOTAL! ❌
            </text>
          </g>
        </g>

        {/* ── RIGHT BOTTOM: SCIENTIFIC FACT POINTER (X=765, Y=890) ── */}
        <g transform={`translate(765, 890) scale(${enterSpring})`}>
          <rect
            x="-190"
            y="-46"
            width="380"
            height="92"
            rx="22"
            fill="#0f172a"
            stroke="#38bdf8"
            strokeWidth="3.5"
            filter="drop-shadow(0 10px 25px rgba(56, 189, 248, 0.35))"
          />
          <text
            x="0"
            y="-10"
            fontFamily="Fredoka"
            fontSize="23"
            fontWeight="bold"
            fill="#38bdf8"
            textAnchor="middle"
          >
            0% RESEPTOR SAKIT!
          </text>
          <text
            x="0"
            y="22"
            fontFamily="Plus Jakarta Sans"
            fontSize="18"
            fontWeight="bold"
            fill="#e2e8f0"
            textAnchor="middle"
          >
            Nol Nociceptor di Otak 🧠
          </text>
        </g>

        {/* ── BOTTOM FLOATING RIBBON: SUMMARY (Safe Y=1140, Width 920px) ── */}
        <g transform={`translate(540, 1140) scale(${enterSpring})`}>
          <rect
            x="-460"
            y="-42"
            width="920"
            height="84"
            rx="22"
            fill="#0c4a6e"
            stroke="#38bdf8"
            strokeWidth="4"
            filter="drop-shadow(0 12px 30px rgba(56, 189, 248, 0.4))"
          />
          <text
            x="0"
            y="12"
            fontFamily="Fredoka"
            fontSize="25"
            fontWeight="bold"
            fill="#e0f2fe"
            textAnchor="middle"
            letterSpacing="0.5px"
          >
            Mitos Terbantahkan: Otakmu Sendiri Nggak Bisa Pusing! 🧠🚫
          </text>
        </g>

        {/* Floating Sparks & Atmosphere */}
        {[
          { x: 180, y: 780, char: '❄️', size: 30 },
          { x: 880, y: 740, char: '✨', size: 32 },
          { x: 260, y: 1040, char: '💡', size: 36 },
          { x: 820, y: 1020, char: '✨', size: 34 },
        ].map((item, idx) => (
          <text
            key={idx}
            x={item.x}
            y={item.y + Math.sin(frame * 0.12 + idx) * 8}
            fontSize={item.size}
            textAnchor="middle"
          >
            {item.char}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
