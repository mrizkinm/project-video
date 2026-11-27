import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 4: Plot Twist & Fungsi Evolusi (287 frames)
 * Upgrade Motion Polish: CameraRig pan saat transisi ke cengkeraman gelas (4B),
 * squash & stretch stamp, dan self-drawing grip ring.
 */
export const Scene4_TireTreadTwist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhaseB = frame >= 145;
  const waterFlowOffset = (frame * 6) % 60;

  const stampPop = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 190 },
  });
  const stampScaleX = interpolate(stampPop, [0, 0.65, 1], [1.14, 0.96, 1]);
  const stampScaleY = interpolate(stampPop, [0, 0.65, 1], [0.86, 1.04, 1]);

  const phaseBSlide = spring({
    frame: Math.max(0, frame - 145),
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const ringCircumference = 2 * Math.PI * 165;
  const ringDashOffset = interpolate(frame, [145, 200], [ringCircumference, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig
      zoomFrom={isPhaseB ? 1.08 : 1.0}
      zoomTo={isPhaseB ? 1.02 : 1.04}
      panXFrom={isPhaseB ? -70 : 0}
      panXTo={0}
      startFrame={isPhaseB ? 145 : 0}
      endFrame={isPhaseB ? 235 : 140}
    >
      <AbsoluteFill>
      <ParticleBackground theme="emerald" />

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <radialGradient id="twistGlow" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#064e3b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="540" cy="800" r="500" fill="url(#twistGlow)" />

        {/* Top Stamp Headline */}
        <g transform={`translate(540, 260) scale(${stampScaleX}, ${stampScaleY})`}>
          <rect x="-310" y="-46" width="620" height="92" rx="46" fill="#10b981" stroke="#ffffff" strokeWidth="5" />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="40"
            fontWeight="900"
            fontFamily="'Fredoka', sans-serif"
          >
            TAPAK BAN ANTI-SLIP
          </text>
        </g>

        {/* Sub-Phase 4A: Wet Road Surface + Tire Tread Channeling Water */}
        {!isPhaseB && (
          <g transform="translate(540, 760)">
            {/* Wet Road Puddle Base */}
            <ellipse cx="0" cy="215" rx="430" ry="62" fill="#0284c7" opacity="0.4" />
            <ellipse cx="0" cy="215" rx="340" ry="42" fill="#38bdf8" opacity="0.25" />

            {/* Diagonal Rain / Splash Streaks */}
            <g stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" opacity="0.45">
              <line x1="-380" y1="-220" x2="-410" y2="-160" />
              <line x1="-310" y1="-120" x2="-340" y2="-60" />
              <line x1="360" y1="-200" x2="330" y2="-140" />
              <line x1="390" y1="-40" x2="360" y2="20" />
            </g>

            {/* Tire Cylinder Block */}
            <rect x="-190" y="-240" width="380" height="480" rx="48" fill="#1e293b" stroke="#64748b" strokeWidth="10" />

            {/* Deep Tire Tread Grooves + Outflow Splashes */}
            {[-150, -50, 50, 150].map((yPos, idx) => (
              <g key={idx}>
                <path
                  d={`M -165 ${yPos + 35} L 0 ${yPos - 25} L 165 ${yPos + 35}`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="22"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Water Outflow Drops to Left & Right */}
                <circle cx={-235 - waterFlowOffset * 1.1} cy={yPos + 45} r="9" fill="#38bdf8" opacity="0.85" />
                <circle cx={235 + waterFlowOffset * 1.1} cy={yPos + 45} r="9" fill="#38bdf8" opacity="0.85" />
                <path
                  d={`M ${-90 - waterFlowOffset * 0.6} ${yPos + 15} L ${-145 - waterFlowOffset * 0.6} ${yPos + 35}`}
                  stroke="#bae6fd"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${90 + waterFlowOffset * 0.6} ${yPos + 15} L ${145 + waterFlowOffset * 0.6} ${yPos + 35}`}
                  stroke="#bae6fd"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Bottom Explanatory Pill */}
            <g transform="translate(0, 350)">
              <rect x="-320" y="-38" width="640" height="76" rx="38" fill="#0f172a" stroke="#34d399" strokeWidth="4" />
              <text
                x="0"
                y="10"
                textAnchor="middle"
                fill="#a7f3d0"
                fontSize="28"
                fontWeight="800"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                ALUR MEMBUANG AIR KE SAMPING
              </text>
            </g>
          </g>
        )}

        {/* Sub-Phase 4B: Kitchen Counter + MainCharacter Gripping Wet Glass */}
        {isPhaseB && (
          <g opacity={phaseBSlide}>
            {/* Subtle Kitchen Window & Tile Backdrop */}
            <rect x="110" y="420" width="260" height="220" rx="22" fill="#064e3b" stroke="#34d399" strokeWidth="4" opacity="0.45" />
            <line x1="240" y1="420" x2="240" y2="640" stroke="#34d399" strokeWidth="4" opacity="0.45" />
            <line x1="110" y1="530" x2="370" y2="530" stroke="#34d399" strokeWidth="4" opacity="0.45" />

            {/* Wet Countertop behind Right Glass */}
            <rect x="530" y="900" width="460" height="28" rx="12" fill="#1e293b" stroke="#34d399" strokeWidth="3" opacity="0.85" />

            {/* Floor Shadow */}
            <ellipse cx="340" cy="1210" rx="160" ry="24" fill="#020617" opacity="0.55" />

            {/* MainCharacter */}
            <g transform="translate(340, 940)">
              <MainCharacter mood="eureka" scale={1.18} />
            </g>

            {/* Wet Glass with Self-Drawing Green Grip Ring on Right */}
            <g transform="translate(750, 770)">
              <circle
                cx="0"
                cy="0"
                r="165"
                fill="none"
                stroke="#34d399"
                strokeWidth="6"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringDashOffset}
                transform="rotate(-90)"
              />
              <path
                d="M -68 -110 L 68 -110 L 52 110 L -52 110 Z"
                fill="#38bdf8"
                fillOpacity="0.35"
                stroke="#bae6fd"
                strokeWidth="8"
                strokeLinejoin="round"
              />
              <path d="M -58 -20 L 58 -20 L 48 100 L -48 100 Z" fill="#0ea5e9" opacity="0.7" />
              {/* Water Droplets on Glass */}
              <circle cx="-25" cy="-50" r="7" fill="#e0f2fe" opacity="0.8" />
              <circle cx="22" cy="10" r="9" fill="#e0f2fe" opacity="0.8" />
              <circle cx="-15" cy="55" r="6" fill="#e0f2fe" opacity="0.8" />
              {/* Checkmark Badge */}
              <circle cx="75" cy="-95" r="42" fill="#10b981" stroke="#ffffff" strokeWidth="5" />
              <path d="M 56 -95 L 70 -80 L 96 -110" fill="none" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Bottom Ribbon */}
            <g transform="translate(750, 1050)">
              <rect x="-190" y="-34" width="380" height="68" rx="34" fill="#064e3b" stroke="#34d399" strokeWidth="4" />
              <text
                x="0"
                y="9"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="26"
                fontWeight="800"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                CENGKERAMAN MANTAP
              </text>
            </g>
          </g>
        )}
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
