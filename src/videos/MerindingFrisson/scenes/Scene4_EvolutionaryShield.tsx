import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 4: Warisan Evolusi Purba
 * Upgrade Motion Polish: CameraRig push-in & micro-shake saat embusan dingin menghantam perisai.
 */
export const Scene4_EvolutionaryShield: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 190 },
  });

  // Cold wind deflection pulse
  const windBounce = Math.sin(frame * 0.16) * 14;
  // Escaping heat orbs for modern human
  const heatEscape = (frame * 2.5) % 140;

  return (
    <CameraRig zoomFrom={1.04} zoomTo={1.0} startFrame={0} endFrame={278}>
      <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES ── */}
      <ParticleBackground theme="amber" transparentBg={false} />

      {/* ── 2. TOP HEADER STAMP (Clean, Safe at Y=175) ── */}
      <div
        style={{
          position: 'absolute',
          top: '175px',
          left: '50%',
          transform: `translateX(-50%) scale(${enterSpring})`,
          zIndex: 50,
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            backgroundColor: '#0f172a',
            border: '4px solid #f59e0b',
            borderRadius: '999px',
            padding: '14px 52px',
            boxShadow: '0 12px 35px rgba(245, 158, 11, 0.45)',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '40px',
              fontWeight: 700,
              color: '#fef3c7',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            WARISAN PURBA
          </span>
        </div>
      </div>

      {/* ── 3. ORGANIC LAYER COMPARISON (NO PPT BOXES) ── */}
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
          <radialGradient id="warmPocketGradS4" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.6" />
            <stop offset="65%" stopColor="#ea580c" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </radialGradient>

          <filter id="glowAmberS4" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="iceAgeDawnS4" cx="50%" cy="32%" r="48%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.22" />
            <stop offset="70%" stopColor="#0ea5e9" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── PREHISTORIC ICE AGE DAWN & EVOLUTIONARY TIMELINE BACKGROUND ── */}
        <circle cx="540" cy="540" r="500" fill="url(#iceAgeDawnS4)" />

        {/* Distant Snowy Prehistoric Mountain Peaks Behind Ancient Fur */}
        <path
          d="M 0 675 L 0 490 L 140 380 L 290 480 L 460 350 L 650 470 L 820 365 L 980 460 L 1080 410 L 1080 675 Z"
          fill="#1b130a"
          opacity="0.55"
        />
        <path
          d="M 0 675 L 0 560 L 180 470 L 370 555 L 580 450 L 790 540 L 1080 480 L 1080 675 Z"
          fill="#291a0d"
          opacity="0.45"
        />

        {/* Swirling Icy Wind Gusts Across Upper Sky */}
        {[310, 390].map((wy, idx) => {
          const wx = (frame * 4 + idx * 110) % 240;
          return (
            <path
              key={idx}
              d={`M ${-80 + wx} ${wy} Q ${240 + wx} ${wy - 22}, ${560 + wx} ${wy} T 1160 ${wy - 10}`}
              stroke="#38bdf8"
              strokeWidth="2.5"
              fill="none"
              opacity="0.2"
            />
          );
        })}

        {/* Modern Grounded Horizon Base (Y=1145) */}
        <path
          d="M 0 1145 Q 540 1125, 1080 1145 L 1080 1225 Q 540 1205, 0 1225 Z"
          fill="#0a1324"
        />
        <path
          d="M 0 1145 Q 540 1125, 1080 1145"
          stroke="#38bdf8"
          strokeWidth="3"
          fill="none"
          opacity="0.35"
        />

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* UPPER ZONE: HEWAN PURBA (THICK FUR TRAPPING +37°C HEAT CUSHION)   */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <g transform={`translate(540, 560) scale(${enterSpring})`}>
          {/* Warm Thermal Air Cushion Glow Trapped inside Fur */}
          <ellipse cx="0" cy="-40" rx="370" ry="110" fill="url(#warmPocketGradS4)" />

          {/* Curved Ancient Skin Base */}
          <path
            d="M -420 55 Q 0 15, 420 55 L 420 110 Q 0 70, -420 110 Z"
            fill="#7c2d12"
            stroke="#fb923c"
            strokeWidth="3"
          />

          {/* Dense Forest of Thick Golden Fur Hairs Standing Upright */}
          {[-340, -280, -220, -160, -100, -40, 20, 80, 140, 200, 260, 320].map((xPos, idx) => {
            const lean = (idx % 2 === 0 ? -1 : 1) * 8 + Math.sin(frame * 0.1 + idx) * 2;
            return (
              <line
                key={idx}
                x1={xPos}
                y1={42 + Math.abs(xPos) * 0.03}
                x2={xPos + lean}
                y2={-130 + Math.abs(xPos) * 0.04}
                stroke="#fbbf24"
                strokeWidth="12"
                strokeLinecap="round"
              />
            );
          })}

          {/* Trapped Warm Heat Orbs (+37°C) Bouncing Safely Inside Fur */}
          {[-200, -60, 80, 220].map((orbX, idx) => {
            const orbY = -45 + Math.sin(frame * 0.15 + idx * 1.4) * 18;
            return (
              <g key={idx} transform={`translate(${orbX}, ${orbY})`}>
                <circle cx="0" cy="0" r="26" fill="#f97316" opacity="0.85" filter="url(#glowAmberS4)" />
                <text
                  x="0"
                  y="7"
                  fontFamily="'Fredoka', sans-serif"
                  fontSize="16"
                  fontWeight="bold"
                  fill="#fff7ed"
                  textAnchor="middle"
                >
                  +37°C
                </text>
              </g>
            );
          })}

          {/* Cold Wind Arrows Deflecting Off the Outer Fur Shield */}
          {[-220, 0, 220].map((wx, idx) => (
            <g key={idx} transform={`translate(${wx}, ${-185 + Math.abs(windBounce)})`}>
              <path
                d="M 0 -25 L 0 5 M -12 -7 L 0 7 L 12 -7"
                stroke="#38bdf8"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          ))}

          {/* Minimal Floating Label */}
          <g transform="translate(-260, -215)">
            <rect x="-135" y="-22" width="270" height="44" rx="22" fill="#78350f" stroke="#fbbf24" strokeWidth="3" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="22"
              fontWeight="bold"
              fill="#fef3c7"
              textAnchor="middle"
            >
              🦣 PURBA (JAKET BULU)
            </text>
          </g>
        </g>

        {/* Subtle Divider Wave */}
        <line
          x1="120"
          y1="740"
          x2="960"
          y2="740"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="2.5"
          strokeDasharray="10 12"
        />

        {/* ══════════════════════════════════════════════════════════════════ */}
        {/* LOWER ZONE: MANUSIA MODERN (SPARSE HAIR, HEAT ESCAPING)           */}
        {/* ══════════════════════════════════════════════════════════════════ */}
        <g transform={`translate(540, 1020) scale(${enterSpring})`}>
          {/* Curved Modern Human Skin Surface */}
          <path
            d="M -420 55 Q 0 20, 420 55 L 420 110 Q 0 75, -420 110 Z"
            fill="#9f1239"
            stroke="#fb7185"
            strokeWidth="3"
          />

          {/* Only 3 Thin Sparse Hairs Standing on Goosebump Mounds */}
          {[-180, 0, 180].map((hx, idx) => (
            <g key={idx} transform={`translate(${hx}, 38)`}>
              <circle cx="0" cy="0" r="9" fill="#fda4af" />
              <line x1="0" y1="0" x2="0" y2="-85" stroke="#fde047" strokeWidth="5.5" strokeLinecap="round" />
            </g>
          ))}

          {/* Escaping Heat Orbs Floating Away Upward */}
          {[-100, 90].map((ex, idx) => {
            const ey = -20 - ((heatEscape + idx * 65) % 140);
            const eOp = interpolate(ey, [-160, -20], [0, 0.9], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <g key={idx} transform={`translate(${ex}, ${ey})`} opacity={eOp}>
                <circle cx="0" cy="0" r="18" fill="#fb923c" />
                <text x="0" y="6" fontSize="18" textAnchor="middle">💨</text>
              </g>
            );
          })}

          {/* Minimal Floating Label */}
          <g transform="translate(-240, -165)">
            <rect x="-155" y="-22" width="310" height="44" rx="22" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="22"
              fontWeight="bold"
              fill="#bae6fd"
              textAnchor="middle"
            >
              🧑 MODERN (SISA REFLEKS)
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
