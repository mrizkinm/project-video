import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 3: Mekanisme Otak (323 frames)
 * Transisi antar sub-fase (3A -> 3B -> 3C) dibuat smooth crossfade + slide/scale
 * agar perpindahan di dalam satu scene terasa mengalir tanpa terpotong.
 */
export const Scene3_BrainMechanism: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhaseB = frame >= 105;
  const isPhaseC = frame >= 215;

  // Smooth Sub-Phase Crossfade & Slide Curves (16-frame overlap)
  const op3A = interpolate(frame, [95, 112], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale3A = interpolate(frame, [95, 112], [1, 0.92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const op3BIn = interpolate(frame, [98, 114], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op3BOut = interpolate(frame, [204, 222], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op3B = Math.min(op3BIn, op3BOut);
  const scale3B = interpolate(
    frame,
    [98, 114, 204, 222],
    [0.92, 1, 1, 0.9],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) }
  );

  const op3C = interpolate(frame, [206, 224], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const slideY3C = interpolate(frame, [206, 226], [55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const scale3C = interpolate(frame, [206, 226], [0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 3A Staggered blocks & live bar fill
  const tugasPop = spring({ frame, fps, config: { damping: 10, stiffness: 200 } });
  const kerjaPop = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 10, stiffness: 200 } });
  const macetPop = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 10, stiffness: 200 } });
  const barFillW = interpolate(frame, [10, 75], [40, 620], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 3B Spring overshoot meters
  const meterSpring = spring({
    frame: Math.max(0, frame - 102),
    fps,
    config: { damping: 9, stiffness: 140 },
  });
  const dopamineLevel = interpolate(meterSpring, [0, 1], [0.2, 0.92]);
  const melatoninLevel = interpolate(meterSpring, [0, 1], [0.85, 0.25]);

  // 3C Real upward swipe scroll loop every 36 frames
  const swipeCycle = (Math.max(0, frame - 210) % 36) / 36;
  const swipeY = interpolate(swipeCycle, [0, 0.65, 1], [0, 0, -160], {
    easing: Easing.inOut(Easing.cubic),
  });

  const stepLabel = !isPhaseB
    ? '1. SIANG HABIS DIATUR TUGAS'
    : !isPhaseC
      ? '2. MALAM: OTAK BURU DOPAMIN'
      : '3. JAM TIDUR TERSERAP LAYAR';

  const stepPop = spring({
    frame: !isPhaseB ? frame : !isPhaseC ? frame - 105 : frame - 215,
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  const eegShift = (frame * 5) % 120;

  return (
    <CameraRig
      zoomFrom={1.0}
      zoomTo={1.04}
      startFrame={105}
      endFrame={215}
    >
      <AbsoluteFill>
        <ParticleBackground theme="cyber" />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <radialGradient id="ep11MechGlow" cx="50%" cy="50%" r="48%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
            <clipPath id="ep11PhoneFeedClip">
              <rect x="-126" y="-172" width="252" height="316" rx="16" />
            </clipPath>
          </defs>

          <circle cx="540" cy="780" r="500" fill="url(#ep11MechGlow)" />

          {/* Neural Synapses + EEG Line */}
          <g opacity="0.25" stroke="#38bdf8" strokeWidth="3" fill="none">
            <path d="M 70 430 Q 170 490, 145 640 T 210 920" />
            <circle cx="70" cy="430" r="12" fill="#38bdf8" />
            <circle cx="145" cy="640" r="14" fill="#a855f7" />
            <path d="M 1010 430 Q 910 490, 935 640 T 870 920" />
            <circle cx="1010" cy="430" r="12" fill="#38bdf8" />
            <circle cx="935" cy="640" r="14" fill="#a855f7" />
          </g>
          <path
            d={`M 60 330 L ${240 + eegShift * 0.2} 330 L ${265 + eegShift * 0.2} 275 L ${290 + eegShift * 0.2} 375 L ${315 + eegShift * 0.2} 330 L 1020 330`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            opacity="0.28"
          />

          {/* Top BrainMascot */}
          <g transform="translate(540, 325)">
            <BrainMascot mood={isPhaseB ? 'happy' : 'thinking'} scale={1.15} glasses />
          </g>

          {/* Sub-Fase 3A: Staggered Workload Blocks + Live Fill (Smooth Fade Out) */}
          {op3A > 0 && (
            <g transform={`translate(540, 740) scale(${scale3A})`} opacity={op3A}>
              <rect x="-380" y="-175" width="760" height="330" rx="34" fill="#0f172a" stroke="#f59e0b" strokeWidth="5" />
              <text x="0" y="-105" textAnchor="middle" fill="#fde68a" fontSize="34" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                JADWAL SIANG: 100% PENUH
              </text>

              <g transform={`translate(-212, -31) scale(${tugasPop})`}>
                <rect x="-98" y="-29" width="196" height="58" rx="14" fill="#d97706" />
                <text x="0" y="8" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">TUGAS</text>
              </g>
              <g transform={`translate(0, -31) scale(${kerjaPop})`}>
                <rect x="-98" y="-29" width="196" height="58" rx="14" fill="#ea580c" />
                <text x="0" y="8" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">KERJA</text>
              </g>
              <g transform={`translate(212, -31) scale(${macetPop})`}>
                <rect x="-98" y="-29" width="196" height="58" rx="14" fill="#dc2626" />
                <text x="0" y="8" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">MACET</text>
              </g>

              <rect x="-310" y="32" width="620" height="36" rx="18" fill="#1e293b" />
              <rect x="-310" y="32" width={barFillW} height="36" rx="18" fill="#f59e0b" />
              <text x="0" y="114" textAnchor="middle" fill="#cbd5e1" fontSize="26" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
                Otak kehilangan kendali waktu bebas
              </text>
            </g>
          )}

          {/* Sub-Fase 3B: Precision Dopamin vs Melatonin Meters (Smooth Crossfade In & Out) */}
          {op3B > 0 && (
            <g transform={`translate(540, 745) scale(${scale3B})`} opacity={op3B}>
              <g transform="translate(-205, 0)">
                <rect x="-140" y="-210" width="280" height="390" rx="28" fill="#0f172a" stroke="#ef4444" strokeWidth="5" />
                <rect x="-65" y="-155" width="130" height="255" rx="16" fill="#1e293b" />
                {[-95, -35, 25].map((gy) => (
                  <line key={gy} x1="-65" y1={gy} x2="65" y2={gy} stroke="#475569" strokeWidth="2" strokeDasharray="6 6" />
                ))}
                <rect
                  x="-65"
                  y={100 - 255 * dopamineLevel}
                  width="130"
                  height={255 * dopamineLevel}
                  rx="16"
                  fill="#ef4444"
                />
                <circle cx="-25" cy={-165 - (frame % 25)} r="6" fill="#fde047" opacity="0.85" />
                <circle cx="28" cy={-155 - ((frame + 12) % 25)} r="5" fill="#f87171" opacity="0.85" />
                <text x="0" y="148" textAnchor="middle" fill="#fca5a5" fontSize="28" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                  DOPAMIN NAIK
                </text>
              </g>

              <g transform="translate(205, 0)">
                <rect x="-140" y="-210" width="280" height="390" rx="28" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
                <rect x="-65" y="-155" width="130" height="255" rx="16" fill="#1e293b" />
                {[-95, -35, 25].map((gy) => (
                  <line key={gy} x1="-65" y1={gy} x2="65" y2={gy} stroke="#475569" strokeWidth="2" strokeDasharray="6 6" />
                ))}
                <rect
                  x="-65"
                  y={100 - 255 * melatoninLevel}
                  width="130"
                  height={255 * melatoninLevel}
                  rx="16"
                  fill="#38bdf8"
                  opacity="0.8"
                />
                <text x="0" y="148" textAnchor="middle" fill="#bae6fd" fontSize="28" fontWeight="800" fontFamily="'Fredoka', sans-serif">
                  NGANTUK KALAH
                </text>
              </g>
            </g>
          )}

          {/* Sub-Fase 3C: Real Upward Swipe Feed (Smooth Slide-Up & Fade In) */}
          {op3C > 0 && (
            <g transform={`translate(540, ${745 + slideY3C}) scale(${scale3C})`} opacity={op3C}>
              <rect x="-165" y="-235" width="330" height="460" rx="40" fill="#0f172a" stroke="#64748b" strokeWidth="8" />
              <rect x="-142" y="-212" width="284" height="414" rx="28" fill="#1e293b" />
              <rect x="-42" y="-198" width="84" height="14" rx="7" fill="#020617" />

              <g clipPath="url(#ep11PhoneFeedClip)">
                <g transform={`translate(0, ${swipeY})`}>
                  <rect x="-120" y="-165" width="240" height="140" rx="16" fill="#0ea5e9" />
                  <polygon points="-16,-115 24,-95 -16,-75" fill="#ffffff" />
                  <circle cx="92" cy="-75" r="10" fill="#ef4444" />

                  <rect x="-120" y="-5" width="240" height="140" rx="16" fill="#8b5cf6" />
                  <polygon points="-16,45 24,65 -16,85" fill="#ffffff" />
                  <circle cx="92" cy="85" r="10" fill="#ffffff" opacity="0.85" />

                  <rect x="-120" y="155" width="240" height="140" rx="16" fill="#10b981" />
                  <polygon points="-16,205 24,225 -16,245" fill="#ffffff" />
                  <circle cx="92" cy="245" r="10" fill="#facc15" />
                </g>
              </g>

              <text x="0" y="176" textAnchor="middle" fill="#fde047" fontSize="24" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
                NEXT VIDEO TERUS...
              </text>
            </g>
          )}

          {/* Bottom Step Pill */}
          <g transform={`translate(540, 1160) scale(${interpolate(stepPop, [0, 1], [0.9, 1])})`}>
            <rect x="-340" y="-40" width="680" height="80" rx="40" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="4" />
            <text
              x="0"
              y="11"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="28"
              fontWeight="800"
              fontFamily="'Fredoka', sans-serif"
            >
              {stepLabel}
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
