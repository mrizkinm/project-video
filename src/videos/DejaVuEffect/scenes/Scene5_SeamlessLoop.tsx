import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CameraRig } from '../../../shared/effects/CameraRig';
import { ParkSidewalkStage } from '../components/ParkSidewalkStage';

/**
 * Scene 5: Seamless Loop 1:1 (Kembali ke Trotoar Sore)
 * Koordinat identik 100% dengan Scene 1 agar transisi loop kembali ke Frame 0 mulus.
 */
export const Scene5_SeamlessLoop: React.FC<{ durationInFrames?: number }> = ({
  durationInFrames = 90,
}) => {
  return (
    <CameraRig zoomFrom={1.04} zoomTo={1.0} startFrame={0} endFrame={durationInFrames}>
      <AbsoluteFill style={{ backgroundColor: '#1e3a8a' }}>
        <ParkSidewalkStage />

        {/* Ajakan Share Singkat di Zona Kosong Atas */}
        <div
          style={{
            position: 'absolute',
            top: 255,
            left: 80,
            right: 80,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.92)',
              borderRadius: 28,
              padding: '18px 46px',
              border: '3px solid #facc15',
              boxShadow: '0 10px 28px rgba(2, 6, 23, 0.55)',
            }}
          >
            <span
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 32,
                fontWeight: 800,
                color: '#fef08a',
                textAlign: 'center',
                display: 'block',
                lineHeight: 1.25,
              }}
            >
              Kirim ke temanmu yang sering kena Deja Vu!
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
