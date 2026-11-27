import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CozyBedroomBackground } from '../../../shared/environments/CozyBedroomBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { BedBackdrop, BedForeground } from '../../HypnicJerk/components/CozyBed';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 1: Hook Kontradiktif di Kamar Tidur Ep 3 Style (0.0s - 6.20s | 186 frames)
 * Dilengkapi CameraRig smooth push-in, squash & stretch headline, dan denyut cahaya layar HP.
 */
export const Scene1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headlineSpring = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 210 },
  });
  const headlineScaleX = interpolate(headlineSpring, [0, 0.6, 1], [1.14, 0.96, 1.02]);
  const headlineScaleY = interpolate(headlineSpring, [0, 0.6, 1], [0.86, 1.05, 1.02]);

  const breathBobY = interpolate(Math.sin((frame / fps) * Math.PI * 1.6), [-1, 1], [-3, 3]);
  // Dynamic flicker when video feed switches around frame 60 and 120
  const feedFlash =
    (frame >= 58 && frame <= 66) || (frame >= 118 && frame <= 126) ? 0.18 : 0;
  const phoneGlowPulse =
    interpolate(Math.sin((frame / fps) * Math.PI * 4), [-1, 1], [0.28, 0.48]) + feedFlash;
  const feedSlide = Math.sin((frame / fps) * Math.PI * 3) * 5;

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.07} panYFrom={0} panYTo={-12} startFrame={0} endFrame={186}>
      <AbsoluteFill>
      {/* Latar Kamar Tidur Ep 3 (Moonlight window, bookshelf, plants, warm night lamp) */}
      <CozyBedroomBackground hideDesk={true} showNightstand={true} />

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, zIndex: 10 }}
      >
        <defs>
          <radialGradient id="ep11PhoneGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity={phoneGlowPulse + 0.15} />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ep11FaceBeam" x1="100%" y1="70%" x2="0%" y2="20%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>
          <clipPath id="ep11BedClip">
            <rect x="-400" y="-900" width="800" height="940" />
          </clipPath>
          <linearGradient id="ep11ScreenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
        </defs>

        {/* === LEFT BEDSIDE TABLE + DIGITAL ALARM CLOCK 01:47 AM (Grounded at floor Y=1180) === */}
        <g transform="translate(20, 1030)">
          {/* Tabletop */}
          <rect x="0" y="0" width="165" height="18" rx="5" fill="#5c3317" stroke="#3e2211" strokeWidth="2" />
          {/* Drawer Body */}
          <rect x="10" y="18" width="145" height="95" rx="6" fill="#2c1506" stroke="#1c0f06" strokeWidth="2.5" />
          <line x1="12" y1="62" x2="153" y2="62" stroke="#3e2211" strokeWidth="2" />
          <circle cx="82" cy="40" r="5" fill="#fbbf24" />
          <circle cx="82" cy="84" r="5" fill="#fbbf24" />
          {/* Legs */}
          <rect x="18" y="113" width="14" height="37" rx="3" fill="#1a0d04" />
          <rect x="133" y="113" width="14" height="37" rx="3" fill="#1a0d04" />

          {/* Realistic Digital Alarm Clock Resting on Tabletop */}
          <g transform="translate(82, -2)">
            {/* Clock Stand Feet */}
            <rect x="-48" y="-4" width="16" height="6" rx="2" fill="#334155" />
            <rect x="32" y="-4" width="16" height="6" rx="2" fill="#334155" />
            {/* Snooze Button on Top */}
            <rect x="-26" y="-76" width="52" height="8" rx="4" fill="#ef4444" />
            {/* Clock Body */}
            <rect x="-66" y="-68" width="132" height="66" rx="12" fill="#0f172a" stroke="#475569" strokeWidth="4" />
            {/* LED Display */}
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

        {/* === COZY BED + CHARACTER (Exact Ep 3 Style at Y=960) === */}
        <ellipse cx="540" cy="950" rx="390" ry="220" fill="#38bdf8" opacity="0.08" />

        <g transform="translate(540, 960)">
          <BedBackdrop theme="night" />

          <g clipPath="url(#ep11BedClip)" transform={`translate(0, ${105 + breathBobY})`}>
            <MainCharacter mood="sleepy" scale={1.26} sweatDrop leftArmPose="none" rightArmPose="none" />
          </g>

          <BedForeground variant="waist" theme="night" />
        </g>

        {/* === REALISTIC SMARTPHONE (SCREEN FACING CHARACTER, BACK CAMERA FACING VIEWER) === */}
        {/* Bright Blue Screen Light Beam Projecting Onto Character's Face */}
        <polygon
          points="635,805 635,935 465,865 480,715"
          fill="url(#ep11FaceBeam)"
        />
        <ellipse cx="540" cy="795" rx="85" ry="74" fill="#38bdf8" opacity={phoneGlowPulse * 0.78} />
        <circle cx="655" cy="880" r="220" fill="url(#ep11PhoneGlow)" />

        {/* Left & Right Arms in Matching Hoodie Sleeves Reaching Up from Shoulders */}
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
          {/* Back of Phone Chassis Facing Viewer */}
          <rect x="-54" y="-98" width="108" height="196" rx="22" fill="#0f172a" stroke="#7dd3fc" strokeWidth="4" />
          <rect x="-48" y="-92" width="96" height="184" rx="18" fill="#1e293b" />

          {/* Top-Left Camera Bump Module */}
          <rect x="-40" y="-84" width="44" height="48" rx="11" fill="#020617" stroke="#334155" strokeWidth="2.5" />
          <circle cx="-26" cy="-70" r="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="-26" cy="-70" r="3" fill="#38bdf8" opacity="0.7" />
          <circle cx="-26" cy="-50" r="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="-26" cy="-50" r="3" fill="#38bdf8" opacity="0.7" />
          <circle cx="-9" cy="-60" r="4" fill="#fef08a" opacity="0.85" />

          {/* Subtle Center Emblem */}
          <circle cx="0" cy="-6" r="11" fill="#334155" opacity="0.65" />

          {/* Hands Gripping Left & Right Edges of Phone */}
          <ellipse cx="-52" cy="14" rx="14" ry="20" fill="#fdba74" stroke="#ea580c" strokeWidth="3" />
          <ellipse cx="52" cy="4" rx="14" ry="20" fill="#fdba74" stroke="#ea580c" strokeWidth="3" />
        </g>
      </svg>

      {/* Visual Hook Headline */}
      <div
        style={{
          position: 'absolute',
          top: 215,
          left: 48,
          right: 48,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          transform: `scale(${headlineScaleX}, ${headlineScaleY})`,
          zIndex: 20,
        }}
      >
        <div
          style={{
            backgroundColor: '#ef4444',
            color: '#ffffff',
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 800,
            fontSize: 30,
            padding: '12px 44px',
            borderRadius: 50,
            letterSpacing: 1.5,
            marginBottom: 16,
            boxShadow: '0 10px 28px rgba(239, 68, 68, 0.45)',
          }}
        >
          JEBAKAN OTAK MALAM
        </div>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontWeight: 900,
            fontSize: 76,
            lineHeight: 1.05,
            color: '#facc15',
            textShadow: '0 8px 0 #0f172a, 0 14px 30px rgba(0,0,0,0.65)',
          }}
        >
          NGANTUK TAPI SCROLL?!
        </div>
      </div>
    </AbsoluteFill>
    </CameraRig>
  );
};
