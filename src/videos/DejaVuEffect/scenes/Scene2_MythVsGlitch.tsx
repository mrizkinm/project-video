import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CameraRig } from '../../../shared/effects/CameraRig';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 2: Mitos vs Fakta — Bukan Alam Paralel, Tapi Glitch Memori
 * Metafora ruang cermin moody dark dengan dua portal cermin di kiri-kanan.
 */
export const Scene2_MythVsGlitch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 12, stiffness: 170 } });
  const rightSpring = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 12, stiffness: 170 } });
  const crossProgress = interpolate(frame, [38, 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const crossOffset = interpolate(crossProgress, [0, 1], [240, 0]);

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={180}>
      <AbsoluteFill style={{ backgroundColor: '#0b0f1d' }}>
        <ParticleBackground theme="purple" />

        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
          {/* Lantai Ruang Cermin */}
          <rect x="0" y="1160" width="1080" height="760" fill="#0f172a" />
          <line x1="0" y1="1160" x2="1080" y2="1160" stroke="#7c3aed" strokeWidth="3" opacity="0.45" />

          {/* Cermin Kiri: MITOS ALAM PARALEL (Dicoret Merah) */}
          <g transform={`translate(115, ${530 + interpolate(leftSpring, [0, 1], [60, 0])})`} opacity={leftSpring}>
            <rect x="0" y="0" width="380" height="540" rx="190" fill="#17152b" stroke="#64748b" strokeWidth="6" />
            <circle cx="190" cy="210" r="95" fill="none" stroke="#8b5cf6" strokeWidth="6" strokeDasharray="16 12" opacity="0.65" />
            <circle cx="190" cy="210" r="55" fill="#4c1d95" opacity="0.55" />
            <text x="190" y="385" textAnchor="middle" fill="#cbd5e1" fontSize="28" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              ALAM PARALEL
            </text>
            <text x="190" y="426" textAnchor="middle" fill="#94a3b8" fontSize="24" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
              (MITOS)
            </text>

            {/* Garis Silang Merah Menggambar Otomatis */}
            <line
              x1="90" y1="110" x2="290" y2="310"
              stroke="#ef4444" strokeWidth="14" strokeLinecap="round"
              strokeDasharray="240" strokeDashoffset={crossOffset}
            />
            <line
              x1="290" y1="110" x2="90" y2="310"
              stroke="#ef4444" strokeWidth="14" strokeLinecap="round"
              strokeDasharray="240" strokeDashoffset={crossOffset}
            />
          </g>

          {/* Cermin Kanan: GLITCH MEMORI (Fakta Sains) */}
          <g transform={`translate(585, ${530 + interpolate(rightSpring, [0, 1], [60, 0])})`} opacity={rightSpring}>
            <rect x="0" y="0" width="380" height="540" rx="190" fill="#0c1c2e" stroke="#38bdf8" strokeWidth="6" />
            <circle cx="190" cy="210" r="95" fill="#0284c7" opacity="0.25" />
            {/* Ikon Sinyal Glitch / Gelombang Otak */}
            <path
              d="M 105 210 L 145 210 L 165 155 L 195 265 L 220 185 L 240 210 L 275 210"
              fill="none" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"
            />
            <text x="190" y="385" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              GLITCH MEMORI
            </text>
            <text x="190" y="426" textAnchor="middle" fill="#7dd3fc" fontSize="24" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              FAKTA SAINS
            </text>
          </g>
        </svg>

        {/* Header Atas */}
        <div style={{ position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <div style={{ backgroundColor: '#1e1b4b', borderRadius: 999, padding: '14px 54px', border: '3px solid #a78bfa' }}>
            <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 40, fontWeight: 900, color: '#f8fafc' }}>
              MITOS VS FAKTA
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
