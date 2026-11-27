import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 2: Realita vs Pikiranmu — Negativity Bias (3.5s - 9.0s | 165 frames)
 * Minim teks, mengandalkan komponen ilustrasi nyata:
 * Kiri: Meja kerja + laptop + jam sibuk (Realita: Sibuk)
 * Kanan: Awan badai petir merah + siluet kepala cemas (Pikiranmu: Marah?!)
 */
export const Scene2_NegativityBias: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSpring = spring({ frame: frame - 8, fps, config: { damping: 12, stiffness: 160 } });
  const rightSpring = spring({ frame: frame - 24, fps, config: { damping: 12, stiffness: 160 } });
  const tokenDrop = spring({ frame: frame - 52, fps, config: { damping: 9, stiffness: 180 } });
  const bannerSpring = spring({ frame: frame - 68, fps, config: { damping: 13, stiffness: 150 } });

  const tokenY = interpolate(tokenDrop, [0, 1], [-120, 0]);
  const pulse = interpolate(Math.sin((frame / fps) * Math.PI * 3), [-1, 1], [0.95, 1.05]);

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={180}>
      <AbsoluteFill>
        <ParticleBackground theme="purple" />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <radialGradient id="ep12-teal-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ep12-red-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          <line x1="540" y1="360" x2="540" y2="850" stroke="#475569" strokeWidth="2.5" strokeDasharray="10 10" opacity="0.55" />

          {/* ZONA KIRI: REALITA (Laptop Kerja + Tumpukan Berkas + Jam Sibuk) */}
          <g transform={`translate(285, 590) scale(${leftSpring})`} opacity={leftSpring}>
            <circle cx="0" cy="-20" r="220" fill="url(#ep12-teal-aura)" />
            {/* Laptop terbuka */}
            <rect x="-105" y="-120" width="180" height="115" rx="12" fill="#0f172a" stroke="#2dd4bf" strokeWidth="4" />
            <rect x="-90" y="-105" width="150" height="82" rx="6" fill="#134e4a" />
            <line x1="-70" y1="-82" x2="25" y2="-82" stroke="#5eead4" strokeWidth="5" strokeLinecap="round" />
            <line x1="-70" y1="-62" x2="40" y2="-62" stroke="#2dd4bf" strokeWidth="5" strokeLinecap="round" />
            <line x1="-70" y1="-42" x2="-5" y2="-42" stroke="#2dd4bf" strokeWidth="5" strokeLinecap="round" />
            <polygon points="-120,-5 90,-5 110,16 -140,16" fill="#334155" stroke="#2dd4bf" strokeWidth="3" />
            {/* Tumpukan dokumen di samping */}
            <rect x="75" y="-65" width="58" height="16" rx="4" fill="#99f6e4" />
            <rect x="75" y="-45" width="58" height="16" rx="4" fill="#5eead4" />
            <rect x="75" y="-25" width="58" height="16" rx="4" fill="#2dd4bf" />
            {/* Jam kecil berputar */}
            <circle cx="-85" cy="-120" r="34" fill="#0f172a" stroke="#2dd4bf" strokeWidth="3.5" />
            <line x1="-85" y1="-120" x2="-85" y2="-138" stroke="#99f6e4" strokeWidth="4" strokeLinecap="round" />
            <line x1="-85" y1="-120" x2="-70" y2="-112" stroke="#99f6e4" strokeWidth="4" strokeLinecap="round" />

            <text x="0" y="95" textAnchor="middle" fill="#5eead4" fontSize="34" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              REALITA: SIBUK
            </text>
          </g>

          {/* ZONA KANAN: PIKIRANMU (Siluet Kepala + Awan Badai & Petir) */}
          <g transform={`translate(795, 590) scale(${rightSpring})`} opacity={rightSpring}>
            <circle cx="0" cy="-20" r="220" fill="url(#ep12-red-aura)" />
            {/* Awan Badai */}
            <path
              d="M -90 -55 C -120 -55 -130 -100 -90 -114 C -80 -154 -18 -164 10 -134 C 46 -158 105 -128 95 -90 C 125 -76 115 -36 82 -36 L -82 -36 Z"
              fill="#7f1d1d"
              stroke="#f87171"
              strokeWidth="4"
            />
            {/* Petir */}
            <polygon points="8,-82 -14,-30 6,-30 -10,12 30,-42 6,-42" fill="#facc15" />

            <text x="0" y="95" textAnchor="middle" fill="#fca5a5" fontSize="34" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              PIKIRAN: MARAH?!
            </text>
          </g>

          {/* Gravity-Dropped "!" Token */}
          <g transform={`translate(540, ${915 + tokenY}) scale(${pulse})`} opacity={tokenDrop}>
            <circle cx="0" cy="0" r="46" fill="#facc15" stroke="#ffffff" strokeWidth="4" />
            <text x="0" y="16" textAnchor="middle" fill="#0f172a" fontSize="48" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              !
            </text>
          </g>

          {/* Label Konsep Sains Ringkas */}
          <g transform={`translate(540, 1075) scale(${bannerSpring})`} opacity={bannerSpring}>
            <rect x="-260" y="-42" width="520" height="84" rx="42" fill="#0f172a" fillOpacity="0.9" stroke="#facc15" strokeWidth="3" />
            <text x="0" y="13" textAnchor="middle" fill="#facc15" fontSize="38" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              NEGATIVITY BIAS
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
