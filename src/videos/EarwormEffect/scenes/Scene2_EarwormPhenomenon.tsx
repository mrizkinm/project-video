import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 2: Fenomena Earworm — Kaset Pita Tersangkut (3.5s - 9.0s | 165 frames)
 * Tema Amber hangat + Kaset Pita Retro Horizontal dengan pita magnetik kusut melingkar.
 */
export const Scene2_EarwormPhenomenon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reelRotate = (frame * 8) % 360;
  const tapeSpring = spring({ frame: frame - 6, fps, config: { damping: 12, stiffness: 165 } });
  const labelSpring = spring({ frame: frame - 42, fps, config: { damping: 12, stiffness: 160 } });
  const waveShift = (frame * 3) % 100;

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={187}>
      <AbsoluteFill>
        <ParticleBackground theme="amber" />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <radialGradient id="ep13-amber-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Kaset Pita Retro Raksasa */}
          <g transform={`translate(540, 620) scale(${tapeSpring})`}>
            <circle cx="0" cy="0" r="320" fill="url(#ep13-amber-glow)" />

            {/* Pita Magnetik Kusut Melingkar di Bawah Kaset */}
            <path
              d="M -140 165 C -220 260 220 260 140 165 C 90 225 -90 225 -140 165"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="6"
              strokeDasharray="18 10"
              strokeDashoffset={-waveShift}
            />

            {/* Bodi Kaset */}
            <rect x="-320" y="-190" width="640" height="370" rx="34" fill="#1e293b" stroke="#f59e0b" strokeWidth="6" />
            <rect x="-280" y="-150" width="560" height="190" rx="18" fill="#fef3c7" />
            <rect x="-280" y="-150" width="560" height="46" rx="12" fill="#f59e0b" />

            {/* Jendela Tengah Kaset & 2 Roda Pita Berputar */}
            <rect x="-210" y="-65" width="420" height="90" rx="45" fill="#0f172a" />
            <g transform={`translate(-115, -20) rotate(${reelRotate})`}>
              <circle cx="0" cy="0" r="34" fill="#e2e8f0" />
              <rect x="-5" y="-26" width="10" height="52" fill="#0f172a" />
              <rect x="-26" y="-5" width="52" height="10" fill="#0f172a" />
            </g>
            <g transform={`translate(115, -20) rotate(${reelRotate})`}>
              <circle cx="0" cy="0" r="34" fill="#e2e8f0" />
              <rect x="-5" y="-26" width="10" height="52" fill="#0f172a" />
              <rect x="-26" y="-5" width="52" height="10" fill="#0f172a" />
            </g>

            {/* Bagian Bawah Kaset */}
            <polygon points="-200,180 -170,115 170,115 200,180" fill="#334155" stroke="#64748b" strokeWidth="3" />
          </g>

          {/* Label Ringkas */}
          <g transform={`translate(540, 1065) scale(${labelSpring})`} opacity={labelSpring}>
            <rect x="-210" y="-42" width="420" height="84" rx="42" fill="#0f172a" fillOpacity="0.9" stroke="#facc15" strokeWidth="3" />
            <text x="0" y="13" textAnchor="middle" fill="#fde047" fontSize="40" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              EARWORM
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
