import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { WarungDiningBackground, WarungTableSurface } from '../../../shared/environments/WarungDiningBackground';
import { MainCharacter } from '../../../shared/characters/MainCharacter';

export const Scene2_ReflexiveGulp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Header stamp animation (Y=195)
  const stampPop = spring({
    frame: frame - 2,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  // 2. Physical Glass Lifting Animation ("saat tangan mengangkat gelas")
  // Both hands lift the glass of ice water from the table (Y=950) to the mouth (Y=661)
  const liftSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 14, stiffness: 90 },
  });
  const lift = Math.min(1, Math.max(0, liftSpring));

  // Gulping animation pulses (throat swell and comic sound pulse)
  const gulpThroat = Math.sin(frame * 0.45) * 8;
  const glekPulse = 1 + Math.sin(frame * 0.35) * 0.06;

  // Character Shoulder Coordinates (Character at 540, 930; scale 1.60):
  // Left shoulder: 540 - 66 * 1.6 = 434.4, Y = 930 - 140 * 1.6 = 706.0
  // Right shoulder: 540 + 66 * 1.6 = 645.6, Y = 930 - 140 * 1.6 = 706.0
  const shoulderLeftX = 434.4;
  const shoulderRightX = 645.6;
  const shoulderY = 706.0;

  // Glass Rim Position in World Coordinates:
  // Starts upright on table centered at (540, 840) -> lifts up to character lips at (540, 661)
  const glassRimX = 540;
  const glassRimY = interpolate(lift, [0, 1], [840, 661]);

  // Glass Tilt Angle:
  // 0 deg (vertical upright on table) -> 66 deg (tilted horizontally into mouth to pour water)
  const glassAngle = interpolate(lift, [0, 1], [0, 66]);
  const rad = (glassAngle * Math.PI) / 180;

  // Glass dimensions:
  const glassW = 86;
  const glassH = 155;
  const halfW = glassW / 2;

  // Kinematics for Left Hand (supporting upper wall of glass body):
  const leftGripLocalX = -halfW;
  const leftGripLocalY = 55;
  const leftWristX = glassRimX + leftGripLocalX * Math.cos(rad) - leftGripLocalY * Math.sin(rad);
  const leftWristY = glassRimY + leftGripLocalX * Math.sin(rad) + leftGripLocalY * Math.cos(rad);

  // Kinematics for Right Hand (supporting lower base of glass body):
  const rightGripLocalX = halfW - 8;
  const rightGripLocalY = 85;
  const rightWristX = glassRimX + rightGripLocalX * Math.cos(rad) - rightGripLocalY * Math.sin(rad);
  const rightWristY = glassRimY + rightGripLocalX * Math.sin(rad) + rightGripLocalY * Math.cos(rad);

  // Elbow Kinematics:
  const leftElbowX = interpolate(lift, [0, 1], [375, 350]);
  const leftElbowY = interpolate(lift, [0, 1], [850, 775]);

  const rightElbowX = interpolate(lift, [0, 1], [700, 645]);
  const rightElbowY = interpolate(lift, [0, 1], [850, 805]);

  return (
    <AbsoluteFill>
      {/* 1. Realistic Warung Dining Environment (Chilled Tone) */}
      <WarungDiningBackground lightingTheme="chilled" />

      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 10,
          fontFamily: "'Fredoka', 'Plus Jakarta Sans', sans-serif",
        }}
      >
        <defs>
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="glassWallGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="25%" stopColor="#bae6fd" stopOpacity="0.2" />
            <stop offset="75%" stopColor="#38bdf8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="sweaterGradEp6" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="45%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
          <linearGradient id="skinGradEp6" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fde3d0" />
            <stop offset="65%" stopColor="#f7c5a4" />
            <stop offset="100%" stopColor="#e09e78" />
          </linearGradient>
          <filter id="iceGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 2. Header Stamp (Safe at Y=195, above lamp) */}
        <g transform={`translate(540, 195) rotate(1) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-290"
            y="-38"
            width="580"
            height="76"
            rx="28"
            fill="#082f49"
            stroke="#38bdf8"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(56, 189, 248, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#e0f2fe"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            REFLEKS PANIK: MINUM AIR ES!
          </text>
        </g>

        {/* 3. Character at Table (translate 540, 930; mouth at Y=661) */}
        <g transform="translate(540, 930)">
          {/* MainCharacter with both arms controlled customly for two-handed drinking */}
          <MainCharacter
            mood="shocked"
            scale={1.60}
            sweatDrop={true}
            leftArmPose="none"
            rightArmPose="none"
          />

          {/* Gulping Neck Swell below chin (active when drinking lift > 0.7) */}
          {lift > 0.7 && (
            <ellipse
              cx="0"
              cy={-130 + gulpThroat}
              rx="24"
              ry="14"
              fill="#0284c7"
              opacity="0.4"
            />
          )}
        </g>

        {/* 4. Character's Articulated Arms (Behind Glass) */}
        {/* Left Arm: Left Shoulder (434.4, 706.0) -> Left Elbow -> Left Wrist */}
        <g>
          {/* Dark Outline Contour */}
          <path
            d={`M ${shoulderLeftX} ${shoulderY} Q ${(shoulderLeftX + leftElbowX) / 2 - 14} ${(shoulderY + leftElbowY) / 2} ${leftElbowX} ${leftElbowY}`}
            stroke="#0369a1"
            strokeWidth="36"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${leftElbowX} ${leftElbowY} Q ${(leftElbowX + leftWristX) / 2 - 10} ${(leftElbowY + leftWristY) / 2} ${leftWristX} ${leftWristY}`}
            stroke="#0369a1"
            strokeWidth="34"
            strokeLinecap="round"
            fill="none"
          />
          {/* Sleeve Core */}
          <path
            d={`M ${shoulderLeftX} ${shoulderY} Q ${(shoulderLeftX + leftElbowX) / 2 - 14} ${(shoulderY + leftElbowY) / 2} ${leftElbowX} ${leftElbowY}`}
            stroke="url(#sweaterGradEp6)"
            strokeWidth="30"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${leftElbowX} ${leftElbowY} Q ${(leftElbowX + leftWristX) / 2 - 10} ${(leftElbowY + leftWristY) / 2} ${leftWristX} ${leftWristY}`}
            stroke="url(#sweaterGradEp6)"
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />
          {/* Left Sweater Cuff */}
          <ellipse
            cx={leftWristX}
            cy={leftWristY}
            rx="15"
            ry="8"
            transform={`rotate(${glassAngle - 15}, ${leftWristX}, ${leftWristY})`}
            fill="#0369a1"
            stroke="#082f49"
            strokeWidth="2.5"
          />
        </g>

        {/* Right Arm: Right Shoulder (645.6, 706.0) -> Right Elbow -> Right Wrist */}
        <g>
          {/* Dark Outline Contour */}
          <path
            d={`M ${shoulderRightX} ${shoulderY} Q ${(shoulderRightX + rightElbowX) / 2 + 14} ${(shoulderY + rightElbowY) / 2} ${rightElbowX} ${rightElbowY}`}
            stroke="#0369a1"
            strokeWidth="36"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${rightElbowX} ${rightElbowY} Q ${(rightElbowX + rightWristX) / 2 + 10} ${(rightElbowY + rightWristY) / 2} ${rightWristX} ${rightWristY}`}
            stroke="#0369a1"
            strokeWidth="34"
            strokeLinecap="round"
            fill="none"
          />
          {/* Sleeve Core */}
          <path
            d={`M ${shoulderRightX} ${shoulderY} Q ${(shoulderRightX + rightElbowX) / 2 + 14} ${(shoulderY + rightElbowY) / 2} ${rightElbowX} ${rightElbowY}`}
            stroke="url(#sweaterGradEp6)"
            strokeWidth="30"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M ${rightElbowX} ${rightElbowY} Q ${(rightElbowX + rightWristX) / 2 + 10} ${(rightElbowY + rightWristY) / 2} ${rightWristX} ${rightWristY}`}
            stroke="url(#sweaterGradEp6)"
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />
          {/* Right Sweater Cuff */}
          <ellipse
            cx={rightWristX}
            cy={rightWristY}
            rx="15"
            ry="8"
            transform={`rotate(${glassAngle + 15}, ${rightWristX}, ${rightWristY})`}
            fill="#0369a1"
            stroke="#082f49"
            strokeWidth="2.5"
          />
        </g>

        {/* 5. Palms / Hand Bases (Behind Glass Body) */}
        {/* Left Palm Base */}
        <ellipse
          cx={leftWristX + 6}
          cy={leftWristY}
          rx="15"
          ry="22"
          transform={`rotate(${glassAngle}, ${leftWristX}, ${leftWristY})`}
          fill="url(#skinGradEp6)"
          stroke="#e09e78"
          strokeWidth="2"
        />
        {/* Right Palm Base */}
        <ellipse
          cx={rightWristX - 6}
          cy={rightWristY}
          rx="15"
          ry="22"
          transform={`rotate(${glassAngle}, ${rightWristX}, ${rightWristY})`}
          fill="url(#skinGradEp6)"
          stroke="#e09e78"
          strokeWidth="2"
        />

        {/* 6. The Glass of Ice Water (Rotated & Positioned synchronously) */}
        <g transform={`translate(${glassRimX}, ${glassRimY}) rotate(${glassAngle})`}>
          {/* Glass Shadow on table (fades out as it lifts) */}
          <ellipse
            cx="0"
            cy={glassH + 5}
            rx={halfW * (1 - lift * 0.8)}
            ry={12 * (1 - lift * 0.8)}
            fill="#082f49"
            opacity={0.3 * (1 - lift)}
          />

          {/* Glass Outer Wall (Tapered Tumbler) */}
          <path
            d={`M -${halfW} 0
                L -${halfW - 8} ${glassH}
                C -${halfW - 8} ${glassH + 14} ${halfW - 8} ${glassH + 14} ${halfW - 8} ${glassH}
                L ${halfW} 0 Z`}
            fill="url(#glassWallGrad)"
            stroke="#bae6fd"
            strokeWidth="3.5"
          />

          {/* Chilled Blue Water inside Glass */}
          <path
            d={`M -${halfW - 4} ${lift > 0.7 ? 10 : 45}
                L -${halfW - 8} ${glassH - 6}
                C -${halfW - 8} ${glassH + 8} ${halfW - 8} ${glassH + 8} ${halfW - 8} ${glassH - 6}
                L ${halfW - 4} ${lift > 0.7 ? 22 : 45} Z`}
            fill="url(#waterGrad)"
          />

          {/* Floating Ice Cubes */}
          <g filter="url(#iceGlow)">
            <rect
              x={-24}
              y={lift > 0.7 ? 22 : 60}
              width="28"
              height="28"
              rx="7"
              fill="#ffffff"
              opacity="0.88"
              stroke="#bae6fd"
              strokeWidth="2"
            />
            <rect
              x={2}
              y={lift > 0.7 ? 38 : 82}
              width="26"
              height="26"
              rx="6"
              fill="#ffffff"
              opacity="0.84"
              stroke="#bae6fd"
              strokeWidth="2"
            />
          </g>

          {/* Glass Base Thick Cap */}
          <path
            d={`M -${halfW - 8} ${glassH - 12}
                C -${halfW - 8} ${glassH + 12} ${halfW - 8} ${glassH + 12} ${halfW - 8} ${glassH - 12}
                L ${halfW - 8} ${glassH}
                C ${halfW - 8} ${glassH + 14} -${halfW - 8} ${glassH + 14} -${halfW - 8} ${glassH} Z`}
            fill="#7dd3fc"
            opacity="0.5"
            stroke="#bae6fd"
            strokeWidth="2"
          />

          {/* Glass Rim Top Opening */}
          <ellipse cx="0" cy="0" rx={halfW} ry="14" fill="none" stroke="#ffffff" strokeWidth="4" />

          {/* Glossy Glass Highlights */}
          <path
            d={`M -${halfW - 12} 8 L -${halfW - 16} ${glassH - 16}`}
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d={`M ${halfW - 14} 12 L ${halfW - 18} ${glassH - 24}`}
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.4"
          />

          {/* 7. Fingers Firmly Grasping Glass in Front (Locked to Glass Body) */}
          {/* Left Hand Fingers (Grasping upper-left of glass) */}
          <g transform={`translate(-${halfW + 4}, 45)`}>
            {/* Index Finger */}
            <path d="M 0 0 C 12 -2 24 0 24 7 C 24 14 12 14 0 12 Z" fill="url(#skinGradEp6)" stroke="#e09e78" strokeWidth="2" />
            {/* Middle Finger */}
            <path d="M 0 15 C 14 13 26 15 26 22 C 26 29 14 29 0 27 Z" fill="url(#skinGradEp6)" stroke="#e09e78" strokeWidth="2" />
            {/* Ring Finger */}
            <path d="M 0 30 C 13 28 24 30 24 37 C 24 44 13 44 0 42 Z" fill="url(#skinGradEp6)" stroke="#e09e78" strokeWidth="2" />
            {/* Pinky Finger */}
            <path d="M 0 45 C 11 43 21 45 21 52 C 21 58 11 58 0 56 Z" fill="url(#skinGradEp6)" stroke="#e09e78" strokeWidth="2" />
          </g>

          {/* Right Hand Fingers (Grasping lower-right of glass) */}
          <g transform={`translate(${halfW + 4}, 75) scale(-1, 1)`}>
            {/* Index Finger */}
            <path d="M 0 0 C 12 -2 24 0 24 7 C 24 14 12 14 0 12 Z" fill="url(#skinGradEp6)" stroke="#e09e78" strokeWidth="2" />
            {/* Middle Finger */}
            <path d="M 0 15 C 14 13 26 15 26 22 C 26 29 14 29 0 27 Z" fill="url(#skinGradEp6)" stroke="#e09e78" strokeWidth="2" />
            {/* Ring Finger */}
            <path d="M 0 30 C 13 28 24 30 24 37 C 24 44 13 44 0 42 Z" fill="url(#skinGradEp6)" stroke="#e09e78" strokeWidth="2" />
            {/* Pinky Finger */}
            <path d="M 0 45 C 11 43 21 45 21 52 C 21 58 11 58 0 56 Z" fill="url(#skinGradEp6)" stroke="#e09e78" strokeWidth="2" />
          </g>
        </g>

        {/* 8. Water Flow & Splash Entering Mouth (Active when lift > 0.8) */}
        {lift > 0.8 && (
          <g>
            {/* Water Flow arc over rim into open mouth */}
            <path
              d="M 524 661 Q 540 648 556 661 Q 540 672 524 661 Z"
              fill="#38bdf8"
              opacity="0.95"
            />

            {/* Cold Droplets & Splash Sparks */}
            {[
              { dx: -18, dy: -8, r: 4.5 },
              { dx: 18, dy: -6, r: 4 },
              { dx: -10, dy: 14, r: 3.5 },
              { dx: 12, dy: 16, r: 3.5 },
              { dx: 0, dy: -12, r: 4 },
            ].map((drop, di) => (
              <circle
                key={di}
                cx={540 + drop.dx + Math.sin(frame * 0.45 + di) * 3}
                cy={661 + drop.dy + Math.cos(frame * 0.45 + di) * 3}
                r={drop.r}
                fill="#e0f2fe"
              />
            ))}
          </g>
        )}

        {/* 9. Comic Action Sound Effect: GLEK! GLEK! on Right Side (Y=630) */}
        {lift > 0.5 && (
          <g transform={`translate(740, 630) rotate(8) scale(${glekPulse})`}>
            <rect
              x="-85"
              y="-26"
              width="170"
              height="52"
              rx="22"
              fill="#0369a1"
              stroke="#38bdf8"
              strokeWidth="3"
              filter="drop-shadow(0px 6px 16px rgba(56, 189, 248, 0.45))"
            />
            <text
              x="0"
              y="9"
              fill="#ffffff"
              fontSize="26"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
            >
              GLEK! GLEK!
            </text>
          </g>
        )}

        {/* 10. Foreground Dining Table with Warung Props & Ice Water Pitcher */}
        <WarungTableSurface>
          {/* Transparent Chilled Water Pitcher (Teko Air Es) resting on Table at center-right */}
          <g transform="translate(180, -42)">
            {/* Pitcher Shadow */}
            <ellipse cx="0" cy="8" rx="65" ry="14" fill="#082f49" opacity="0.5" />

            {/* Pitcher Glass Body */}
            <path
              d="M -40 -100
                 L -50 0
                 C -45 15 45 15 50 0
                 L 40 -100 Z"
              fill="url(#glassWallGrad)"
              stroke="#7dd3fc"
              strokeWidth="3.5"
            />
            {/* Chilled Water inside Pitcher */}
            <path
              d="M -36 -40
                 L -46 0
                 C -40 12 40 12 46 0
                 L 36 -40 Z"
              fill="url(#waterGrad)"
              opacity="0.75"
            />
            {/* Ice Cubes inside Pitcher */}
            <rect x="-18" y="-30" width="22" height="22" rx="5" fill="#ffffff" opacity="0.85" stroke="#bae6fd" strokeWidth="1.5" />
            <rect x="5" y="-20" width="20" height="20" rx="5" fill="#ffffff" opacity="0.8" stroke="#bae6fd" strokeWidth="1.5" />

            {/* Pitcher Handle */}
            <path
              d="M 40 -85 C 70 -85 70 -20 45 -15"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Pitcher Spout */}
            <polygon points="-40,-100 -52,-95 -42,-85" fill="#7dd3fc" />
          </g>
        </WarungTableSurface>
      </svg>
    </AbsoluteFill>
  );
};
