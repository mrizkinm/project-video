import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 2: Diagnosis Ilmiah (174 frames)
 * Dilengkapi CameraRig impact micro-shake saat pita diagnosis muncul (frame 45),
 * line-drawing radar orbit, dan jarum jam berputar dengan recoil.
 */
export const Scene2_Diagnosis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const handAngle = interpolate(frame, [0, 125], [0, 540], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.25)),
  });

  const orbitCircumference = 2 * Math.PI * 365;
  const orbitDashOffset = interpolate(frame, [0, 55], [orbitCircumference, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const leftCardPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 10, stiffness: 190 } });
  const rightCardPop = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 10, stiffness: 190 } });

  const badgeReveal = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 9, stiffness: 200 },
  });
  const badgeScaleX = interpolate(badgeReveal, [0, 0.7, 1], [0.85, 1.05, 1]);
  const badgeScaleY = interpolate(badgeReveal, [0, 0.7, 1], [1.15, 0.96, 1]);

  return (
    <CameraRig zoomFrom={1.03} zoomTo={1.0} startFrame={0} endFrame={174}>
      <AbsoluteFill>
        <ParticleBackground theme="purple" />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <radialGradient id="ep11DiagGlow" cx="50%" cy="42%" r="48%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="540" cy="640" r="500" fill="url(#ep11DiagGlow)" />

          {/* Split Environment Background */}
          <g opacity="0.24">
            <rect x="0" y="340" width="540" height="580" fill="#f59e0b" opacity="0.08" />
            {[380, 420, 460, 500].map((yPos) => (
              <line key={yPos} x1="40" y1={yPos} x2="260" y2={yPos} stroke="#fde68a" strokeWidth="6" strokeLinecap="round" />
            ))}
            <rect x="40" y="830" width="320" height="18" rx="6" fill="#fbbf24" />
            <rect x="70" y="750" width="120" height="80" rx="8" fill="#fbbf24" />
          </g>

          <g opacity="0.28">
            <rect x="540" y="340" width="540" height="580" fill="#38bdf8" opacity="0.08" />
            <circle cx="910" cy="430" r="38" fill="#fde047" />
            <circle cx="928" cy="420" r="34" fill="#1e1b4b" />
            <circle cx="790" cy="410" r="6" fill="#bae6fd" />
            <circle cx="970" cy="510" r="5" fill="#bae6fd" />
            <rect x="740" y="830" width="300" height="18" rx="6" fill="#38bdf8" />
          </g>

          <line x1="60" y1="885" x2="1020" y2="885" stroke="#a855f7" strokeWidth="3" opacity="0.3" />

          {/* Self-Drawing Outer Orbit Ring + Dashed Inner Ring */}
          <circle cx="540" cy="610" r="290" fill="none" stroke="#a855f7" strokeWidth="3" strokeDasharray="14 12" opacity="0.35" />
          <circle
            cx="540"
            cy="610"
            r="365"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeDasharray={orbitCircumference}
            strokeDashoffset={orbitDashOffset}
            opacity="0.35"
          />

          {/* Left Busy Stack Infographic (Elastic Stagger Pop) */}
          <g transform={`translate(185, 620) scale(${leftCardPop})`} opacity={leftCardPop}>
            <rect x="-82" y="-64" width="164" height="136" rx="18" fill="#1e293b" stroke="#f59e0b" strokeWidth="4" />
            <rect x="-56" y="-38" width="112" height="18" rx="6" fill="#fbbf24" />
            <rect x="-56" y="-8" width="84" height="14" rx="6" fill="#94a3b8" />
            <rect x="-56" y="18" width="98" height="14" rx="6" fill="#94a3b8" />
            <rect x="-56" y="44" width="66" height="12" rx="6" fill="#ef4444" />
            <text x="0" y="106" textAnchor="middle" fill="#fde68a" fontSize="22" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              SIANG PADAT
            </text>
          </g>

          {/* Right Night Freedom Infographic (Elastic Stagger Pop) */}
          <g transform={`translate(895, 620) scale(${rightCardPop})`} opacity={rightCardPop}>
            <circle cx="0" cy="4" r="72" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="4" />
            <circle cx="-8" cy="-4" r="32" fill="#fde047" />
            <circle cx="8" cy="-12" r="28" fill="#1e1b4b" />
            <text x="0" y="106" textAnchor="middle" fill="#bae6fd" fontSize="22" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              BARU BEBAS
            </text>
          </g>

          {/* Center Precision 12-Tick Wall Clock */}
          <g transform="translate(540, 610)">
            <circle cx="0" cy="0" r="165" fill="#0f172a" stroke="#a855f7" strokeWidth="14" />
            <circle cx="0" cy="0" r="142" fill="#1e1b4b" stroke="#4c1d95" strokeWidth="3" />
            {Array.from({ length: 12 }).map((_, i) => {
              const isMajor = i % 3 === 0;
              return (
                <line
                  key={i}
                  x1="0"
                  y1={isMajor ? -128 : -126}
                  x2="0"
                  y2={isMajor ? -104 : -114}
                  stroke={isMajor ? '#facc15' : '#c084fc'}
                  strokeWidth={isMajor ? 7 : 4}
                  strokeLinecap="round"
                  transform={`rotate(${i * 30})`}
                />
              );
            })}
            <line x1="0" y1="0" x2="0" y2="-96" stroke="#facc15" strokeWidth="9" strokeLinecap="round" transform={`rotate(${handAngle})`} />
            <line x1="0" y1="0" x2="58" y2="-24" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" transform={`rotate(${handAngle * 0.15})`} />
            <circle cx="0" cy="0" r="12" fill="#facc15" />
          </g>

          {/* Diagnosis Pill Ribbon with Squash & Stretch */}
          <g
            transform={`translate(540, ${interpolate(badgeReveal, [0, 1], [1160, 1030])}) scale(${badgeScaleX}, ${badgeScaleY})`}
            opacity={badgeReveal}
          >
            <rect x="-430" y="-92" width="860" height="184" rx="40" fill="#1e1b4b" stroke="#c084fc" strokeWidth="5" />
            <text
              x="0"
              y="-20"
              textAnchor="middle"
              fill="#facc15"
              fontSize="36"
              fontWeight="900"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="1"
            >
              REVENGE BEDTIME PROCRASTINATION
            </text>
            <text
              x="0"
              y="42"
              textAnchor="middle"
              fill="#e9d5ff"
              fontSize="28"
              fontWeight="700"
              fontFamily="'Plus Jakarta Sans', sans-serif"
            >
              Balas Dendam Waktu Tidur
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
