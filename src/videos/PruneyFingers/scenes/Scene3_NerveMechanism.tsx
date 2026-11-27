import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 3: Mekanisme Sains Inti (270 frames)
 * Upgrade Motion Polish: CameraRig zoom saat vasokonstriksi + impact shake (frame 85),
 * line-drawing jalur saraf, dan BrainMascot auto-blink.
 */
export const Scene3_NerveMechanism: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const signalProgress = interpolate(frame % 60, [0, 60], [0, 1]);
  const signalY = interpolate(signalProgress, [0, 1], [420, 720]);

  const tagLeftPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 10, stiffness: 180 } });
  const tagRightPop = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 10, stiffness: 180 } });

  const constrictRatio = interpolate(frame, [85, 160], [1, 0.38], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const vesselWidth = 42 * constrictRatio;

  const foldDepth = interpolate(frame, [170, 235], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeStep =
    frame < 85
      ? '1. SINYAL SARAF SIMPATIK'
      : frame < 175
        ? '2. PEMBULUH DARAH MENYEMPIT'
        : '3. KULIT TERTARIK & MELIPAT';

  const stepBounce = spring({
    frame: frame < 85 ? frame : frame < 175 ? frame - 85 : frame - 175,
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  const cellOffset = (frame * 3) % 210;

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={85} endFrame={210}>
      <AbsoluteFill>
      <ParticleBackground theme="cyber" />

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <radialGradient id="nerveGlow" cx="50%" cy="55%" r="48%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="540" cy="820" r="480" fill="url(#nerveGlow)" />

        {/* === NEURAL NETWORK DEPTH LAYER (Left & Right Background) === */}
        <g opacity="0.28" stroke="#38bdf8" strokeWidth="4" fill="none">
          <path d="M 90 420 Q 210 490, 180 650 T 260 880" />
          <path d="M 180 650 L 95 760" />
          <circle cx="90" cy="420" r="14" fill="#38bdf8" />
          <circle cx="180" cy="650" r="16" fill="#a855f7" />
          <circle cx="95" cy="760" r="10" fill="#38bdf8" />

          <path d="M 990 400 Q 860 510, 910 660 T 830 890" />
          <path d="M 910 660 L 985 770" />
          <circle cx="990" cy="400" r="14" fill="#38bdf8" />
          <circle cx="910" cy="660" r="16" fill="#a855f7" />
          <circle cx="985" cy="770" r="10" fill="#38bdf8" />
        </g>

        {/* Side Label Tags for Scientific Depth */}
        <g transform={`translate(175, 520) scale(${tagLeftPop})`} opacity={0.85 * tagLeftPop}>
          <rect x="-115" y="-26" width="230" height="52" rx="26" fill="#0f172a" stroke="#a855f7" strokeWidth="3" />
          <text x="0" y="8" textAnchor="middle" fill="#e9d5ff" fontSize="22" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
            SISTEM SARAF
          </text>
        </g>
        <g transform={`translate(905, 520) scale(${tagRightPop})`} opacity={0.85 * tagRightPop}>
          <rect x="-115" y="-26" width="230" height="52" rx="26" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text x="0" y="8" textAnchor="middle" fill="#bae6fd" fontSize="22" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
            VASOKONSTRIKSI
          </text>
        </g>

        {/* Top BrainMascot Sending Commands */}
        <g transform="translate(540, 330)">
          <BrainMascot mood="thinking" scale={1.15} glasses />
        </g>

        {/* Sympathetic Nerve Pathway Line */}
        <path
          d="M 540 430 C 540 520, 540 580, 540 670"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="8"
          strokeDasharray="16 14"
          opacity="0.75"
        />
        <circle cx="540" cy={signalY} r="16" fill="#facc15" />
        <circle cx="540" cy={signalY} r="28" fill="#facc15" opacity="0.3" />

        {/* Cross-Section Anatomy of Fingertip */}
        <g transform="translate(540, 880)">
          {/* Outer Water Film Aura */}
          <path
            d="M -182 180 L -182 -42 C -182 -215, 182 -215, 182 -42 L 182 180"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="6"
            strokeDasharray="14 10"
            opacity="0.55"
          />

          {/* Outer Epidermis */}
          <path
            d="M -165 180 L -165 -40 C -165 -195, 165 -195, 165 -40 L 165 180 Z"
            fill="#fdba74"
            stroke="#ea580c"
            strokeWidth="8"
          />

          {/* Inner Dermis Tissue */}
          <path
            d="M -130 180 L -130 -35 C -130 -150, 130 -150, 130 -35 L 130 180 Z"
            fill="#fecaca"
            opacity="0.65"
          />

          {/* Blood Vessels (Constricting during Sub-phase 3B!) */}
          <rect
            x={-68 - vesselWidth / 2}
            y="-95"
            width={vesselWidth}
            height="255"
            rx={vesselWidth / 2}
            fill="#dc2626"
          />
          <rect
            x={68 - vesselWidth / 2}
            y="-95"
            width={vesselWidth}
            height="255"
            rx={vesselWidth / 2}
            fill="#dc2626"
          />

          {/* Flowing Blood Cells inside Vessels */}
          <circle cx="-68" cy={135 - cellOffset} r={Math.max(4, vesselWidth * 0.25)} fill="#fca5a5" opacity="0.9" />
          <circle cx="68" cy={110 - ((cellOffset + 90) % 210)} r={Math.max(4, vesselWidth * 0.25)} fill="#fca5a5" opacity="0.9" />

          {/* Constriction Inward Arrows */}
          {frame >= 85 && (
            <g opacity={interpolate(frame, [85, 110], [0, 1], { extrapolateRight: 'clamp' })}>
              <path d="M -120 20 L -95 20 M -103 10 L -92 20 L -103 30" stroke="#facc15" strokeWidth="6" strokeLinecap="round" fill="none" />
              <path d="M -16 20 L -41 20 M -33 10 L -44 20 L -33 30" stroke="#facc15" strokeWidth="6" strokeLinecap="round" fill="none" />
              <path d="M 16 20 L 41 20 M 33 10 L 44 20 L 33 30" stroke="#facc15" strokeWidth="6" strokeLinecap="round" fill="none" />
              <path d="M 120 20 L 95 20 M 103 10 L 92 20 L 103 30" stroke="#facc15" strokeWidth="6" strokeLinecap="round" fill="none" />
            </g>
          )}

          {/* Skin Fold Grooves */}
          {foldDepth > 0 && (
            <g opacity={foldDepth}>
              <path d="M -95 -115 Q -65 -30, -95 55 Q -65 110, -95 160" fill="none" stroke="#9a3412" strokeWidth="9" strokeLinecap="round" />
              <path d="M 0 -135 Q 28 -45, 0 45 Q 28 110, 0 165" fill="none" stroke="#9a3412" strokeWidth="9" strokeLinecap="round" />
              <path d="M 95 -115 Q 65 -30, 95 55 Q 65 110, 95 160" fill="none" stroke="#9a3412" strokeWidth="9" strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* Bottom Step Indicator Pill */}
        <g transform={`translate(540, 1165) scale(${interpolate(stepBounce, [0, 1], [0.92, 1])})`}>
          <rect x="-320" y="-40" width="640" height="80" rx="40" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="4" />
          <text
            x="0"
            y="11"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="30"
            fontWeight="800"
            fontFamily="'Fredoka', sans-serif"
          >
            {activeStep}
          </text>
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
