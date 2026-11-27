import React from 'react';
import { AbsoluteFill } from 'remotion';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';
import { BrainMascot } from '../../shared/characters/BrainMascot';

/**
 * Cover / Thumbnail Episode 2: "Coffee Paradox — Minum Kopi Kok Malah Ngantuk?"
 * Komposisi: Cangkir kopi panas dengan uap energi kafein berdampingan dengan Brain Mascot yang mengantuk lelap (Crash),
 * memvisualisasikan paradoks ilmiah reseptor adenosin yang terblokir lalu jebol.
 * 
 * Standar: Anti-AI Slop (100% tipografi bersih, ikon vektor presisi, zero raw emojis).
 */
export const CoffeeParadoxCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0c0a09', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES (Warm Amber / Coffee Theme) ── */}
      <ParticleBackground theme="gold" transparentBg={false} />

      {/* ── 2. MAIN VISUAL CANVAS ── */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <radialGradient id="ep2CoffeeGlow" cx="30%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#d97706" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#78350f" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0c0a09" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ep2SleepGlow" cx="72%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#1e3a8a" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0c0a09" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="ep2CoffeeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="40%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <linearGradient id="ep2StageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="50%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>

          <filter id="ep2Glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Dual Atmospheric Auras (Warm Coffee vs Deep Sleepy Crash) */}
        <rect x="0" y="0" width="540" height="1920" fill="url(#ep2CoffeeGlow)" />
        <rect x="540" y="0" width="540" height="1920" fill="url(#ep2SleepGlow)" />

        {/* Grounded Stage Horizon Floor (Y=1350) */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#1c1917"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#ep2StageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* ── 3. HERO VISUAL 1: STEAMING COFFEE MUG WITH CAFFEINE PARTICLES (Left X=330, Y=980) ── */}
        <g transform="translate(320, 990)">
          {/* Floor Shadow */}
          <ellipse cx="0" cy="240" rx="150" ry="22" fill="rgba(0,0,0,0.6)" filter="blur(7px)" />

          {/* Saucer Plate */}
          <ellipse cx="0" cy="225" rx="175" ry="32" fill="#292524" stroke="#78350f" strokeWidth="5" />

          {/* Ceramic Coffee Mug */}
          <path
            d="M -115 50 L -95 210 Q 0 235, 95 210 L 115 50 Z"
            fill="#1c1917"
            stroke="#f59e0b"
            strokeWidth="6"
            filter="drop-shadow(0 15px 30px rgba(0,0,0,0.8))"
          />

          {/* Mug Handle */}
          <path
            d="M 105 80 C 185 85, 185 185, 90 190"
            stroke="#f59e0b"
            strokeWidth="18"
            strokeLinecap="round"
            fill="none"
          />

          {/* Hot Coffee Liquid Surface */}
          <ellipse cx="0" cy="50" rx="115" ry="30" fill="url(#ep2CoffeeGrad)" stroke="#fde68a" strokeWidth="3" />
          {/* Golden Crema Swirl */}
          <ellipse cx="-15" cy="50" rx="65" ry="16" fill="#d97706" opacity="0.75" />

          {/* Rising Energetic Steam Waves with Lightning Accents */}
          {[-45, 0, 45].map((sx, idx) => (
            <path
              key={idx}
              d={`M ${sx} 25 Q ${sx - 35} -55, ${sx} -135 Q ${sx + 35} -215, ${sx} -295`}
              stroke="#fde047"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity={0.8 - idx * 0.15}
              filter="url(#ep2Glow)"
            />
          ))}

          {/* Floating Caffeine Molecule Badges */}
          <g transform="translate(-110, -80)" filter="url(#ep2Glow)">
            <polygon points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14" fill="#082f49" stroke="#38bdf8" strokeWidth="3.5" />
            <text x="0" y="7" fontFamily="'Fredoka', sans-serif" fontSize="16" fontWeight="900" fill="#bae6fd" textAnchor="middle">
              KAFEIN
            </text>
          </g>
        </g>

        {/* ── 4. HERO VISUAL 2: SLEEPY CRASHING BRAIN MASCOT (Right X=740, Y=1000) ── */}
        <g transform="translate(740, 1020)">
          {/* Shadow */}
          <ellipse cx="0" cy="220" rx="140" ry="20" fill="rgba(0,0,0,0.6)" filter="blur(7px)" />

          {/* Sleeping / Crashing Brain Mascot */}
          <BrainMascot mood="sleepy" scale={1.35} />

          {/* Giant Sleeping Nightcap on Mascot */}
          <g transform="translate(45, -130) rotate(18)">
            <path
              d="M -60 10 C -80 -90, 80 -110, 110 -60 L 140 30 C 60 40, -10 30, -60 10 Z"
              fill="#1e3a8a"
              stroke="#93c5fd"
              strokeWidth="4"
            />
            {/* Pompom on cap */}
            <circle cx="145" cy="35" r="18" fill="#facc15" stroke="#ffffff" strokeWidth="3" filter="url(#ep2Glow)" />
          </g>

          {/* Glowing Animated Zzz Floating Upward */}
          <g filter="url(#ep2Glow)">
            <text x="135" y="-120" fontFamily="'Fredoka', sans-serif" fontSize="58" fontWeight="900" fill="#60a5fa">
              Z
            </text>
            <text x="185" y="-180" fontFamily="'Fredoka', sans-serif" fontSize="74" fontWeight="900" fill="#93c5fd">
              Z
            </text>
            <text x="245" y="-250" fontFamily="'Fredoka', sans-serif" fontSize="94" fontWeight="900" fill="#bfdbfe">
              z
            </text>
          </g>

          {/* Heavy Droopy Sleep Indicators */}
          <path
            d="M -75 -15 Q -40 10, -5 -15"
            stroke="#1e3a8a"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 5 -15 Q 40 10, 75 -15"
            stroke="#1e3a8a"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* ── 5. FLANKING LABELS: PARADOX DUALITY (Generous Padding, No Overflow) ── */}
        {/* Left Side: Caffeine Boost */}
        <g transform="translate(260, 1260)">
          <rect x="-115" y="-30" width="230" height="60" rx="22" fill="#451a03" stroke="#f59e0b" strokeWidth="3.5" />
          <text
            x="0"
            y="8"
            fontFamily="'Fredoka', sans-serif"
            fontSize="22"
            fontWeight="bold"
            fill="#fef3c7"
            textAnchor="middle"
            letterSpacing="0.5px"
          >
            BOOST PALSU
          </text>
        </g>

        {/* Right Side: Adenosine Crash */}
        <g transform="translate(820, 1260)">
          <rect x="-125" y="-30" width="250" height="60" rx="22" fill="#172554" stroke="#3b82f6" strokeWidth="3.5" />
          <text
            x="0"
            y="8"
            fontFamily="'Fredoka', sans-serif"
            fontSize="22"
            fontWeight="bold"
            fill="#dbeafe"
            textAnchor="middle"
            letterSpacing="0.5px"
          >
            ADENOSIN CRASH!
          </text>
        </g>

        {/* ── BOTTOM CHANNEL TAG (Safe at Y=1500) ── */}
        <g transform="translate(540, 1500)">
          <rect x="-170" y="-26" width="340" height="52" rx="26" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <text
            x="0"
            y="9"
            fontFamily="'Fredoka', sans-serif"
            fontSize="26"
            fontWeight="bold"
            fill="#fef3c7"
            textAnchor="middle"
          >
            @tibatibapaham
          </text>
        </g>
      </svg>

      {/* ── 6. GIANT CLICKABLE HOOK TYPOGRAPHY (Top Padding Safe: Y=350 to Y=620) ── */}
      <div
        style={{
          position: 'absolute',
          top: '350px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '960px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          zIndex: 50,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '76px',
            fontWeight: 900,
            lineHeight: 1.02,
            color: '#ffffff',
            textShadow: '0 8px 0 #0f172a, 0 14px 30px rgba(0,0,0,0.8)',
            letterSpacing: '1px',
          }}
        >
          MINUM KOPI...
        </div>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '98px',
            fontWeight: 900,
            lineHeight: 0.96,
            color: '#f59e0b',
            textShadow: '0 10px 0 #78350f, 0 18px 40px rgba(245, 158, 11, 0.55)',
            letterSpacing: '2px',
          }}
        >
          KOK MALAH NGANTUK?!
        </div>

        {/* Editorial Sub-Pill */}
        <div
          style={{
            marginTop: '10px',
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '3.5px solid #f59e0b',
            borderRadius: '999px',
            padding: '12px 42px',
            boxShadow: '0 10px 30px rgba(245, 158, 11, 0.35)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '30px',
              fontWeight: 700,
              color: '#fde68a',
              letterSpacing: '0.5px',
            }}
          >
            KAFEIN MASUK
          </span>
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '26px',
              fontWeight: 700,
              color: '#ef4444',
            }}
          >
            ➔
          </span>
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '30px',
              fontWeight: 700,
              color: '#93c5fd',
              letterSpacing: '0.5px',
            }}
          >
            ADENOSIN CRASH!
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
