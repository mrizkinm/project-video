import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

interface CameraRigProps {
  children: React.ReactNode;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  startFrame?: number;
  endFrame?: number;
  shakeAtFrame?: number;
  shakeIntensity?: number;
}

/**
 * Virtual Camera Rig for smooth push-ins, panning, and micro-impact shakes.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  children,
  zoomFrom = 1,
  zoomTo = 1,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  startFrame = 0,
  endFrame = 90,
  shakeAtFrame,
  shakeIntensity = 8,
}) => {
  const frame = useCurrentFrame();

  const progress =
    endFrame > startFrame
      ? interpolate(frame, [startFrame, endFrame], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.cubic),
        })
      : 1;

  const zoom = interpolate(progress, [0, 1], [zoomFrom, zoomTo]);
  const panX = interpolate(progress, [0, 1], [panXFrom, panXTo]);
  const panY = interpolate(progress, [0, 1], [panYFrom, panYTo]);

  let shakeX = 0;
  let shakeY = 0;
  if (shakeAtFrame !== undefined && frame >= shakeAtFrame && frame < shakeAtFrame + 8) {
    const t = frame - shakeAtFrame;
    const decay = 1 - t / 8;
    shakeX = Math.sin(t * 2.8) * shakeIntensity * decay;
    shakeY = Math.cos(t * 3.4) * (shakeIntensity * 0.65) * decay;
  }

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${panX + shakeX}px, ${panY + shakeY}px) scale(${zoom})`,
          transformOrigin: '50% 50%',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
