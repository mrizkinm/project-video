import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export type PatternType = 'wavy-bands' | 'organic-blobs' | 'scrolling-grid' | 'wavy-stripes';
export type PatternTheme = 'indigo-pop' | 'coral-pop' | 'teal-pop' | 'purple-pop';

interface PatternBackgroundProps {
  pattern?: PatternType;
  theme?: PatternTheme;
}

const PALETTES: Record<PatternTheme, { base: string; c1: string; c2: string; c3: string }> = {
  'indigo-pop': {
    base: '#0f172a',
    c1: '#1e1b4b',
    c2: '#0284c7',
    c3: '#6366f1',
  },
  'coral-pop': {
    base: '#2e1065',
    c1: '#4c1d95',
    c2: '#db2777',
    c3: '#f59e0b',
  },
  'teal-pop': {
    base: '#042f2e',
    c1: '#064e3b',
    c2: '#0d9488',
    c3: '#34d399',
  },
  'purple-pop': {
    base: '#1e1b4b',
    c1: '#312e81',
    c2: '#7c3aed',
    c3: '#ec4899',
  },
};

/**
 * Kurzgesagt-inspired living patterned background (lightweight SVG waves, blobs, and scrolling grids).
 */
export const PatternBackground: React.FC<PatternBackgroundProps> = ({
  pattern = 'wavy-bands',
  theme = 'indigo-pop',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = PALETTES[theme];

  const waveShift = Math.sin((frame / fps) * Math.PI * 1.5) * 36;
  const blobPulse = interpolate(Math.sin((frame / fps) * Math.PI * 1.2), [-1, 1], [0.95, 1.05]);
  const gridOffset = (frame * 1.6) % 90;

  return (
    <AbsoluteFill style={{ backgroundColor: p.base, overflow: 'hidden' }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0 }}
      >
        {pattern === 'wavy-bands' && (
          <g>
            <path
              d={`M 0 0 L 1080 0 L 1080 560 Q 760 ${620 + waveShift}, 540 560 T 0 580 Z`}
              fill={p.c1}
              opacity="0.85"
            />
            <path
              d={`M 0 540 Q 270 ${490 - waveShift}, 540 540 T 1080 520 L 1080 1240 Q 780 ${1300 + waveShift}, 540 1240 T 0 1260 Z`}
              fill={p.c3}
              opacity="0.22"
            />
            <path
              d={`M 0 1280 Q 320 ${1230 - waveShift * 0.8}, 640 1280 T 1080 1260 L 1080 1920 L 0 1920 Z`}
              fill={p.c2}
              opacity="0.2"
            />
          </g>
        )}

        {pattern === 'organic-blobs' && (
          <g transform={`translate(540, 820) scale(${blobPulse})`}>
            <circle cx="0" cy="0" r="680" fill={p.c1} opacity="0.7" />
            <path
              d={`M -520 -120 Q -480 ${-480 + waveShift}, -80 -510 Q 360 -540, 490 -180 Q 560 180, 260 440 Q -120 ${540 - waveShift}, -440 310 Q -580 120, -520 -120 Z`}
              fill={p.c2}
              opacity="0.24"
            />
            <path
              d={`M -360 -90 Q -320 ${-350 - waveShift * 0.7}, -40 -360 Q 260 -370, 350 -110 Q 390 150, 160 320 Q -90 ${370 + waveShift * 0.7}, -310 210 Q -400 70, -360 -90 Z`}
              fill={p.c3}
              opacity="0.18"
            />
          </g>
        )}

        {pattern === 'scrolling-grid' && (
          <g opacity="0.24" stroke={p.c3} strokeWidth="3">
            {Array.from({ length: 16 }).map((_, i) => {
              const x = i * 90 - 180 + gridOffset;
              return <line key={`v-${i}`} x1={x} y1="0" x2={x - 320} y2="1920" />;
            })}
            {Array.from({ length: 24 }).map((_, i) => {
              const y = i * 90 - 90 + gridOffset;
              return <line key={`h-${i}`} x1="0" y1={y} x2="1080" y2={y + 180} />;
            })}
          </g>
        )}

        {pattern === 'wavy-stripes' && (
          <g opacity="0.2">
            {Array.from({ length: 8 }).map((_, i) => {
              const xBase = i * 160 - 40;
              return (
                <path
                  key={i}
                  d={`M ${xBase} 0 Q ${xBase + 60 + waveShift * 0.6} 480, ${xBase} 960 T ${xBase} 1920`}
                  fill="none"
                  stroke={i % 2 === 0 ? p.c2 : p.c3}
                  strokeWidth="56"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
