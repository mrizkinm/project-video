import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraRig } from '../../../shared/effects/CameraRig';
import { ParkSidewalkStage } from '../components/ParkSidewalkStage';

/**
 * Scene 1: Hook — Kayak Pernah Terjadi?!
 * 100% latar trotoar & taman sore nyata (tanpa ParticleBackground) + Frame-0 Action.
 */
export const Scene1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headlineSpring = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 200 },
  });
  const scaleX = interpolate(headlineSpring, [0, 0.65, 1], [1.1, 0.97, 1.0]);
  const scaleY = interpolate(headlineSpring, [0, 0.65, 1], [0.9, 1.03, 1.0]);

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={114}>
      <AbsoluteFill style={{ backgroundColor: '#1e3a8a' }}>
        <ParkSidewalkStage />

        {/* Visual Hook Headline (Frame 0, Zona Atas Aman) */}
        <div
          style={{
            position: 'absolute',
            top: 245,
            left: 55,
            right: 55,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            transform: `scale(${scaleX}, ${scaleY})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#7c3aed',
              borderRadius: 999,
              padding: '12px 44px',
              border: '3px solid #ddd6fe',
              boxShadow: '0 10px 28px rgba(124, 58, 237, 0.45)',
            }}
          >
            <span
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 30,
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: 1.5,
              }}
            >
              KOK RASANYA...
            </span>
          </div>
          <div
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: 72,
              fontWeight: 900,
              color: '#facc15',
              textAlign: 'center',
              lineHeight: 1.08,
              textShadow: '0 8px 24px rgba(2, 6, 23, 0.95)',
            }}
          >
            PERNAH TERJADI?!
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
