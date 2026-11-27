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
 * Scene 4: Mekanisme Biologis — Shock Pembuluh Darah (Vasokonstriksi ➔ Vasodilatasi)
 * Gaya: Pure Kurzgesagt Organic Micro-Anatomy (Font Besar, Jelas & Bebas Overlap).
 * Visual: Penampang pembuluh darah raksasa melintang penuh, es menyentuh atap mulut,
 * pipa menciut kaku lalu meledak membengkak 3x lipat membanjiri sel darah merah hangat!
 */
export const Scene4_BloodVesselShock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Flow animation of erythrocytes (red blood cells)
  const flowOffset = (frame * 12) % 600;
  const pulseExpand = interpolate(Math.sin(frame * 0.2), [-1, 1], [0.94, 1.06]);
  const freezeTremble = Math.sin(frame * 0.6) * 2.5;

  return (
    <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. ACTIVE ROSE/WARM BLOOD AMBIENT PARTICLES ── */}
      <ParticleBackground theme="rose" transparentBg={false} />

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
            border: '4px solid #f43f5e',
            borderRadius: '999px',
            padding: '14px 50px',
            boxShadow: '0 12px 30px rgba(244, 63, 94, 0.45)',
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
              color: '#f43f5e',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            SHOCK PEMBULUH DARAH! 🩸
          </span>
        </div>
      </div>

      {/* ── 3. FULL-CANVAS LIVING ARTERY ANATOMY (Zero PPT Cards) ── */}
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
          {/* Blood Cell Gradient */}
          <radialGradient id="rbcGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ff6b81" />
            <stop offset="60%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </radialGradient>

          {/* Dilated Artery Wall Gradient */}
          <linearGradient id="dilatedWall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="20%" stopColor="#e11d48" />
            <stop offset="50%" stopColor="#4c0519" />
            <stop offset="80%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>

          {/* Constricted Frost Wall Gradient */}
          <linearGradient id="frostWall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="30%" stopColor="#0284c7" />
            <stop offset="50%" stopColor="#082f49" />
            <stop offset="70%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#7dd3fc" />
          </linearGradient>

          {/* Heat Aura Glow */}
          <filter id="bloodGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── TOP LAYER: ROOF OF MOUTH WITH TOUCHING ICE CONE (Y=320 - 480) ── */}
        <g transform="translate(540, 360)">
          {/* Roof of mouth tissue line */}
          <path
            d="M -480 80 Q 0 40 480 80"
            stroke="#f43f5e"
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
          />
          <text x="0" y="28" fill="#fda4af" fontSize="26" fontFamily="Fredoka" fontWeight="bold" textAnchor="middle">
            Langit-Langit Atap Mulut (Palatum)
          </text>

          {/* Ice Scoop touching the palate at Center */}
          <g transform="translate(0, 110)">
            <ellipse cx="0" cy="0" rx="95" ry="48" fill="#38bdf8" opacity="0.9" filter="drop-shadow(0 10px 25px rgba(56, 189, 248, 0.6))" />
            <text x="0" y="12" fontSize="46" textAnchor="middle">🍧</text>
            <text x="0" y="52" fill="#e0f2fe" fontSize="22" fontFamily="Fredoka" fontWeight="bold" textAnchor="middle">
              Kontak Es Dingin: -15°C ❄️
            </text>
            {/* Freezing Shockwaves radiating down */}
            <path
              d="M -60 62 Q 0 92 60 62"
              stroke="#38bdf8"
              strokeWidth="4"
              strokeDasharray="8 6"
              fill="none"
            />
            <path
              d="M -90 82 Q 0 122 90 82"
              stroke="#7dd3fc"
              strokeWidth="3"
              strokeDasharray="6 6"
              fill="none"
              opacity="0.8"
            />
          </g>
        </g>

        {/* ── MAIN SHOWCASE: LIVING CONTINUOUS ARTERY (Center Y=740) ── */}
        <g transform={`translate(0, 740) scale(${enterSpring})`}>
          {/* Heat Background Aura on Right Side */}
          <ellipse cx="780" cy="0" rx="260" ry="160" fill="rgba(244, 63, 94, 0.25)" filter="url(#bloodGlow)" />
          {/* Cold Background Aura on Left Side */}
          <ellipse cx="280" cy="0" rx="220" ry="110" fill="rgba(56, 189, 248, 0.18)" filter="url(#bloodGlow)" />

          {/* 1. CONTINUOUS ARTERY TUBE (Transforming from Constricted to Dilated) */}
          {/* Top Artery Wall */}
          <path
            d="M 60 -35 Q 260 -40 440 -45 C 500 -50 540 -130 620 -135 L 1020 -135"
            stroke="#fb7185"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
          />
          {/* Bottom Artery Wall */}
          <path
            d="M 60 35 Q 260 40 440 45 C 500 50 540 130 620 135 L 1020 135"
            stroke="#fb7185"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
          />

          {/* Artery Interior Lumen Fill */}
          <path
            d="M 60 -30 Q 260 -35 440 -40 C 500 -45 540 -125 620 -130 L 1020 -130 L 1020 130 L 620 130 C 540 125 500 45 440 40 Q 260 35 60 30 Z"
            fill="rgba(15, 23, 42, 0.85)"
          />

          {/* Frost Overlay on Left Constricted Section */}
          <g transform={`translate(${freezeTremble}, 0)`}>
            <rect x="70" y="-30" width="370" height="60" fill="rgba(56, 189, 248, 0.15)" />
            {/* Ice Crystals on Wall */}
            {[100, 160, 220, 280, 340, 400].map((xPos, idx) => (
              <g key={idx} transform={`translate(${xPos}, -30)`}>
                <polygon points="0,0 8,14 -8,14" fill="#e0f2fe" opacity="0.9" />
              </g>
            ))}
            {[120, 180, 240, 300, 360].map((xPos, idx) => (
              <g key={idx} transform={`translate(${xPos}, 30)`}>
                <polygon points="0,0 8,-14 -8,-14" fill="#e0f2fe" opacity="0.9" />
              </g>
            ))}
          </g>

          {/* 2. ERYTHROCYTES (RED BLOOD CELLS) FLOWING FROM LEFT TO RIGHT */}
          {/* Constricted Slow Cells on Left */}
          {[-80, 0, 80, 160, 240, 320].map((xBase, idx) => {
            const x = ((xBase + flowOffset * 0.4) % 360) + 70;
            return (
              <g key={`slow-${idx}`} transform={`translate(${x}, ${Math.sin(idx * 2) * 12})`}>
                <circle cx="0" cy="0" r="14" fill="url(#rbcGrad)" stroke="#4c0519" strokeWidth="2" />
                <ellipse cx="-3" cy="-3" rx="5" ry="3" fill="#ff6b81" opacity="0.8" />
              </g>
            );
          })}

          {/* Massive Surging Blood Wave in Dilated Section on Right */}
          <g transform={`scale(${pulseExpand})`}>
            {[-100, -30, 40, 110, 180, 250, 320, 390].map((xBase, idx) => {
              const x = ((xBase + flowOffset * 1.2) % 450) + 570;
              const y = ((idx * 45) % 190) - 95;
              return (
                <g key={`fast-${idx}`} transform={`translate(${x}, ${y}) rotate(${frame * 2 + idx * 30})`}>
                  <circle cx="0" cy="0" r="22" fill="url(#rbcGrad)" stroke="#881337" strokeWidth="2.5" filter="drop-shadow(0 4px 10px rgba(225, 29, 72, 0.5))" />
                  <ellipse cx="-5" cy="-5" rx="8" ry="4" fill="#fda4af" opacity="0.9" />
                </g>
              );
            })}
          </g>

          {/* Surge Rush Lines on Right */}
          <line x1="560" y1="-80" x2="980" y2="-80" stroke="#f43f5e" strokeWidth="4" strokeDasharray="24 16" opacity="0.7" />
          <line x1="580" y1="0" x2="1000" y2="0" stroke="#fb7185" strokeWidth="5" strokeDasharray="30 18" opacity="0.85" />
          <line x1="560" y1="80" x2="980" y2="80" stroke="#f43f5e" strokeWidth="4" strokeDasharray="24 16" opacity="0.7" />
        </g>

        {/* ── 4. POP-SCIENCE DUAL ACTION LABELS (Bottom Zone Y=980 - 1200, LEGA & BESAR) ── */}
        <g transform={`translate(540, 1060) scale(${enterSpring})`}>
          {/* Label 1: Vasokonstriksi (Left - Cyan) */}
          <g transform="translate(-235, 0)">
            <rect
              x="-215"
              y="-48"
              width="430"
              height="96"
              rx="24"
              fill="#0f172a"
              stroke="#38bdf8"
              strokeWidth="4"
              filter="drop-shadow(0 10px 25px rgba(56, 189, 248, 0.35))"
            />
            <text x="0" y="-10" fontFamily="Fredoka" fontSize="26" fontWeight="bold" fill="#38bdf8" textAnchor="middle">
              1. VASOKONSTRIKSI ❄️
            </text>
            <text x="0" y="24" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="bold" fill="#e0f2fe" textAnchor="middle">
              Pipa Darah Menciut Sempit!
            </text>
          </g>

          {/* Label 2: Vasodilatasi (Right - Rose/Fire) */}
          <g transform="translate(235, 0)">
            <rect
              x="-215"
              y="-48"
              width="430"
              height="96"
              rx="24"
              fill="#0f172a"
              stroke="#f43f5e"
              strokeWidth="4"
              filter="drop-shadow(0 10px 24px rgba(244, 63, 94, 0.35))"
            />
            <text x="0" y="-10" fontFamily="Fredoka" fontSize="26" fontWeight="bold" fill="#f43f5e" textAnchor="middle">
              2. VASODILATASI 🔥
            </text>
            <text x="0" y="24" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="bold" fill="#fecdd3" textAnchor="middle">
              Banjir Darah Hangat 3x Lipat!
            </text>
          </g>

          {/* Explanation Subtitle Capsule (Generous Width 920px) */}
          <g transform="translate(0, 84)">
            <rect
              x="-460"
              y="-28"
              width="920"
              height="56"
              rx="20"
              fill="#0f172a"
              stroke="#facc15"
              strokeWidth="2.5"
              filter="drop-shadow(0 6px 18px rgba(250, 204, 21, 0.3))"
            />
            <text
              x="0"
              y="9"
              fontFamily="Fredoka"
              fontSize="22"
              fontWeight="bold"
              fill="#facc15"
              textAnchor="middle"
            >
              ⚠️ Darah Hangat Membanjir Demi Menjaga Suhu Otak!
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
