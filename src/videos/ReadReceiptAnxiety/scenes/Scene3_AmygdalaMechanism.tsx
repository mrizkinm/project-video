import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 3: Mekanisme Amigdala (9.0s - 21.5s | 375 frames)
 * Minim tulisan: mengandalkan anatomi otak + Amigdala menyala + ikon skenario nyata.
 * Transisi crossfade halus 16 frame antar sub-fase 3A -> 3B -> 3C.
 */
export const Scene3_AmygdalaMechanism: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const op3A = interpolate(frame, [0, 12, 74, 88], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op3B = interpolate(frame, [78, 92, 160, 174], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op3C = interpolate(frame, [164, 178, 255], [0, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulseRing = interpolate(Math.sin((frame / fps) * Math.PI * 4), [-1, 1], [1.0, 1.18]);
  const s1Drop = spring({ frame: frame - 174, fps, config: { damping: 11, stiffness: 170 } });
  const s2Drop = spring({ frame: frame - 186, fps, config: { damping: 11, stiffness: 170 } });
  const s3Drop = spring({ frame: frame - 198, fps, config: { damping: 11, stiffness: 170 } });

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.07} startFrame={0} endFrame={255}>
      <AbsoluteFill>
        <ParticleBackground theme="darkblue" />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <radialGradient id="ep12-amygdala-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g opacity="0.16" stroke="#38bdf8" strokeWidth="2.5">
            <line x1="140" y1="360" x2="540" y2="440" />
            <line x1="940" y1="340" x2="540" y2="440" />
            <line x1="190" y1="740" x2="540" y2="440" />
            <line x1="890" y1="760" x2="540" y2="440" />
          </g>

          <ellipse cx="540" cy="605" rx="165" ry="22" fill="#020617" opacity="0.55" />
          <g transform="translate(540, 420)">
            <BrainMascot mood="thinking" scale={1.32} glasses />
          </g>

          {/* === SUB-FASE 3A: Tanpa Nada Suara & Ekspresi === */}
          <g opacity={op3A}>
            <g transform="translate(300, 845)">
              <circle cx="0" cy="0" r="118" fill="#0f172a" fillOpacity="0.88" stroke="#38bdf8" strokeWidth="4" />
              <path d="M -55 0 L -35 -28 L -14 30 L 8 -36 L 30 26 L 52 0" fill="none" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="-62" y1="-62" x2="62" y2="62" stroke="#ef4444" strokeWidth="8.5" strokeLinecap="round" />
              <text x="0" y="168" textAnchor="middle" fill="#e0f2fe" fontSize="26" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                TANPA NADA
              </text>
            </g>

            <g transform="translate(780, 845)">
              <circle cx="0" cy="0" r="118" fill="#0f172a" fillOpacity="0.88" stroke="#38bdf8" strokeWidth="4" />
              <circle cx="-28" cy="-18" r="10" fill="#cbd5e1" />
              <circle cx="28" cy="-18" r="10" fill="#cbd5e1" />
              <line x1="-32" y1="28" x2="32" y2="28" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
              <line x1="-62" y1="-62" x2="62" y2="62" stroke="#ef4444" strokeWidth="8.5" strokeLinecap="round" />
              <text x="0" y="168" textAnchor="middle" fill="#e0f2fe" fontSize="26" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                TANPA EKSPRESI
              </text>
            </g>
          </g>

          {/* === SUB-FASE 3B: Penampang Otak + Amigdala Menyala === */}
          <g opacity={op3B} transform="translate(540, 880)">
            {/* Siluet Penampang Otak Samping */}
            <path
              d="M -185 20 C -195 -110 -80 -185 45 -170 C 165 -155 215 -50 185 45 C 165 105 95 110 45 95 L 25 145 L -35 145 L -45 95 C -125 110 -180 75 -185 20 Z"
              fill="#1e293b"
              stroke="#38bdf8"
              strokeWidth="4"
            />
            {/* Gelombang Alarm Amigdala */}
            <circle cx="15" cy="15" r={105 * pulseRing} fill="url(#ep12-amygdala-glow)" />
            <circle cx="15" cy="15" r={82 * pulseRing} fill="none" stroke="#ef4444" strokeWidth="3.5" opacity="0.65" />
            <circle cx="15" cy="15" r="46" fill="#ef4444" stroke="#fecaca" strokeWidth="4" />
            <text x="0" y="215" textAnchor="middle" fill="#fca5a5" fontSize="34" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              AMIGDALA AKTIF
            </text>
          </g>

          {/* === SUB-FASE 3C: 3 Skenario Terburuk Beruntun === */}
          <g opacity={op3C}>
            <g transform={`translate(540, ${750 + interpolate(s1Drop, [0, 1], [-40, 0])}) scale(${s1Drop})`}>
              <rect x="-310" y="-38" width="620" height="76" rx="38" fill="#450a0a" fillOpacity="0.92" stroke="#f87171" strokeWidth="3" />
              <text x="0" y="10" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                &ldquo;Salah ngomong ya?&rdquo;
              </text>
            </g>
            <g transform={`translate(540, ${860 + interpolate(s2Drop, [0, 1], [-40, 0])}) scale(${s2Drop})`}>
              <rect x="-310" y="-38" width="620" height="76" rx="38" fill="#451a03" fillOpacity="0.92" stroke="#fb923c" strokeWidth="3" />
              <text x="0" y="10" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                &ldquo;Dia bosan sama aku?&rdquo;
              </text>
            </g>
            <g transform={`translate(540, ${970 + interpolate(s3Drop, [0, 1], [-40, 0])}) scale(${s3Drop})`}>
              <rect x="-310" y="-38" width="620" height="76" rx="38" fill="#500724" fillOpacity="0.92" stroke="#f472b6" strokeWidth="3" />
              <text x="0" y="10" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                &ldquo;Mau dijauhi?!&rdquo;
              </text>
            </g>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
