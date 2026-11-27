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
 * Scene 6: Gelombang Berdesir Lewat Saraf Tulang Belakang
 * Upgrade Motion Polish: CameraRig pan mengikuti aliran sinyal getar dari atas ke bawah.
 */
export const Scene6_EmotionalChills: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 190 },
  });

  // Traveling chill wave along spinal cord (from -120 to +240)
  const waveCycle = (frame % 48) / 48;
  const pulseY = interpolate(waveCycle, [0, 1], [-120, 240]);

  return (
    <CameraRig zoomFrom={1.04} zoomTo={1.02} panYFrom={25} panYTo={-25} startFrame={0} endFrame={189}>
      <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES ── */}
      <ParticleBackground theme="purple" transparentBg={false} />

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
            border: '4px solid #8b5cf6',
            borderRadius: '999px',
            padding: '14px 52px',
            boxShadow: '0 12px 35px rgba(139, 92, 246, 0.5)',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '40px',
              fontWeight: 700,
              color: '#ede9fe',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            GETARAN SARAF
          </span>
        </div>
      </div>

      {/* ── 3. FULL-HEIGHT GLOWING ANATOMY SILHOUETTE (NO BOXES) ── */}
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
          <radialGradient id="spinePulseS6" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="1" />
            <stop offset="45%" stopColor="#f43f5e" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="bodyAuraS6" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>

          <filter id="glowS6" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient Purple Glow behind Silhouette */}
        <circle cx="540" cy="700" r="420" fill="url(#bodyAuraS6)" />

        {/* ── BIO-ELECTRIC CHAMBER ENVIRONMENTAL BACKGROUND ── */}
        {/* Concentric Acoustic Sound Rings Radiating from Brain Center (540, 465) */}
        {[170, 260, 350, 440].map((rVal, idx) => (
          <circle
            key={idx}
            cx="540"
            cy="465"
            r={rVal}
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="2"
            strokeDasharray="10 16"
            opacity={0.22 - idx * 0.04}
          />
        ))}

        {/* Background Equalizer Skyline & Grounded Horizon Stage (Y=1085) */}
        {[90, 155, 220, 815, 880, 945].map((bx, idx) => {
          const bh = 140 + (idx % 3) * 70 + Math.sin(frame * 0.16 + idx) * 24;
          return (
            <rect
              key={idx}
              x={bx}
              y={1085 - bh}
              width="40"
              height={bh}
              rx="10"
              fill="#2e1065"
              opacity="0.45"
            />
          );
        })}

        <path
          d="M 0 1085 Q 540 1065, 1080 1085 L 1080 1185 Q 540 1165, 0 1185 Z"
          fill="#0b1126"
        />
        <path
          d="M 0 1085 Q 540 1065, 1080 1085"
          stroke="#8b5cf6"
          strokeWidth="3.5"
          fill="none"
          opacity="0.55"
        />

        {/* Central Anatomy Silhouette Group (Center X=540, Y=740) */}
        <g transform={`translate(540, 740) scale(${enterSpring})`}>
          {/* Animated Sound Equalizer Bars Flanking Silhouette */}
          {[-380, -330, 330, 380].map((eqX, idx) => {
            const barH = 45 + Math.abs(Math.sin(frame * 0.22 + idx * 1.3)) * 85;
            return (
              <rect
                key={idx}
                x={eqX - 10}
                y={-barH / 2}
                width="20"
                height={barH}
                rx="10"
                fill="#8b5cf6"
                opacity="0.35"
              />
            );
          })}

          {/* Sleek Upper Torso, Neck, and Arms Contour (Kurzgesagt Vector) */}
          <path
            d="M -68 -185
               C -75 -160, -85 -150, -160 -130
               C -255 -105, -295 -10, -295 130
               L -255 290
               L -195 290
               L -185 110
               L -165 320
               L 165 320
               L 185 110
               L 195 290
               L 255 290
               L 295 130
               C 295 -10, 255 -105, 160 -130
               C 85 -150, 75 -160, 68 -185
               Z"
            fill="#0f172a"
            stroke="#6d28d9"
            strokeWidth="4.5"
          />

          {/* Anatomical Head & Glowing Brain Core */}
          <ellipse cx="0" cy="-275" rx="88" ry="100" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="4.5" />
          {/* Stylized Glowing Brain Inside Cranium */}
          <path
            d="M -50 -285 C -65 -330, -10 -355, 0 -325 C 10 -355, 65 -330, 50 -285 C 65 -245, 25 -220, 0 -230 C -25 -220, -65 -245, -50 -285 Z"
            fill="#f472b6"
            opacity="0.88"
            filter="url(#glowS6)"
          />

          {/* Central Spinal Column */}
          <line x1="0" y1="-175" x2="0" y2="275" stroke="#312e81" strokeWidth="22" strokeLinecap="round" />

          {/* Segmented Vertebrae Nodes */}
          {[-140, -90, -40, 10, 60, 110, 160, 210, 260].map((vy, idx) => {
            const dist = Math.abs(pulseY - vy);
            const active = dist < 45;
            return (
              <circle
                key={idx}
                cx="0"
                cy={vy}
                r={active ? 11 : 7}
                fill={active ? '#fde047' : '#6366f1'}
              />
            );
          })}

          {/* Branching Peripheral Nerves to Shoulders & Arms */}
          {[-90, -25, 40, 105].map((vy, idx) => {
            const dist = Math.abs(pulseY - vy);
            const nerveOp = interpolate(dist, [0, 70], [1, 0.25], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const armEndY = vy + 95 + idx * 12;
            const armEndX = 245 + (idx === 1 ? 15 : 0);

            return (
              <g key={idx}>
                {/* Left Nerve Arc */}
                <path
                  d={`M 0 ${vy} C -80 ${vy - 25}, -185 ${vy + 15}, ${-armEndX} ${armEndY}`}
                  stroke={dist < 50 ? '#fde047' : '#c084fc'}
                  strokeWidth={dist < 50 ? 5.5 : 3.5}
                  strokeDasharray="8 8"
                  fill="none"
                  opacity={nerveOp}
                />
                <circle
                  cx={-armEndX}
                  cy={armEndY}
                  r={dist < 50 ? 9 : 4}
                  fill="#fde047"
                  opacity={nerveOp}
                />

                {/* Right Nerve Arc */}
                <path
                  d={`M 0 ${vy} C 80 ${vy - 25}, 185 ${vy + 15}, ${armEndX} ${armEndY}`}
                  stroke={dist < 50 ? '#fde047' : '#c084fc'}
                  strokeWidth={dist < 50 ? 5.5 : 3.5}
                  strokeDasharray="8 8"
                  fill="none"
                  opacity={nerveOp}
                />
                <circle
                  cx={armEndX}
                  cy={armEndY}
                  r={dist < 50 ? 9 : 4}
                  fill="#fde047"
                  opacity={nerveOp}
                />
              </g>
            );
          })}

          {/* Traveling Electric Energy Pulse Along Spine */}
          <ellipse
            cx="0"
            cy={pulseY}
            rx="42"
            ry="32"
            fill="url(#spinePulseS6)"
            filter="url(#glowS6)"
          />

          {/* ── MINIMAL CLEAN POINTER LABELS (Only 2 short labels!) ── */}
          <g transform="translate(-285, -245)">
            <line x1="95" y1="20" x2="185" y2="85" stroke="#a78bfa" strokeWidth="2.5" strokeDasharray="4 4" />
            <rect x="-110" y="-22" width="220" height="44" rx="22" fill="#2e1065" stroke="#a78bfa" strokeWidth="2.5" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="21"
              fontWeight="bold"
              fill="#ede9fe"
              textAnchor="middle"
            >
              SUMSUM TULANG
            </text>
          </g>

          <g transform="translate(285, -245)">
            <line x1="-80" y1="25" x2="-40" y2="175" stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="4 4" />
            <rect x="-110" y="-22" width="220" height="44" rx="22" fill="#4c0519" stroke="#f43f5e" strokeWidth="2.5" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="21"
              fontWeight="bold"
              fill="#ffe4e6"
              textAnchor="middle"
            >
              SARAF LENGAN
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
