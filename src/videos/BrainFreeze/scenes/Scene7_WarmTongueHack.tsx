import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 7: Trik Cepat Hentikan Brain Freeze (Anatomi Tekan Lidah Super Jelas & Akurat)
 * Menampilkan penampang sagital rongga mulut (Oral Cavity Sagittal Cross-Section) bergaya Kurzgesagt:
 * - Atap mulut / Palatum durum beku (-2°C) dengan lapisan kristal es cyan
 * - Otot lidah hangat (+37°C) melengkung organik dan terangkat naik menekan kuat atap mulut
 * - Transfer panas (+37°C) meluruhkan kristal es seketika dan meredakan spasme saraf
 */
export const Scene7_WarmTongueHack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Cycle animation: 48 frames (~1.6 seconds)
  // Frames 0-12: Tongue lifts upwards smoothly
  // Frames 12-34: Tongue presses FIRMLY against hard palate (sustained contact + heat transfer)
  // Frames 34-44: Tongue releases down smoothly
  // Frames 44-48: Rest pause before next repetition
  const cycleLength = 48;
  const frameInCycle = frame % cycleLength;

  let pressProgress = 0;
  if (frameInCycle < 12) {
    pressProgress = interpolate(frameInCycle, [0, 12], [0, 1], {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frameInCycle <= 34) {
    pressProgress = 1;
  } else if (frameInCycle < 44) {
    pressProgress = interpolate(frameInCycle, [34, 44], [1, 0], {
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else {
    pressProgress = 0;
  }

  // Thermal contact visual intensities
  const contactOpacity = interpolate(pressProgress, [0.3, 0.9], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const frostOpacity = interpolate(pressProgress, [0.2, 0.85], [1, 0.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Rising heat shimmer and pulsing arrows
  const arrowPulse = (frame * 5) % 24;

  // Parameterized organic tongue spline control points based on pressProgress (p)
  const p = pressProgress;

  // 1. Apex (Tip of tongue)
  const xTip = interpolate(p, [0, 1], [-160, -172]);
  const yTip = interpolate(p, [0, 1], [40, -40]);

  // 2. Anterior Dorsum
  const xCp1 = interpolate(p, [0, 1], [-105, -120]);
  const yCp1 = interpolate(p, [0, 1], [25, -78]);

  // 3. Mid Dorsum / Apex of Vault
  const xCp2 = interpolate(p, [0, 1], [0, -5]);
  const yCp2 = interpolate(p, [0, 1], [30, -90]);

  // 4. Posterior Dorsum
  const xBack = interpolate(p, [0, 1], [75, 68]);
  const yBack = interpolate(p, [0, 1], [60, -68]);

  // 5. Root / Pharyngeal base
  const xRoot = 115;
  const yRoot = interpolate(p, [0, 1], [110, 95]);

  // 6. Base / Floor anchor
  const xBase = 30;
  const yBase = 135;

  // 7. Anterior ventral floor
  const xAf = -70;
  const yAf = interpolate(p, [0, 1], [135, 120]);

  // 8. Underbelly anchor under apex
  const xUnder = -150;
  const yUnder = interpolate(p, [0, 1], [70, 5]);

  // Smooth continuous muscular tongue path with organic curvature
  const tonguePath = `
    M ${xTip} ${yTip}
    C ${xCp1} ${yCp1}, ${xCp2} ${yCp2}, ${xBack} ${yBack}
    C 95 ${yBack + 35}, ${xRoot} ${yRoot - 15}, ${xRoot} ${yRoot}
    C 80 135, ${xBase} ${yBase}, -40 130
    C -100 125, -135 ${yUnder + 30}, ${xUnder} ${yUnder}
    Q ${xTip - 5} ${(yTip + yUnder) / 2} ${xTip} ${yTip}
    Z
  `;

  return (
    <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES ── */}
      <ParticleBackground theme="emerald" transparentBg={false} />

      {/* ── 2. TOP HEADER STAMP (Safe at Y=175) ── */}
      <div
        style={{
          position: 'absolute',
          top: '175px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            backgroundColor: '#0f172a',
            border: '4px solid #10b981',
            borderRadius: '999px',
            padding: '14px 50px',
            boxShadow: '0 12px 30px rgba(16, 185, 129, 0.45)',
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'Fredoka',
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#34d399',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            TRIK HACK INSTAN 👅
          </span>
        </div>
      </div>

      {/* ── 3. MAIN SVG COMPOSITION CANVAS ── */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <radialGradient id="heatAuraGradEp7" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f97316" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="tongueWarmGradEp7" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#9f1239" />
            <stop offset="40%" stopColor="#e11d48" />
            <stop offset="75%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#fecdd3" />
          </linearGradient>

          <linearGradient id="palateTissueGradEp7" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="35%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#fda4af" />
          </linearGradient>

          <filter id="emeraldGlowEp7" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="thermalBloomEp7" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── LEFT COLUMN: MAIN CHARACTER (X=195, Y=690, Safe from Bottom Ribbon, Clean Face) ── */}
        <ellipse cx="195" cy="955" rx="115" ry="15" fill="rgba(0,0,0,0.55)" filter="blur(6px)" />
        <g
          transform={`translate(195, 690) scale(${enterSpring})`}
          filter="drop-shadow(0 15px 35px rgba(0,0,0,0.6))"
        >
          <MainCharacter mood="happy" scale={1.2} />
        </g>

        {/* ── RIGHT COLUMN: LARGE ANATOMICAL SAGITTAL VIEWPORT (Center X=680, Center Y=585) ── */}
        <g transform={`translate(680, 585) scale(${enterSpring})`}>
          {/* Viewport Frame Box (Width 640px, Height 570px) */}
          <rect
            x="-320"
            y="-285"
            width="640"
            height="570"
            rx="28"
            fill="#08111e"
            stroke="#10b981"
            strokeWidth="4"
            filter="url(#emeraldGlowEp7)"
          />

          {/* Sci-Fi Diagnostic Grid Lines */}
          <line x1="-300" y1="0" x2="300" y2="0" stroke="rgba(16, 185, 129, 0.12)" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="0" y1="-260" x2="0" y2="260" stroke="rgba(16, 185, 129, 0.12)" strokeWidth="1.5" strokeDasharray="6 6" />

          {/* Viewport Header Bar */}
          <path
            d="M -320 -231 L -320 -257 Q -320 -285 -292 -285 L 292 -285 Q 320 -285 320 -257 L 320 -231 Z"
            fill="#0f233a"
          />
          <text
            x="0"
            y="-250"
            fill="#34d399"
            fontFamily="Fredoka"
            fontSize="22"
            fontWeight="bold"
            textAnchor="middle"
            letterSpacing="0.8px"
          >
            🔬 PENAMPANG ANATOMI RONGGA MULUT
          </text>

          {/* ── ORAL CAVITY LUMEN (Dark Inner Oral Chamber) ── */}
          <rect x="-240" y="-120" width="460" height="280" rx="20" fill="#050a12" />

          {/* ── 1. HARD PALATE & UPPER ANATOMY (ROOF OF THE MOUTH) ── */}
          <g>
            {/* Maxilla Bone Profile above Palate */}
            <path
              d="M -210 -115 L 180 -115 L 180 -65 Q 20 -85 -90 -65 L -195 -45 L -210 -45 Z"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth="2.5"
            />

            {/* Upper Gingiva / Gum */}
            <path
              d="M -215 -42 Q -190 -42 -170 -35 L -170 -52 L -215 -52 Z"
              fill="#e11d48"
            />

            {/* Hard Palate Mucosa Arc (Lengkung Palatum Durum) */}
            <path
              d="M -180 -38 C -120 -78, 0 -90, 65 -68 C 90 -58, 110 -45, 120 -22"
              stroke="url(#palateTissueGradEp7)"
              strokeWidth="18"
              strokeLinecap="round"
              fill="none"
            />

            {/* Upper Incisor Tooth */}
            <g transform="translate(-192, -35)">
              <rect x="-18" y="-4" width="18" height="28" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.5" />
              <path d="M -18 12 Q -9 15 0 12" stroke="#cbd5e1" strokeWidth="2" fill="none" />
            </g>

            {/* Uvula (Soft Palate Tip) */}
            <ellipse cx="120" cy="-20" rx="7" ry="11" fill="#fda4af" stroke="#e11d48" strokeWidth="2" />

            {/* Posterior Pharyngeal Wall (Dinding Belakang Tenggorokan) */}
            <path
              d="M 160 -80 C 155 -10, 155 70, 160 150"
              stroke="#be123c"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.75"
              fill="none"
            />

            {/* Palate Status Badge (Floating in top cavity) */}
            <g transform="translate(-10, -170)">
              <rect
                x="-155"
                y="-18"
                width="310"
                height="36"
                rx="10"
                fill={p > 0.4 ? '#78350f' : '#0f172a'}
                stroke={p > 0.4 ? '#f59e0b' : '#38bdf8'}
                strokeWidth="2.5"
                filter="drop-shadow(0 4px 14px rgba(0,0,0,0.4))"
              />
              <text
                x="0"
                y="7"
                fill={p > 0.4 ? '#fef08a' : '#7dd3fc'}
                fontFamily="Fredoka"
                fontSize="20"
                fontWeight="bold"
                textAnchor="middle"
              >
                {p > 0.4 ? '🔥 ATAP MULUT TERHANGATKAN' : '❄️ ATAP MULUT BEKU (-2°C)'}
              </text>
            </g>

            {/* Blue Frost / Chill Crystals on Palate (Dissolves when pressed) */}
            <g opacity={frostOpacity}>
              <path
                d="M -160 -45 C -110 -75, 0 -88, 55 -65"
                stroke="#38bdf8"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="9 7"
                fill="none"
              />
              {/* Little frosty stalactites */}
              {[-120, -70, -15, 30].map((frostX, idx) => (
                <line
                  key={idx}
                  x1={frostX}
                  y1={-82 + Math.abs(frostX) * 0.18}
                  x2={frostX}
                  y2={-70 + Math.abs(frostX) * 0.18}
                  stroke="#7dd3fc"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              ))}
            </g>

            {/* Warm Condensation Melting Droplets */}
            {p > 0.4 && (
              <g opacity={contactOpacity}>
                <circle cx="-80" cy={-45 + ((frame * 3) % 40)} r="3.5" fill="#38bdf8" opacity={0.8} />
                <circle cx="-15" cy={-55 + (((frame + 12) * 3) % 40)} r="3" fill="#38bdf8" opacity={0.8} />
                <circle cx="+35" cy={-50 + (((frame + 24) * 3) % 40)} r="3.5" fill="#38bdf8" opacity={0.8} />
              </g>
            )}
          </g>

          {/* ── 2. LOWER JAW, GUM & INCISOR ── */}
          <g>
            {/* Lower Gingiva / Gum */}
            <path
              d="M -215 30 Q -190 30 -170 24 L -170 42 L -215 42 Z"
              fill="#e11d48"
            />
            {/* Lower Incisor Teeth */}
            <g transform="translate(-192, 12)">
              <rect x="-18" y="0" width="18" height="26" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.5" />
              <path d="M -18 8 Q -9 5 0 8" stroke="#cbd5e1" strokeWidth="2" fill="none" />
            </g>
          </g>

          {/* ── 3. INTENSE THERMAL CONTACT BLOOM (When Tongue Presses Palate) ── */}
          <g opacity={contactOpacity}>
            {/* Radial Thermal Flare along contact seam */}
            <ellipse
              cx="-25"
              cy="-84"
              rx={interpolate(p, [0.3, 1], [40, 130])}
              ry={interpolate(p, [0.3, 1], [15, 36])}
              fill="url(#heatAuraGradEp7)"
              filter="url(#thermalBloomEp7)"
            />

            {/* 4 Animated Heat Conduction Arrows pointing into palate */}
            {[-110, -50, 5, 55].map((arrowX, i) => (
              <g key={i} transform={`translate(${arrowX}, -84)`}>
                <line
                  x1="0"
                  y1={12 - (arrowPulse % 6)}
                  x2="0"
                  y2={-6 - (arrowPulse % 6)}
                  stroke="#ffffff"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <polygon
                  points={`-5,${-6 - (arrowPulse % 6)} 5,${-6 - (arrowPulse % 6)} 0,${-14 - (arrowPulse % 6)}`}
                  fill="#ffffff"
                />
              </g>
            ))}
          </g>

          {/* ── 4. ORGANIC ANIMATED WARM TONGUE (LIFTS & PRESSES ANATOMICALLY) ── */}
          <g>
            {/* Muscular Curved Tongue Body */}
            <path
              d={tonguePath}
              fill="url(#tongueWarmGradEp7)"
              stroke="#fda4af"
              strokeWidth="4"
              filter="drop-shadow(0 -8px 16px rgba(244, 63, 94, 0.45))"
            />

            {/* Lingual Median Sulcus (Garis Tengah Lidah) */}
            <path
              d={`M -15 ${interpolate(p, [0, 1], [40, -75])} Q -10 ${interpolate(p, [0, 1], [80, 0])} -10 115`}
              stroke="#be123c"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Muscle striations */}
            <path
              d={`M -65 ${interpolate(p, [0, 1], [55, -30])} Q -20 ${interpolate(p, [0, 1], [45, -40])} 25 ${interpolate(p, [0, 1], [55, -30])}`}
              stroke="#fda4af"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.6"
              fill="none"
            />

            {/* Tongue Graphic Labels */}
            <text
              x="-15"
              y={interpolate(p, [0, 1], [78, 14])}
              fill="#ffffff"
              fontFamily="Fredoka"
              fontSize="23"
              fontWeight="bold"
              textAnchor="middle"
            >
              LIDAH HANGAT (+37°C) 👅
            </text>
            <text
              x="-15"
              y={interpolate(p, [0, 1], [104, 38])}
              fill="#fef08a"
              fontFamily="Plus Jakarta Sans"
              fontSize="17"
              fontWeight="bold"
              textAnchor="middle"
            >
              {p > 0.5 ? '⬆️ Menekan Kuat ke Atap Mulut!' : 'Siap Menekan ke Atas'}
            </text>
          </g>
        </g>

        {/* ── RIGHT COLUMN: ACTION INSTRUCTION CARD (Center X=680, Center Y=960) ── */}
        <g transform={`translate(680, 960) scale(${enterSpring})`}>
          <rect
            x="-320"
            y="-48"
            width="640"
            height="96"
            rx="24"
            fill="#0f172a"
            stroke="#10b981"
            strokeWidth="3.5"
            filter="drop-shadow(0 10px 25px rgba(16, 185, 129, 0.4))"
          />
          <text
            x="0"
            y="-10"
            fontFamily="Fredoka"
            fontSize="24"
            fontWeight="bold"
            fill="#34d399"
            textAnchor="middle"
          >
            👅 CARA: TEKAN LIDAH KE ATAP MULUT
          </text>
          <text
            x="0"
            y="22"
            fontFamily="Plus Jakarta Sans"
            fontSize="18"
            fontWeight="bold"
            fill="#fef08a"
            textAnchor="middle"
          >
            Tempel lidah bagian bawah selama 5–10 detik!
          </text>
        </g>

        {/* ── BOTTOM RIBBON: RESULT CALLOUT (Safe at Y=1140, Width 940px) ── */}
        <g transform={`translate(540, 1140) scale(${enterSpring})`}>
          <rect
            x="-470"
            y="-42"
            width="940"
            height="84"
            rx="22"
            fill="#064e3b"
            stroke="#34d399"
            strokeWidth="4"
            filter="drop-shadow(0 10px 25px rgba(16, 185, 129, 0.4))"
          />
          <text
            x="0"
            y="12"
            fontFamily="Fredoka"
            fontSize="26"
            fontWeight="bold"
            fill="#d1fae5"
            textAnchor="middle"
            letterSpacing="0.5px"
          >
            Suhu Normal ➔ Saraf Rileks ➔ Nyeri Langsung Hilang! ✨
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
