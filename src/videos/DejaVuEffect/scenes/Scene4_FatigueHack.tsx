import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 4: Pemicu & Solusi — Otak Lelah & Kurang Fokus -> Cukupi Tidur
 * Metafora ruang istirahat moody dark dengan indikator baterai otak naik dari merah ke hijau.
 */
export const Scene4_FatigueHack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const charge = interpolate(frame, [40, 185], [0.22, 0.96], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isCharged = frame > 140;
  const card1 = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 12, stiffness: 170 } });
  const card2 = spring({ frame: Math.max(0, frame - 104), fps, config: { damping: 12, stiffness: 170 } });

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={276}>
      <AbsoluteFill style={{ backgroundColor: '#0b1817' }}>
        <ParticleBackground theme="emerald" />

        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
          <rect x="0" y="1140" width="1080" height="780" fill="#0f2321" />
          <line x1="0" y1="1140" x2="1080" y2="1140" stroke="#10b981" strokeWidth="3" opacity="0.45" />

          {/* MainCharacter Kiri (Tired -> Happy saat baterai penuh) */}
          <g transform="translate(270, 950)">
            <ellipse cx="0" cy="218" rx="110" ry="16" fill="#020617" opacity="0.55" />
            <MainCharacter mood={isCharged ? 'happy' : 'sleepy'} scale={1.22} />
          </g>

          {/* Indikator Baterai Otak di Kanan Atas */}
          <g transform="translate(530, 520)">
            <rect x="0" y="0" width="430" height="230" rx="28" fill="#0f172a" stroke={isCharged ? '#10b981' : '#f59e0b'} strokeWidth="4" />
            <text x="215" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              ENERGI OTAK
            </text>
            {/* Battery Body */}
            <rect x="45" y="88" width="320" height="86" rx="16" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
            <rect x="368" y="112" width="18" height="38" rx="5" fill="#64748b" />
            <rect
              x="57"
              y="100"
              width={296 * charge}
              height="62"
              rx="10"
              fill={isCharged ? '#10b981' : '#ef4444'}
            />
          </g>

          {/* 2 Kartu Solusi Staggered */}
          {[
            { label: 'TIDUR CUKUP', springVal: card1, y: 805 },
            { label: 'KURANGI DISTRAKSI', springVal: card2, y: 940 },
          ].map((item) => (
            <g
              key={item.label}
              transform={`translate(${530 + interpolate(item.springVal, [0, 1], [100, 0])}, ${item.y})`}
              opacity={item.springVal}
            >
              <rect x="0" y="0" width="430" height="104" rx="26" fill="#0f172a" stroke="#10b981" strokeWidth="4" />
              <circle cx="54" cy="52" r="22" fill="#10b981" />
              <path d="M 43 52 L 51 60 L 66 43" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="96" y="61" fill="#ecfdf5" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
                {item.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Header Atas */}
        <div style={{ position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <div style={{ backgroundColor: '#059669', borderRadius: 999, padding: '14px 54px', border: '3px solid #6ee7b7' }}>
            <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 40, fontWeight: 900, color: '#ffffff' }}>
              CUKUPI TIDURMU
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
