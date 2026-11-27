import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

interface ProgressBarProps {
  color?: string;
  height?: number;
  showCat?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  color = '#f59e0b',
  height = 10,
  showCat = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Progress from 0% to 100%
  const progressPercent = Math.min(100, Math.max(0, (frame / durationInFrames) * 100));

  // ── CAT WALK ANIMATION CALCULATIONS ──
  // Walking cycle frequency (4-beat quadruped walk cadence)
  const walkSpeed = 0.45;
  const legSwingA = Math.sin(frame * walkSpeed) * 22; // Front-right & back-left
  const legSwingB = -legSwingA;                       // Front-left & back-right

  // Vertical body bounce (natural trotting bob)
  const bobY = Math.abs(Math.sin(frame * walkSpeed)) * 3;

  // Gentle tail sway
  const tailAngle = Math.sin(frame * 0.28) * 16;

  // Ear twitch every ~60 frames
  const earTwitch = Math.sin(frame * 0.6) > 0.85 ? 4 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: height + 36, // Room for the walking cat on top of the bar
        pointerEvents: 'none',
        zIndex: 200,
      }}
    >
      {/* ── 1. WALKING CAT ICON ON PROGRESS HEAD ── */}
      {showCat && (
        <div
          style={{
            position: 'absolute',
            bottom: height - 7, // Cat paws touch directly on the top of the bar
            left: `clamp(32px, ${progressPercent}%, calc(100% - 32px))`,
            transform: 'translateX(-50%)',
            width: 64,
            height: 48,
            filter: 'drop-shadow(0px 4px 8px rgba(0,0,0,0.6))',
            transition: 'left 0.05s linear',
          }}
        >
          <svg
            viewBox="0 0 68 50"
            style={{
              width: '100%',
              height: '100%',
              overflow: 'visible',
            }}
          >
            <defs>
              {/* Cat fur gradient (Warm ginger tabby) */}
              <linearGradient id="catFurGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fb923c" />
                <stop offset="50%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#ea580c" />
              </linearGradient>

              {/* Darker leg shading for depth */}
              <linearGradient id="catBackLegGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ea580c" />
                <stop offset="100%" stopColor="#c2410c" />
              </linearGradient>
            </defs>

            {/* Whole Cat Body with Trotting Bob */}
            <g transform={`translate(0, ${-bobY})`}>
              {/* ── BACK LAYER LEGS (Distant legs in shadow) ── */}
              {/* Back-Right Leg (Behind) */}
              <g transform={`translate(16, 28) rotate(${legSwingB})`}>
                <line x1="0" y1="0" x2="-2" y2="14" stroke="url(#catBackLegGrad)" strokeWidth="4.5" strokeLinecap="round" />
                {/* White Paw */}
                <ellipse cx="-2" cy="14" rx="3.5" ry="2.5" fill="#ffffff" />
              </g>

              {/* Front-Right Leg (Behind) */}
              <g transform={`translate(42, 28) rotate(${legSwingA})`}>
                <line x1="0" y1="0" x2="-1" y2="14" stroke="url(#catBackLegGrad)" strokeWidth="4.5" strokeLinecap="round" />
                {/* White Paw */}
                <ellipse cx="-1" cy="14" rx="3.5" ry="2.5" fill="#ffffff" />
              </g>

              {/* ── TAIL (Wagging happily up and backwards) ── */}
              <g transform={`translate(12, 22) rotate(${tailAngle})`}>
                <path
                  d="M 0 0 C -12 -6 -16 -18 -8 -26 C -4 -30 2 -26 0 -22 C -4 -16 -2 -6 4 0 Z"
                  fill="#f97316"
                  stroke="#ea580c"
                  strokeWidth="1.5"
                />
                {/* White tail tip */}
                <circle cx="-6" cy="-25" r="3.5" fill="#ffffff" />
              </g>

              {/* ── CHUBBY CAT TORSO ── */}
              <path
                d="M 12 24
                   C 10 16 20 12 30 12
                   C 42 12 48 16 48 24
                   C 48 30 40 33 28 33
                   C 16 33 12 30 12 24 Z"
                fill="url(#catFurGrad)"
                stroke="#c2410c"
                strokeWidth="1.5"
              />

              {/* White Belly Patch */}
              <path
                d="M 22 28 C 26 25 34 25 38 28 C 36 32 24 32 22 28 Z"
                fill="#ffffff"
                opacity="0.9"
              />

              {/* Cute Tabby Stripes on Back */}
              <path d="M 24 13 L 26 18" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
              <path d="M 31 13 L 33 18" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
              <path d="M 38 14 L 39 19" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />

              {/* ── FOREGROUND LEGS (Closer legs in bright orange) ── */}
              {/* Back-Left Leg (Fore) */}
              <g transform={`translate(20, 28) rotate(${legSwingA})`}>
                <line x1="0" y1="0" x2="-2" y2="15" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
                {/* White Sock / Paw */}
                <ellipse cx="-2" cy="15" rx="4" ry="3" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
              </g>

              {/* Front-Left Leg (Fore) */}
              <g transform={`translate(38, 28) rotate(${legSwingB})`}>
                <line x1="0" y1="0" x2="-1" y2="15" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
                {/* White Sock / Paw */}
                <ellipse cx="-1" cy="15" rx="4" ry="3" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
              </g>

              {/* ── CAT HEAD & CUTE FACE ── */}
              <g transform="translate(46, 17)">
                {/* Ears */}
                {/* Left Ear */}
                <polygon
                  points="-4,-9 3,-18 7,-7"
                  fill="#ea580c"
                  stroke="#c2410c"
                  strokeWidth="1"
                  transform={`rotate(${-earTwitch})`}
                />
                <polygon points="-2,-9 3,-15 6,-8" fill="#fecdd3" />

                {/* Right Ear */}
                <polygon
                  points="6,-8 13,-17 16,-6"
                  fill="#ea580c"
                  stroke="#c2410c"
                  strokeWidth="1"
                  transform={`rotate(${earTwitch})`}
                />
                <polygon points="8,-8 13,-14 15,-7" fill="#fecdd3" />

                {/* Head Circle */}
                <circle cx="6" cy="0" r="12" fill="url(#catFurGrad)" stroke="#c2410c" strokeWidth="1.5" />

                {/* White Muzzle */}
                <ellipse cx="9" cy="4" rx="6" ry="4" fill="#ffffff" />

                {/* Happy Closed Eyes (^ ^) */}
                <path d="M 4 -2 Q 7 -6 9 -2" fill="none" stroke="#451a03" strokeWidth="2" strokeLinecap="round" />
                <path d="M 11 -2 Q 13 -6 15 -2" fill="none" stroke="#451a03" strokeWidth="2" strokeLinecap="round" />

                {/* Tiny Pink Nose */}
                <polygon points="9,2 11,2 10,4" fill="#f43f5e" />

                {/* Cute W-mouth (:3) */}
                <path d="M 8 5 Q 9 7 10 5 Q 11 7 12 5" fill="none" stroke="#78350f" strokeWidth="1.2" strokeLinecap="round" />

                {/* Tiny Whiskers */}
                <line x1="12" y1="2" x2="18" y2="0" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
                <line x1="12" y1="4" x2="18" y2="4" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
                <line x1="12" y1="6" x2="17" y2="8" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
              </g>
            </g>
          </svg>
        </div>
      )}

      {/* ── 2. PROGRESS BAR TRACK & FILL ── */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height,
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          borderTop: '1px solid rgba(255, 255, 255, 0.15)',
          overflow: 'hidden',
        }}
      >
        {/* Animated Gradient Fill */}
        <div
          style={{
            width: `${progressPercent}%`,
            height: '100%',
            background: `linear-gradient(90deg, #f59e0b, ${color}, #fbbf24)`,
            boxShadow: `0 0 12px ${color}`,
            borderRadius: '0 4px 4px 0',
            transition: 'width 0.05s linear',
          }}
        />
      </div>
    </div>
  );
};
