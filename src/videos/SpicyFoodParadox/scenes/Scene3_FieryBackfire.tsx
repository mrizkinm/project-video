import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

export const Scene3_FieryBackfire: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stampPop = spring({
    frame: frame - 4,
    fps,
    config: { damping: 11, stiffness: 140 },
  });

  const cardPop = spring({
    frame: frame - 8,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const shockPulse = 1 + Math.sin(frame * 0.4) * 0.04;
  const uvulaSway = Math.sin(frame * 0.25) * 5;

  return (
    <AbsoluteFill>
      <ParticleBackground theme="rose" />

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
          <linearGradient id="backfireGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.98" />
          </linearGradient>

          {/* Fleshy Lips Gradient */}
          <linearGradient id="lipsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="50%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#9f1239" />
          </linearGradient>

          {/* Tongue 3D fleshy gradient */}
          <linearGradient id="tongueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="25%" stopColor="#f43f5e" />
            <stop offset="70%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>

          {/* Deep Oral Cavity Gradient */}
          <radialGradient id="oralCavityGrad" cx="50%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#150308" />
            <stop offset="70%" stopColor="#2a0510" />
            <stop offset="100%" stopColor="#450a1a" />
          </radialGradient>

          {/* Fire flames on tongue */}
          <linearGradient id="fireSpreadGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>

          {/* Capsaicin oil droplets */}
          <radialGradient id="oilDropGrad" cx="35%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#b91c1c" />
          </radialGradient>

          <filter id="flameBackfireGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Header Stamp at Top */}
        <g transform={`translate(540, 230) rotate(-1.5) scale(${Math.max(0, stampPop)})`}>
          <rect
            x="-310"
            y="-38"
            width="620"
            height="76"
            rx="28"
            fill="#450a0a"
            stroke="#ef4444"
            strokeWidth="4"
            filter="drop-shadow(0px 8px 24px rgba(239, 68, 68, 0.45))"
          />
          <text
            x="0"
            y="13"
            fontSize="30"
            fontWeight="900"
            fill="#fecaca"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="'Fredoka', sans-serif"
          >
            BUKANNYA PADAM... MALAH MELEDAK!
          </text>
        </g>

        {/* 2. Organic Kurzgesagt Oral Stage (Centered at y=845, Closer to Captions) */}
        <g transform={`translate(540, 845) scale(${Math.max(0, cardPop) * shockPulse})`}>
          {/* Futuristic Radial Glow Behind Anatomy */}
          <circle cx="0" cy="-35" r="390" fill="rgba(225, 29, 72, 0.14)" filter="url(#flameBackfireGlow)" />

          {/* Background Orbit Guide Rings */}
          <ellipse cx="0" cy="-35" rx="360" ry="245" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="8 8" opacity="0.5" />
          <ellipse cx="0" cy="-35" rx="395" ry="275" fill="none" stroke="#1e293b" strokeWidth="2.5" />

          {/* Subtitle Badge */}
          <g transform="translate(0, -325)">
            <rect x="-270" y="-24" width="540" height="48" rx="24" fill="#3b0764" stroke="#e879f9" strokeWidth="2.5" />
            <text x="0" y="8" fontSize="22" fontWeight="900" fill="#f5d0fe" textAnchor="middle" fontFamily="'Fredoka', sans-serif">
              🔬 ANATOMI RONGGA MULUT & LIDAH
            </text>
          </g>

          {/* ── ANATOMICALLY ACCURATE OPEN MOUTH CAVITY (Centered at y=-35) ── */}
          <g transform="translate(0, -35)">
            {/* 1. Outer Lips Flesh Border */}
            <path
              d="M -330 0
                 C -320 -150 -160 -210 0 -195
                 C 160 -210 320 -150 330 0
                 C 320 160 170 240 0 240
                 C -170 240 -320 160 -330 0 Z"
              fill="url(#lipsGrad)"
              stroke="#881337"
              strokeWidth="4"
              filter="drop-shadow(0px 16px 32px rgba(0,0,0,0.75))"
            />

            {/* 2. Inner Oral Cavity Opening (Dark Pharynx & Throat) */}
            <path
              d="M -295 0
                 C -280 -125 -140 -170 0 -160
                 C 140 -170 280 -125 295 0
                 C 280 135 150 205 0 205
                 C -150 205 -280 135 -295 0 Z"
              fill="url(#oralCavityGrad)"
            />

            {/* 3. Deep Throat Arch & Soft Palate */}
            <path
              d="M -210 -40
                 C -110 -80 -40 -60 0 -45
                 C 40 -60 110 -80 210 -40
                 L 210 -15
                 C 110 -55 40 -35 0 -25
                 C -40 -35 -110 -55 -210 -15 Z"
              fill="#881337"
              opacity="0.8"
            />

            {/* 4. Uvula (Anak Lidah) hanging in the center throat */}
            <g transform={`translate(${uvulaSway}, -35)`}>
              <path
                d="M -11 0
                   C -15 25 -10 46 0 52
                   C 10 46 15 25 11 0 Z"
                fill="#f43f5e"
                stroke="#9f1239"
                strokeWidth="2"
              />
              <circle cx="-2" cy="22" r="2.5" fill="#fecdd3" opacity="0.6" />
            </g>

            {/* 5. Upper Gums & Upper Teeth Arch */}
            {/* Pink Upper Gum Arch */}
            <path
              d="M -250 -45
                 C -180 -125 -60 -155 0 -155
                 C 60 -155 180 -125 250 -45
                 L 235 -25
                 C 170 -105 50 -130 0 -130
                 C -50 -130 -170 -105 -235 -25 Z"
              fill="#be123c"
            />

            {/* Upper Teeth Row (8 rounded white teeth) */}
            {[
              { x: -175, y: -45, w: 32, h: 26, r: 5 }, // premolar L
              { x: -135, y: -62, w: 34, h: 32, r: 6 }, // canine L
              { x: -88, y: -80, w: 38, h: 38, r: 7 },  // lateral incisor L
              { x: -40, y: -94, w: 38, h: 44, r: 8 },  // central incisor L
              { x: 2, y: -94, w: 38, h: 44, r: 8 },    // central incisor R
              { x: 50, y: -80, w: 38, h: 38, r: 7 },   // lateral incisor R
              { x: 101, y: -62, w: 34, h: 32, r: 6 },  // canine R
              { x: 143, y: -45, w: 32, h: 26, r: 5 },  // premolar R
            ].map((t, idx) => (
              <g key={idx}>
                <rect
                  x={t.x}
                  y={t.y}
                  width={t.w}
                  height={t.h}
                  rx={t.r}
                  fill="#ffffff"
                  stroke="#cbd5e1"
                  strokeWidth="2.5"
                />
                <line
                  x1={t.x + 6}
                  y1={t.y + 6}
                  x2={t.x + 6}
                  y2={t.y + t.h - 8}
                  stroke="#e2e8f0"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* 6. Lower Teeth Arch (slightly visible behind lower lip) */}
            <g transform="translate(0, 165)">
              {[-120, -75, -30, 15, 60, 105].map((lx, li) => (
                <rect
                  key={li}
                  x={lx}
                  y="-15"
                  width="30"
                  height="22"
                  rx="5"
                  fill="#f1f5f9"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />
              ))}
            </g>

            {/* 7. Anatomical 3D Tongue (Rising from floor of mouth and bulging forward) */}
            <g transform="translate(0, 20)">
              {/* Tongue Body with Natural Curvature */}
              <path
                d="M -220 20
                   C -160 -45 -70 -20 0 -15
                   C 70 -20 160 -45 220 20
                   C 230 115 150 165 0 165
                   C -150 165 -230 115 -220 20 Z"
                fill="url(#tongueGrad)"
                stroke="#fda4af"
                strokeWidth="4"
              />

              {/* Central Lingual Groove (Sulcus Medianus) */}
              <path
                d="M 0 -10 C -2 35 -2 95 0 140"
                fill="none"
                stroke="#be123c"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.8"
              />

              {/* Taste Papillae (Bintil Perasa Lidah) */}
              {[
                { x: -140, y: 35 }, { x: -95, y: 65 }, { x: -50, y: 95 },
                { x: 50, y: 95 }, { x: 95, y: 65 }, { x: 140, y: 35 },
                { x: -80, y: 20 }, { x: -40, y: 45 }, { x: 40, y: 45 }, { x: 80, y: 20 },
              ].map((p, pIdx) => (
                <circle key={pIdx} cx={p.x} cy={p.y} r="4" fill="#fecdd3" opacity="0.5" />
              ))}

              {/* 8. Incoming Water Stream & Splash Impact */}
              <g>
                {/* Blue Water Stream Pouring from oral opening directly onto tongue */}
                <path
                  d="M -15 -52 L -22 -10 L 22 -10 L 15 -52 Z"
                  fill="#38bdf8"
                  opacity="0.92"
                />
                {/* Water Splash Impact Waves on Tongue Surface */}
                <ellipse cx="0" cy="-5" rx="55" ry="16" fill="none" stroke="#bae6fd" strokeWidth="4.5" opacity="0.9" />
                <path
                  d="M -40 -8 Q -80 -35 -125 -10"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M 40 -8 Q 80 -35 125 -10"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </g>

              {/* 9. Dispersed Capsaicin Oil Globules (Minyak Cabai Muncrat ke Seluruh Lidah) */}
              {[
                { x: -175, y: 15, r: 16 },
                { x: -130, y: 55, r: 17 },
                { x: -75, y: 85, r: 15 },
                { x: -30, y: 115, r: 14 },
                { x: 30, y: 115, r: 14 },
                { x: 75, y: 85, r: 15 },
                { x: 130, y: 55, r: 17 },
                { x: 175, y: 15, r: 16 },
                { x: -85, y: 30, r: 13 },
                { x: 85, y: 30, r: 13 },
              ].map((oil, oIdx) => (
                <g key={oIdx} transform={`translate(${oil.x}, ${oil.y})`}>
                  <circle cx="0" cy="0" r={oil.r} fill="url(#oilDropGrad)" stroke="#dc2626" strokeWidth="2.5" />
                  {/* Glossy Oil Specular Shine */}
                  <circle cx={-oil.r * 0.35} cy={-oil.r * 0.35} r={oil.r * 0.32} fill="#ffffff" opacity="0.85" />
                </g>
              ))}

              {/* 10. Fiery Comic Flames Burning Across Tongue Surface */}
              <g filter="url(#flameBackfireGlow)">
                {[-160, -105, -50, 0, 50, 105, 160].map((fx, fi) => {
                  const fH = 52 + Math.sin(frame * 0.4 + fi) * 18;
                  return (
                    <path
                      key={fi}
                      d={`M ${fx - 18} 48
                         C ${fx - 24} ${48 - fH * 0.6} ${fx - 10} ${48 - fH} ${fx} ${48 - fH * 1.2}
                         C ${fx + 10} ${48 - fH} ${fx + 24} ${48 - fH * 0.6} ${fx + 18} 48 Z`}
                      fill="url(#fireSpreadGrad)"
                      opacity="0.92"
                    />
                  );
                })}
              </g>
            </g>
          </g>

          {/* Single Bold Action Stamp at Bottom (y=310, rich floating ribbon) */}
          <g transform="translate(0, 310)">
            <rect
              x="-340"
              y="-38"
              width="680"
              height="76"
              rx="26"
              fill="rgba(127, 29, 29, 0.95)"
              stroke="#f87171"
              strokeWidth="3.5"
              filter="drop-shadow(0 12px 28px rgba(239, 68, 68, 0.45))"
            />
            <text
              x="0"
              y="12"
              fill="#fef08a"
              fontSize="32"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Fredoka', sans-serif"
              letterSpacing="0.5"
            >
              MINYAK CABAI TERSIRAM RATA! ⚡
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
