import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 1: Hook Keresahan — Merinding Dingin vs Musik Favorit
 * Latar dunia nyata terbelah dua (Tanpa ParticleBackground):
 * Kiri: Hutan pinus malam bersalju + pagar kayu dingin.
 * Kanan: Panggung konser musik nyata (truss lampu sorot + tumpukan speaker).
 */
export const Scene1_ColdGoosebumps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 190 },
  });
  const headerScaleX = interpolate(enterSpring, [0, 0.65, 1], [1.14, 0.96, 1]);
  const headerScaleY = interpolate(enterSpring, [0, 0.65, 1], [0.86, 1.05, 1]);

  // Dynamic shiver & musical wave motion
  const shiverX = Math.sin(frame * 0.8) * 3.5;
  const hairPop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  // Animated wind swirl offset
  const windOffset = (frame * 6) % 240;

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.06} panYFrom={0} panYTo={-10} startFrame={0} endFrame={189}>
      <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>

      {/* ── 2. TOP HEADER STAMP (Clean, Minimalist, Safe at Y=175) ── */}
      <div
        style={{
          position: 'absolute',
          top: '175px',
          left: '50%',
          transform: `translateX(-50%) scale(${headerScaleX}, ${headerScaleY})`,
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
            gap: '12px',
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
            KENAPA MERINDING?
          </span>
        </div>
      </div>

      {/* ── 3. ORGANIC DUAL-WORLD ILLUSTRATION CANVAS (NO PPT BOXES) ── */}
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
          <radialGradient id="coldAuraEp9S1" cx="25%" cy="40%" r="45%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#0284c7" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="musicAuraEp9S1" cx="75%" cy="40%" r="45%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#ec4899" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="floorRimGradS1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#facc15" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>

          <filter id="glowCyanS1" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glowPurpleS1" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left & Right Real-World Sky/Stage Backdrops */}
        <rect x="0" y="0" width="540" height="1145" fill="#07162b" />
        <rect x="540" y="0" width="540" height="1145" fill="#170b2b" />
        <rect x="0" y="200" width="540" height="945" fill="url(#coldAuraEp9S1)" />
        <rect x="540" y="200" width="540" height="945" fill="url(#musicAuraEp9S1)" />

        {/* ── RICH KURZGESAGT SPLIT ENVIRONMENTAL BACKGROUND ── */}
        {/* LEFT ENV: Icy Mountain Peaks, Crescent Moon & Pine Silhouettes */}
        <g opacity="0.65">
          {/* Soft Crescent Moon at Top Left */}
          <circle cx="115" cy="300" r="34" fill="#bae6fd" opacity="0.28" />
          <circle cx="132" cy="292" r="28" fill="#07162b" />

          {/* Distant Frost Mountain Range */}
          <path
            d="M 0 1145 L 0 920 L 130 780 L 250 885 L 385 745 L 540 930 L 540 1145 Z"
            fill="#0a213d"
          />
          <path
            d="M 0 1145 L 0 1000 L 95 900 L 215 980 L 350 870 L 540 1030 L 540 1145 Z"
            fill="#0d2c4f"
          />

          {/* Stylized Pine Trees on Left Slope */}
          {[
            { x: 65, y: 975, s: 1.0 },
            { x: 145, y: 1005, s: 0.8 },
            { x: 230, y: 1030, s: 0.65 },
          ].map((tree, idx) => (
            <g key={idx} transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`} fill="#133d6b">
              <polygon points="0,-65 -32,0 32,0" />
              <polygon points="0,-95 -24,-35 24,-35" />
            </g>
          ))}

          {/* Drifting Snowflakes */}
          {[
            { x: 80, y: 420 },
            { x: 170, y: 690 },
            { x: 340, y: 360 },
            { x: 420, y: 640 },
            { x: 110, y: 830 },
          ].map((snow, idx) => {
            const sy = snow.y + ((frame * 1.4 + idx * 35) % 90);
            return (
              <circle
                key={idx}
                cx={snow.x + Math.sin(frame * 0.08 + idx) * 10}
                cy={sy}
                r={3 + (idx % 3)}
                fill="#bae6fd"
                opacity="0.55"
              />
            );
          })}
          {/* Subtle Wooden Porch Railing on Left */}
          <rect x="0" y="1065" width="320" height="12" rx="4" fill="#1e3a5f" />
          <rect x="35" y="1077" width="14" height="68" fill="#172554" />
          <rect x="160" y="1077" width="14" height="68" fill="#172554" />
          <rect x="285" y="1077" width="14" height="68" fill="#172554" />
        </g>

        {/* RIGHT ENV: Realistic Concert Stage Truss, Spotlights & Speaker Stacks */}
        <g opacity="0.78">
          {/* Overhead Metal Stage Truss */}
          <rect x="540" y="265" width="540" height="18" fill="#334155" />
          {[590, 700, 810, 920, 1020].map((lx, idx) => (
            <g key={idx} transform={`translate(${lx}, 283)`}>
              <rect x="-12" y="0" width="24" height="20" rx="4" fill="#475569" />
              <polygon points="-8,20 8,20 65,160 -65,160" fill="#c084fc" opacity="0.14" />
            </g>
          ))}

          {/* Concert Speaker Stack on Stage Right */}
          <g transform="translate(885, 890)">
            <rect x="0" y="0" width="135" height="255" rx="14" fill="#1e1b4b" stroke="#7e22ce" strokeWidth="4" />
            <circle cx="67" cy="70" r="40" fill="#0f172a" stroke="#a855f7" strokeWidth="3" />
            <circle cx="67" cy="70" r="14" fill="#c084fc" opacity="0.7" />
            <circle cx="67" cy="180" r="46" fill="#0f172a" stroke="#a855f7" strokeWidth="3" />
            <circle cx="67" cy="180" r="18" fill="#c084fc" opacity="0.7" />
          </g>

          {/* Animated Stage Equalizer Bars */}
          {[
            { x: 600, w: 42, h: 145, color: '#581c87' },
            { x: 660, w: 42, h: 215, color: '#6b21a8' },
            { x: 720, w: 42, h: 270, color: '#7e22ce' },
            { x: 780, w: 42, h: 225, color: '#6b21a8' },
          ].map((bar, idx) => {
            const animH = bar.h + Math.sin(frame * 0.16 + idx * 0.9) * 24;
            return (
              <rect
                key={idx}
                x={bar.x}
                y={1145 - animH}
                width={bar.w}
                height={animH}
                rx="10"
                fill={bar.color}
                opacity="0.55"
              />
            );
          })}

          {/* Soft Music Stage Spotlight Rays */}
          <polygon points="850,295 600,1145 1060,1145" fill="url(#musicAuraEp9S1)" opacity="0.35" />
        </g>

        {/* ── GROUNDED CURVED STAGE HORIZON FLOOR (Y=1145) ── */}
        <path
          d="M 0 1145 Q 540 1125, 1080 1145 L 1080 1235 Q 540 1215, 0 1235 Z"
          fill="#091529"
        />
        <path
          d="M 0 1145 Q 540 1125, 1080 1145"
          stroke="url(#floorRimGradS1)"
          strokeWidth="4"
          fill="none"
          opacity="0.85"
        />

        {/* Subtle Center Organic Divider Wave */}
        <path
          d={`M 540 280 Q ${540 + Math.sin(frame * 0.1) * 18} 580, 540 1135`}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="3"
          strokeDasharray="10 14"
          fill="none"
        />

        {/* ── LEFT ZONE: SWIRLING COLD WIND & SNOW CRYSTALS ── */}
        <g transform={`scale(${enterSpring})`} style={{ transformOrigin: '240px 500px' }}>
          {/* Flowing Cold Wind Ribbons */}
          {[370, 480, 600].map((yPos, i) => (
            <path
              key={i}
              d={`M ${-80 + windOffset} ${yPos} Q ${140 + windOffset} ${yPos - 35}, ${360 + windOffset} ${yPos} T 500 ${yPos - 15}`}
              stroke="#38bdf8"
              strokeWidth={4 - i * 0.7}
              strokeLinecap="round"
              fill="none"
              opacity={0.45 - i * 0.08}
              filter="url(#glowCyanS1)"
            />
          ))}

          {/* Floating Geometric Ice Crystal Orb */}
          <g transform={`translate(230, ${450 + Math.sin(frame * 0.12) * 12})`}>
            <circle cx="0" cy="0" r="88" fill="rgba(14, 165, 233, 0.18)" stroke="#38bdf8" strokeWidth="3.5" filter="url(#glowCyanS1)" />
            {/* Vector Snowflake */}
            <g stroke="#bae6fd" strokeWidth="6" strokeLinecap="round" transform={`rotate(${frame * 1.2})`}>
              <line x1="0" y1="-48" x2="0" y2="48" />
              <line x1="-42" y1="-24" x2="42" y2="24" />
              <line x1="-42" y1="24" x2="42" y2="-24" />
              <circle cx="0" cy="0" r="10" fill="#38bdf8" stroke="none" />
            </g>
          </g>

          {/* Minimal Floating Label */}
          <g transform="translate(230, 585)">
            <rect x="-105" y="-22" width="210" height="44" rx="22" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="3" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="24"
              fontWeight="bold"
              fill="#e0f2fe"
              textAnchor="middle"
            >
              DINGIN
            </text>
          </g>
        </g>

        {/* ── RIGHT ZONE: PULSING SOUNDWAVES & MELODY ORB ── */}
        <g transform={`scale(${enterSpring})`} style={{ transformOrigin: '840px 500px' }}>
          {/* Expanding Concentric Sound Rings */}
          {[0, 1, 2].map((ringIdx) => {
            const ringScale = 0.8 + ((frame * 0.03 + ringIdx * 0.33) % 1) * 0.8;
            const ringOpacity = interpolate(ringScale, [0.8, 1.6], [0.65, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <circle
                key={ringIdx}
                cx="850"
                cy="450"
                r={88 * ringScale}
                fill="none"
                stroke="#c084fc"
                strokeWidth="3.5"
                opacity={ringOpacity}
              />
            );
          })}

          {/* Musical Equalizer Arcs */}
          <g transform={`translate(850, ${450 - Math.sin(frame * 0.12) * 12})`}>
            <circle cx="0" cy="0" r="88" fill="rgba(168, 85, 247, 0.22)" stroke="#c084fc" strokeWidth="3.5" filter="url(#glowPurpleS1)" />
            {/* Vector Eighth Note */}
            <g fill="#f5d0fe" transform={`rotate(${Math.sin(frame * 0.18) * 10})`}>
              <circle cx="-18" cy="24" r="14" />
              <circle cx="22" cy="14" r="14" />
              <path d="M -8 24 L -8 -28 L 32 -38 L 32 14 L 22 14 L 22 -24 L 2 -19 L 2 24 Z" />
            </g>
          </g>

          {/* Animated Mini Equalizer Bars Floating Around Right Side */}
          {[-45, -15, 15, 45].map((xOff, idx) => {
            const h = 16 + Math.abs(Math.sin(frame * 0.25 + idx * 1.1)) * 26;
            return (
              <rect
                key={idx}
                x={850 + xOff - 6}
                y={325 - h}
                width="12"
                height={h}
                rx="6"
                fill="#e879f9"
                opacity="0.85"
              />
            );
          })}

          {/* Minimal Floating Label */}
          <g transform="translate(850, 585)">
            <rect x="-105" y="-22" width="210" height="44" rx="22" fill="#581c87" stroke="#c084fc" strokeWidth="3" />
            <text
              x="0"
              y="8"
              fontFamily="'Fredoka', sans-serif"
              fontSize="24"
              fontWeight="bold"
              fill="#fae8ff"
              textAnchor="middle"
            >
              MUSIK
            </text>
          </g>
        </g>

        {/* ── CENTER HERO: MAIN CHARACTER SHIVERING WITH POPPING ARM HAIRS ── */}
        <ellipse cx="540" cy="1150" rx="145" ry="18" fill="rgba(0,0,0,0.55)" filter="blur(7px)" />
        <g
          transform={`translate(${540 + shiverX}, 890) scale(${enterSpring * 1.3})`}
          filter="drop-shadow(0 18px 40px rgba(0,0,0,0.65))"
        >
          <MainCharacter mood="shocked" scale={1.0} />

          {/* Animated Popping Arm Hairs (Goosebumps visual cue!) */}
          {[-72, -78, -68].map((yPos, idx) => (
            <line
              key={`left-${idx}`}
              x1="-68"
              y1={yPos + idx * 18}
              x2={-68 - 18 * hairPop}
              y2={yPos + idx * 18 - 10 * hairPop}
              stroke="#fde047"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          ))}
          {[-72, -78, -68].map((yPos, idx) => (
            <line
              key={`right-${idx}`}
              x1="68"
              y1={yPos + idx * 18}
              x2={68 + 18 * hairPop}
              y2={yPos + idx * 18 - 10 * hairPop}
              stroke="#fde047"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Dynamic Shiver / Vibration Lines beside Character */}
        <path
          d="M 380 760 Q 365 790 380 820"
          stroke="#38bdf8"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          opacity={0.4 + Math.abs(Math.sin(frame * 0.4)) * 0.6}
        />
        <path
          d="M 700 760 Q 715 790 700 820"
          stroke="#c084fc"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          opacity={0.4 + Math.abs(Math.cos(frame * 0.4)) * 0.6}
        />

        {/* Subtle VS Lightning Connector Badge at Center Y=450 */}
        <g transform={`translate(540, 450) scale(${enterSpring})`}>
          <circle cx="0" cy="0" r="36" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
          <text
            x="0"
            y="10"
            fontFamily="'Fredoka', sans-serif"
            fontSize="26"
            fontWeight="bold"
            fill="#facc15"
            textAnchor="middle"
          >
            VS
          </text>
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
