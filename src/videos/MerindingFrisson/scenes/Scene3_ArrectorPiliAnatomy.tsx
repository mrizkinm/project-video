import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 3: Anatomi Piloerection & Musculus Arrector Pili
 * Upgrade Motion Polish: CameraRig zoom-in bertahap ke otot arrector pili & micro-shake saat kontraksi.
 */
export const Scene3_ArrectorPiliAnatomy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 190 },
  });

  // Cycle: 0-15s relax -> contract -> hold -> relax
  const cycleLength = 75;
  const frameInCycle = frame % cycleLength;

  let pullProgress = 0;
  if (frameInCycle < 18) {
    pullProgress = interpolate(frameInCycle, [0, 18], [0, 1], {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frameInCycle <= 45) {
    pullProgress = 1;
  } else if (frameInCycle < 60) {
    pullProgress = interpolate(frameInCycle, [45, 60], [1, 0], {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else {
    pullProgress = 0;
  }

  const p = pullProgress;

  // Hair angle: 35° (relaxed) to 86° (erect goosebump)
  const hairAngle = interpolate(p, [0, 1], [35, 86]);
  // Muscle thickness & glow
  const muscleThickness = interpolate(p, [0, 1], [18, 34]);
  // Goosebump skin mound height
  const moundElevation = interpolate(p, [0, 1], [0, 32]);
  // Traveling electric spark progress along nerve (0 to 1)
  const sparkT = (frame % 30) / 30;
  const sparkX = interpolate(sparkT, [0, 1], [-240, 55]);
  const sparkY = interpolate(sparkT, [0, 1], [210, 130]);

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.07} startFrame={75} endFrame={250}>
      <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES ── */}
      <ParticleBackground theme="darkblue" transparentBg={false} />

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
            border: '4px solid #38bdf8',
            borderRadius: '999px',
            padding: '14px 52px',
            boxShadow: '0 12px 35px rgba(56, 189, 248, 0.45)',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '40px',
              fontWeight: 700,
              color: '#e0f2fe',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            OTOT ARRECTOR PILI
          </span>
        </div>
      </div>

      {/* ── 3. FULL-WIDTH ORGANIC ANATOMICAL SKIN CROSS-SECTION ── */}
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
          <linearGradient id="dermisOrganicGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.45" />
            <stop offset="40%" stopColor="#9f1239" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#4c0519" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="subcutisOrganicGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ca8a04" stopOpacity="0.15" />
          </linearGradient>

          <linearGradient id="muscleOrganicGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>

          <filter id="glowS3" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="microScopeGlowS3" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#9f1239" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── MICROSCOPIC CELLULAR & COLD WIND ENVIRONMENTAL BACKGROUND ── */}
        <circle cx="540" cy="720" r="490" fill="url(#microScopeGlowS3)" />

        {/* Swirling Cold Wind Currents Above Skin Surface */}
        {[350, 440, 530].map((wy, idx) => {
          const wxOff = (frame * 5 + idx * 80) % 240;
          return (
            <path
              key={idx}
              d={`M ${-100 + wxOff} ${wy} Q ${220 + wxOff} ${wy - 30}, ${540 + wxOff} ${wy} T 1180 ${wy - 15}`}
              stroke="#38bdf8"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              opacity={0.22 - idx * 0.04}
            />
          );
        })}

        {/* Subtle Microscopic Tissue Bokeh Cells in Deep Background */}
        {[
          { x: 140, y: 1080, r: 58 },
          { x: 310, y: 1140, r: 38 },
          { x: 760, y: 1120, r: 64 },
          { x: 930, y: 1050, r: 44 },
          { x: 165, y: 400, r: 42 },
          { x: 910, y: 410, r: 50 },
        ].map((cell, idx) => (
          <g key={idx} opacity="0.22">
            <circle cx={cell.x} cy={cell.y} r={cell.r} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="6 6" />
            <circle cx={cell.x} cy={cell.y} r={cell.r * 0.35} fill="#0ea5e9" opacity="0.35" />
          </g>
        ))}

        {/* Center Cross-Section Group at (540, 740) */}
        <g transform={`translate(540, 740) scale(${enterSpring})`}>
          {/* Ambient Cold Frost Cloud Above Skin */}
          {[-280, -110, 180, 310].map((cx, idx) => (
            <text
              key={idx}
              x={cx + ((frame * 1.5 + idx * 40) % 60)}
              y={-220 + Math.sin(frame * 0.1 + idx) * 14}
              fontSize="38"
              opacity="0.7"
            >
              ❄️
            </text>
          ))}

          {/* ── LAYER 1: SUBCUTIS / DEEP BASE (Rounded organic slab) ── */}
          <rect
            x="-440"
            y="240"
            width="880"
            height="120"
            rx="42"
            fill="url(#subcutisOrganicGrad)"
            stroke="rgba(250, 204, 21, 0.35)"
            strokeWidth="2.5"
          />

          {/* ── LAYER 2: DERMIS TISSUE (Rich organic cross-section) ── */}
          <path
            d={`M -440 -20
                L -80 -20
                Q -10 ${-20 - moundElevation} 60 ${-20 - moundElevation * 1.2}
                Q 130 ${-20 - moundElevation} 200 -20
                L 440 -20
                L 440 245
                Q 440 280 400 280
                L -400 280
                Q -440 280 -440 245
                Z`}
            fill="url(#dermisOrganicGrad)"
            stroke="#be123c"
            strokeWidth="3"
          />

          {/* ── LAYER 3: EPIDERMIS SURFACE (Dynamic Goosebump Mound) ── */}
          <path
            d={`M -440 -20
                L -80 -20
                Q -10 ${-20 - moundElevation} 60 ${-20 - moundElevation * 1.25}
                Q 130 ${-20 - moundElevation} 200 -20
                L 440 -20
                L 440 16
                L 200 16
                Q 130 ${16 - moundElevation * 0.7} 60 ${16 - moundElevation * 0.85}
                Q -10 ${16 - moundElevation * 0.7} -80 16
                L -440 16
                Z`}
            fill="#fda4af"
            stroke="#fb7185"
            strokeWidth="3.5"
          />

          {/* ── SYMPATHETIC NERVE & TRAVELING ELECTRIC SIGNAL ── */}
          <path
            d="M -270 220 Q -120 180, 55 130"
            stroke="#38bdf8"
            strokeWidth="5"
            strokeDasharray="10 8"
            fill="none"
            opacity="0.8"
          />
          <circle
            cx={sparkX}
            cy={sparkY}
            r="11"
            fill="#fde047"
            filter="url(#glowS3)"
          />

          {/* ── HAIR FOLLICLE & DYNAMIC HAIR SHAFT ── */}
          {/* Follicle Pocket */}
          <ellipse cx="60" cy="185" rx="44" ry="56" fill="#1e1b4b" stroke="#6366f1" strokeWidth="4" />
          <path d="M 32 175 C 36 45, 48 -12, 60 ${-20 - moundElevation * 0.9} C 72 -12, 84 45, 88 175 Z" fill="#1e1b4b" />

          {/* Standing Hair Shaft (35° to 86°) */}
          <g transform={`translate(60, ${-20 - moundElevation * 0.9}) rotate(${90 - hairAngle})`}>
            <line x1="0" y1="0" x2="0" y2="-230" stroke="#facc15" strokeWidth="11" strokeLinecap="round" />
            <line x1="0" y1="-20" x2="0" y2="-210" stroke="#fef9c3" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          {/* ── MUSCULUS ARRECTOR PILI (Contracting Muscle Band) ── */}
          <g>
            <path
              d={`M 40 135 Q ${-45 - p * 22} ${70 - p * 18} -110 8`}
              stroke="url(#muscleOrganicGrad)"
              strokeWidth={muscleThickness}
              strokeLinecap="round"
              fill="none"
              filter={p > 0.4 ? 'url(#glowS3)' : 'none'}
            />
            {/* Striated Muscle Fiber Accent */}
            <path
              d={`M 32 128 Q ${-45 - p * 18} ${70 - p * 18} -100 14`}
              stroke="#fef08a"
              strokeWidth="3.5"
              strokeDasharray="10 8"
              strokeLinecap="round"
              fill="none"
              opacity={p > 0.35 ? 0.95 : 0.4}
            />
          </g>

          {/* ── MINIMAL CLEAN POINTER LABELS (Only 3 short labels!) ── */}
          {/* 1. Epidermis Label */}
          <g transform="translate(-290, -85)">
            <line x1="0" y1="22" x2="0" y2="62" stroke="#fda4af" strokeWidth="2.5" strokeDasharray="4 4" />
            <circle cx="0" cy="65" r="5" fill="#fda4af" />
            <rect x="-105" y="-20" width="210" height="40" rx="20" fill="#881337" stroke="#fb7185" strokeWidth="2.5" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="22"
              fontWeight="bold"
              fill="#ffe4e6"
              textAnchor="middle"
            >
              EPIDERMIS
            </text>
          </g>

          {/* 2. Arrector Pili Muscle Label */}
          <g transform="translate(-250, 120)">
            <line x1="95" y1="0" x2="155" y2="-45" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="4 4" />
            <circle cx="158" cy="-47" r="5" fill="#fde047" />
            <rect x="-135" y="-22" width="240" height="44" rx="22" fill="#7f1d1d" stroke="#ef4444" strokeWidth="2.5" />
            <text
              x="-15"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="22"
              fontWeight="bold"
              fill="#fecaca"
              textAnchor="middle"
            >
              ARRECTOR PILI
            </text>
          </g>

          {/* 3. Folikel Rambut Label */}
          <g transform="translate(275, 185)">
            <line x1="-100" y1="0" x2="-165" y2="0" stroke="#818cf8" strokeWidth="2.5" strokeDasharray="4 4" />
            <circle cx="-170" cy="0" r="5" fill="#818cf8" />
            <rect x="-100" y="-22" width="210" height="44" rx="22" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.5" />
            <text
              x="5"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="22"
              fontWeight="bold"
              fill="#e0e7ff"
              textAnchor="middle"
            >
              FOLIKEL BULU
            </text>
          </g>

          {/* Dynamic Status Action Pill Floating Above */}
          {p > 0.4 && (
            <g transform="translate(-140, -255)">
              <rect x="-150" y="-24" width="300" height="48" rx="24" fill="#991b1b" stroke="#facc15" strokeWidth="3" filter="url(#glowS3)" />
              <text
                x="0"
                y="8"
                fontFamily="'Fredoka', sans-serif"
                fontSize="24"
                fontWeight="bold"
                fill="#fef08a"
                textAnchor="middle"
              >
                ⚡ KONTRAKSI!
              </text>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
