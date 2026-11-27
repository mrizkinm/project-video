import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 5: Seamless Loop di Pinggir Kolam (148 frames)
 * Upgrade Motion Polish: CameraRig kembali mulus ke scale 1.0 di frame 147 untuk seamless loop 1:1.
 */
export const Scene5_SeamlessLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const waveShift = Math.sin((frame / fps) * Math.PI * 2) * 16;
  const floatRingY = Math.sin((frame / fps) * Math.PI * 2.5) * 7;
  const rippleScale = interpolate((frame % 45) / 45, [0, 1], [0.85, 1.35]);
  const rippleOpacity = interpolate((frame % 45) / 45, [0, 1], [0.55, 0]);

  return (
    <CameraRig zoomFrom={1.04} zoomTo={1.0} startFrame={0} endFrame={147}>
      <AbsoluteFill style={{ backgroundColor: '#0c4a6e' }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <linearGradient id="ep10-day-sky-s5" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
          <radialGradient id="ep10-sun-glow-s5" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#fde047" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="loopAquaGlow" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="poolWaterLoopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="skinToneLoop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="100%" stopColor="#fdba74" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="820" fill="url(#ep10-day-sky-s5)" />
        <circle cx="170" cy="210" r="145" fill="url(#ep10-sun-glow-s5)" />
        <circle cx="170" cy="210" r="52" fill="#fef08a" />
        <g fill="#ffffff" opacity="0.85">
          <path d="M 140 480 C 110 480 100 440 135 430 C 145 395 195 390 220 415 C 250 398 295 420 285 450 C 310 460 300 480 275 480 Z" />
          <path d="M 730 390 C 700 390 692 355 725 346 C 735 315 785 310 808 334 C 835 318 875 338 866 364 C 890 374 880 390 858 390 Z" />
        </g>
        <g transform="translate(115, 785)" opacity="0.75">
          <path d="M 0 0 Q -10 -100 -32 -185" fill="none" stroke="#1e293b" strokeWidth="14" strokeLinecap="round" />
          <path d="M -32 -185 Q -95 -205 -125 -165 Q -75 -170 -32 -185 Z" fill="#15803d" />
          <path d="M -32 -185 Q -65 -245 -10 -260 Q -25 -220 -32 -185 Z" fill="#16a34a" />
          <path d="M -32 -185 Q 35 -230 65 -185 Q 15 -190 -32 -185 Z" fill="#15803d" />
        </g>
        <rect x="0" y="1185" width="1080" height="735" fill="#0f172a" />

        <circle cx="540" cy="840" r="540" fill="url(#loopAquaGlow)" />

        {/* === 1. BACK POOL TERRACE (100% Aligned with Scene 1: Y=785-857) === */}
        <rect x="0" y="785" width="1080" height="72" fill="#1e293b" opacity="0.85" />
        <rect x="0" y="845" width="1080" height="14" fill="#38bdf8" opacity="0.45" />

        {/* Beach Umbrella Planted on Back Terrace (100% Aligned: 915, 535) */}
        <g transform="translate(915, 535)">
          <ellipse cx="0" cy="285" rx="34" ry="8" fill="#020617" opacity="0.45" />
          <rect x="-7" y="45" width="14" height="240" rx="5" fill="#cbd5e1" />
          <path d="M -145 55 Q 0 -60, 145 55 Z" fill="#f59e0b" />
          <path d="M -72 55 Q 0 -60, 72 55 Z" fill="#fef3c7" opacity="0.9" />
          <path d="M -145 55 Q -72 72, 0 55 Q 72 72, 145 55" fill="none" stroke="#d97706" strokeWidth="6" />
        </g>

        {/* === 2. SWIMMING POOL WATER BASIN (100% Aligned: Y=855-1185) === */}
        <rect x="340" y="855" width="740" height="330" fill="url(#poolWaterLoopGrad)" />
        <path
          d={`M 390 915 Q 500 ${904 + waveShift * 0.3}, 610 915 T 830 915 T 1040 915`}
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d={`M 450 990 Q 565 ${980 - waveShift * 0.3}, 680 990 T 910 990 T 1060 990`}
          fill="none"
          stroke="#bae6fd"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d={`M 480 1085 Q 600 ${1076 + waveShift * 0.25}, 720 1085 T 960 1085`}
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.3"
        />

        {/* Floating Lifebuoy Ring (100% Aligned: 935, 975) */}
        <g transform={`translate(935, ${975 + floatRingY}) rotate(12)`}>
          <ellipse cx="0" cy="18" rx="64" ry="18" fill="#082f49" opacity="0.45" />
          <ellipse cx="0" cy="0" rx="64" ry="28" fill="#f97316" stroke="#ffffff" strokeWidth="6" />
          <ellipse cx="0" cy="0" rx="28" ry="12" fill="#0284c7" />
          <path d="M -48 -14 L -23 -6 M 48 -14 L 23 -6 M -42 16 L -20 7 M 42 16 L 20 7" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" />
        </g>

        {/* === 3. FOREGROUND POOLSIDE DECK (100% Aligned: Y=1090-1245) === */}
        <polygon points="465,1090 505,1120 480,1245 445,1245" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
        <polygon points="0,1090 465,1090 445,1245 0,1245" fill="#1e293b" stroke="#38bdf8" strokeWidth="4" />
        <rect x="0" y="1090" width="465" height="20" rx="4" fill="#334155" />
        <line x1="115" y1="1110" x2="100" y2="1245" stroke="#475569" strokeWidth="3" />
        <line x1="235" y1="1110" x2="220" y2="1245" stroke="#475569" strokeWidth="3" />
        <line x1="355" y1="1110" x2="340" y2="1245" stroke="#475569" strokeWidth="3" />

        {/* === 4. POOL LADDER AT DECK EDGE (100% Aligned: 420, 955) === */}
        <g transform="translate(420, 955)">
          <path d="M 35 160 L 35 35 C 35 -5, 95 -5, 95 35 L 95 210" fill="none" stroke="#94a3b8" strokeWidth="11" strokeLinecap="round" />
          <path d="M 0 165 L 0 40 C 0 0, 62 0, 62 40 L 62 215" fill="none" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round" />
          <rect x="52" y="115" width="48" height="10" rx="5" fill="#cbd5e1" />
          <rect x="54" y="155" width="48" height="10" rx="5" fill="#94a3b8" />
          <rect x="56" y="195" width="48" height="10" rx="5" fill="#7dd3fc" opacity="0.7" />
        </g>

        {/* Water Ripples Behind Loupe (100% Aligned: 730, 735) */}
        <circle
          cx="730"
          cy="735"
          r={185 * rippleScale}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="4"
          opacity={rippleOpacity}
        />

        {/* Floor Shadow & MainCharacter (100% Aligned: 255, 915) */}
        <ellipse cx="255" cy="1185" rx="145" ry="22" fill="#020617" opacity="0.6" />
        <g transform="translate(255, 915)">
          <MainCharacter mood="happy" scale={1.18} outfit="shorts" />
        </g>

        {/* Zoom Callout Cone Pointing Directly From Character's Right Hand to Magnifying Loupe */}
        <g opacity="0.85">
          <polygon points="338,915 670,555 670,915" fill="#bae6fd" opacity="0.16" />
          <line x1="338" y1="915" x2="670" y2="555" stroke="#ffffff" strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" />
          <line x1="338" y1="915" x2="670" y2="915" stroke="#ffffff" strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" />
          <circle cx="338" cy="915" r="16" fill="none" stroke="#facc15" strokeWidth="4" />
        </g>

        {/* Magnifying Loupe with Pruney Finger (100% Aligned: 730, 735) */}
        <g transform="translate(730, 735)">
          <circle cx="0" cy="0" r="192" fill="#082f49" stroke="#38bdf8" strokeWidth="14" />
          <circle cx="0" cy="0" r="173" fill="#0c4a6e" />
          <rect
            x="118"
            y="142"
            width="38"
            height="155"
            rx="19"
            transform="rotate(-35 118 142)"
            fill="#0284c7"
            stroke="#bae6fd"
            strokeWidth="4"
          />
          <path d="M -75 138 L -75 -30 C -75 -115, 75 -115, 75 -30 L 75 138 Z" fill="url(#skinToneLoop)" stroke="#ea580c" strokeWidth="5" />
          <path d="M -38 -78 C -38 -100, 38 -100, 38 -78 L 34 -48 C 12 -42, -12 -42, -34 -48 Z" fill="#fff7ed" opacity="0.7" />
          <path d="M -52 -10 Q -20 18, -48 48 Q -22 76, -48 110" fill="none" stroke="#c2410c" strokeWidth="7" strokeLinecap="round" />
          <path d="M -16 -22 Q 10 15, -14 55 Q 12 88, -12 120" fill="none" stroke="#c2410c" strokeWidth="7" strokeLinecap="round" />
          <path d="M 22 -18 Q 48 18, 22 52 Q 48 86, 24 118" fill="none" stroke="#c2410c" strokeWidth="7" strokeLinecap="round" />
          <path d="M 52 -5 Q 32 25, 52 60 Q 32 90, 50 116" fill="none" stroke="#c2410c" strokeWidth="6" strokeLinecap="round" />
          <path d="M -125 -95 A 150 150 0 0 1 -20 -150" fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" opacity="0.35" />
        </g>

        {/* Bottom Tag Pill (100% Aligned: 730, 1055) */}
        <g transform="translate(730, 1055)">
          <rect x="-175" y="-32" width="350" height="64" rx="32" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text
            x="0"
            y="9"
            textAnchor="middle"
            fill="#bae6fd"
            fontSize="26"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            JARI KERIPUT DI AIR
          </text>
        </g>

        {/* Subtle Share Prompt Ribbon in Open Top Zone (Y=275, zero overlap with pool/character) */}
        <g transform="translate(540, 275)">
          <rect x="-390" y="-42" width="780" height="84" rx="42" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
          <text
            x="0"
            y="10"
            textAnchor="middle"
            fill="#fde047"
            fontSize="28"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            Kirim ke temanmu yang masih salah paham!
          </text>
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
