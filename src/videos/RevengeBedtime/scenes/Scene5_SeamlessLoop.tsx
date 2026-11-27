import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CozyBedroomBackground } from '../../../shared/environments/CozyBedroomBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { BedBackdrop, BedForeground } from '../../HypnicJerk/components/CozyBed';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 5: Pixel-Aligned Seamless Loop di Kamar Tidur Ep 3 Style (93 frames)
 * Mengembalikan kamera ke scale 1.0 secara mulus di frame 92 agar transisi loop ke Frame 0 Scene 1 presisi.
 */
export const Scene5_SeamlessLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const breathBobY = interpolate(Math.sin((frame / fps) * Math.PI * 1.6), [-1, 1], [-3, 3]);
  const phoneGlowPulse = interpolate(Math.sin((frame / fps) * Math.PI * 4), [-1, 1], [0.28, 0.48]);
  const feedSlide = Math.sin((frame / fps) * Math.PI * 3) * 5;

  return (
    <CameraRig zoomFrom={1.04} zoomTo={1.0} startFrame={0} endFrame={92}>
      <AbsoluteFill>
      <CozyBedroomBackground hideDesk={true} showNightstand={true} />

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, zIndex: 10 }}
      >
        <defs>
          <radialGradient id="ep11PhoneGlowLoop" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity={phoneGlowPulse + 0.15} />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ep11FaceBeamLoop" x1="100%" y1="70%" x2="0%" y2="20%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>
          <clipPath id="ep11BedClipLoop">
            <rect x="-400" y="-900" width="800" height="940" />
          </clipPath>
          <linearGradient id="ep11ScreenGradLoop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
        </defs>

        {/* === LEFT BEDSIDE TABLE + DIGITAL ALARM CLOCK 01:47 AM (100% Aligned with Scene 1) === */}
        <g transform="translate(20, 1030)">
          <rect x="0" y="0" width="165" height="18" rx="5" fill="#5c3317" stroke="#3e2211" strokeWidth="2" />
          <rect x="10" y="18" width="145" height="95" rx="6" fill="#2c1506" stroke="#1c0f06" strokeWidth="2.5" />
          <line x1="12" y1="62" x2="153" y2="62" stroke="#3e2211" strokeWidth="2" />
          <circle cx="82" cy="40" r="5" fill="#fbbf24" />
          <circle cx="82" cy="84" r="5" fill="#fbbf24" />
          <rect x="18" y="113" width="14" height="37" rx="3" fill="#1a0d04" />
          <rect x="133" y="113" width="14" height="37" rx="3" fill="#1a0d04" />

          <g transform="translate(82, -2)">
            <rect x="-48" y="-4" width="16" height="6" rx="2" fill="#334155" />
            <rect x="32" y="-4" width="16" height="6" rx="2" fill="#334155" />
            <rect x="-26" y="-76" width="52" height="8" rx="4" fill="#ef4444" />
            <rect x="-66" y="-68" width="132" height="66" rx="12" fill="#0f172a" stroke="#475569" strokeWidth="4" />
            <rect x="-56" y="-58" width="112" height="46" rx="7" fill="#020617" />
            <text
              x="-8"
              y="-24"
              textAnchor="middle"
              fill="#f87171"
              fontSize="30"
              fontWeight="900"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="1.5"
            >
              01:47
            </text>
            <text
              x="40"
              y="-27"
              textAnchor="middle"
              fill="#fca5a5"
              fontSize="13"
              fontWeight="800"
              fontFamily="'Plus Jakarta Sans', sans-serif"
            >
              AM
            </text>
          </g>
        </g>

        {/* === COZY BED + CHARACTER (100% Aligned with Scene 1) === */}
        <ellipse cx="540" cy="950" rx="390" ry="220" fill="#38bdf8" opacity="0.08" />

        <g transform="translate(540, 960)">
          <BedBackdrop theme="night" />

          <g clipPath="url(#ep11BedClipLoop)" transform={`translate(0, ${105 + breathBobY})`}>
            <MainCharacter mood="sleepy" scale={1.26} sweatDrop leftArmPose="none" rightArmPose="none" />
          </g>

          <BedForeground variant="waist" theme="night" />
        </g>

        {/* === REALISTIC SMARTPHONE (100% Aligned with Scene 1: Screen Facing Character) === */}
        <polygon
          points="635,805 635,935 465,865 480,715"
          fill="url(#ep11FaceBeamLoop)"
        />
        <ellipse cx="540" cy="795" rx="85" ry="74" fill="#38bdf8" opacity={phoneGlowPulse * 0.78} />
        <circle cx="655" cy="880" r="220" fill="url(#ep11PhoneGlowLoop)" />

        <path
          d="M 468 928 Q 525 935, 602 895"
          fill="none"
          stroke="#0ea5e9"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M 615 928 Q 665 935, 708 885"
          fill="none"
          stroke="#0284c7"
          strokeWidth="26"
          strokeLinecap="round"
        />

        <g transform={`translate(655, ${880 + feedSlide}) rotate(-10)`}>
          <rect x="-54" y="-98" width="108" height="196" rx="22" fill="#0f172a" stroke="#7dd3fc" strokeWidth="4" />
          <rect x="-48" y="-92" width="96" height="184" rx="18" fill="#1e293b" />

          {/* Camera Bump Module */}
          <rect x="-40" y="-84" width="44" height="48" rx="11" fill="#020617" stroke="#334155" strokeWidth="2.5" />
          <circle cx="-26" cy="-70" r="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="-26" cy="-70" r="3" fill="#38bdf8" opacity="0.7" />
          <circle cx="-26" cy="-50" r="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="-26" cy="-50" r="3" fill="#38bdf8" opacity="0.7" />
          <circle cx="-9" cy="-60" r="4" fill="#fef08a" opacity="0.85" />
          <circle cx="0" cy="-6" r="11" fill="#334155" opacity="0.65" />

          <ellipse cx="-52" cy="14" rx="14" ry="20" fill="#fdba74" stroke="#ea580c" strokeWidth="3" />
          <ellipse cx="52" cy="4" rx="14" ry="20" fill="#fdba74" stroke="#ea580c" strokeWidth="3" />
        </g>

        {/* Share Prompt Ribbon in Open Top Zone (Y=275) */}
        <g transform="translate(540, 275)">
          <rect x="-420" y="-42" width="840" height="84" rx="42" fill="#0f172a" stroke="#facc15" strokeWidth="4" />
          <text
            x="0"
            y="10"
            textAnchor="middle"
            fill="#fde047"
            fontSize="26"
            fontWeight="800"
            fontFamily="'Plus Jakarta Sans', sans-serif"
          >
            Kirim ke temanmu yang tiap malam bilang &quot;5 menit lagi&quot;!
          </text>
        </g>
      </svg>
    </AbsoluteFill>
    </CameraRig>
  );
};
