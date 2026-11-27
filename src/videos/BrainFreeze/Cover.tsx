import React from 'react';
import { AbsoluteFill } from 'remotion';
import { ParticleBackground } from '../../shared/effects/ParticleBackground';

/**
 * Cover / Thumbnail Episode 8: "Brain Freeze — Kenapa Makan Es Bikin Kepala Tertusuk?"
 * Komposisi variatif: Fokus ikonografi anatomi & metafora visual dramatis (Tanpa duo karakter berulang) —
 * Siluet kranium & otak membeku dengan gelombang nyeri saraf Trigeminal dari es krim di langit-langit mulut.
 */
export const BrainFreezeCover: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. BACKGROUND PARTICLES ── */}
      <ParticleBackground theme="darkblue" transparentBg={false} />

      {/* ── 2. DRAMATIC ANATOMICAL & ICE-PAIN VISUAL CANVAS ── */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <radialGradient id="ep8CoverFrostGlow" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#ef4444" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#070f1e" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="ep8BrainIceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          <linearGradient id="ep8StageRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>

          <filter id="ep8CoverGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Central Frost-to-Pain Radial Atmosphere */}
        <circle cx="540" cy="920" r="560" fill="url(#ep8CoverFrostGlow)" />

        {/* Subtle Concentric Pain/Radar Rings Around Head */}
        {[260, 360, 460].map((rVal, idx) => (
          <circle
            key={idx}
            cx="560"
            cy="880"
            r={rVal}
            fill="none"
            stroke={idx === 0 ? '#ef4444' : '#38bdf8'}
            strokeWidth="3"
            strokeDasharray="12 16"
            opacity={0.3 - idx * 0.06}
          />
        ))}

        {/* Grounded Stage Horizon Floor (Y=1350) */}
        <path
          d="M 0 1350 Q 540 1320, 1080 1350 L 1080 1920 L 0 1920 Z"
          fill="#081124"
        />
        <path
          d="M 0 1350 Q 540 1320, 1080 1350"
          stroke="url(#ep8StageRim)"
          strokeWidth="6"
          fill="none"
        />

        {/* ── HIGHLY ACCURATE SAGITTAL ANATOMICAL HEAD & CRANIAL SYSTEM ── */}
        <g transform="translate(560, 960)">
          {/* 1. Natural, Proportionate Anatomical Head Profile (Smooth Kurzgesagt Aesthetic) */}
          <path
            d="M 20 -315
               C -60 -315, -140 -265, -170 -160
               C -185 -105, -185 -45, -170 -15
               C -165 -5, -160 10, -158 25
               C -155 45, -195 75, -212 95
               C -216 100, -214 108, -206 112
               C -196 116, -180 114, -168 122
               C -164 126, -166 135, -174 142
               C -166 148, -145 154, -135 158
               C -142 166, -158 172, -168 180
               C -176 186, -172 195, -158 202
               C -170 215, -176 235, -165 252
               C -152 268, -130 274, -105 284
               C -95 295, -90 320, -85 395
               L 105 395
               C 115 340, 130 285, 145 235
               C 160 195, 185 160, 215 130
               C 260 90, 280 10, 275 -70
               C 270 -165, 215 -255, 140 -290
               C 100 -308, 60 -315, 20 -315 Z"
            fill="#091428"
            stroke="#38bdf8"
            strokeWidth="5"
            opacity="0.95"
            filter="drop-shadow(0 15px 35px rgba(0,0,0,0.85))"
          />

          {/* 2. Cranial Bone / Calvaria Margin (Inner Skull Vault) */}
          <path
            d="M 15 -285
               C -60 -285, -125 -235, -150 -140
               C -162 -95, -162 -45, -145 -15
               C -130 15, -115 35, -105 60
               C -95 85, -60 105, -30 105
               L 35 105
               C 75 105, 110 140, 130 175
               L 142 225
               C 165 150, 220 110, 240 20
               C 245 -65, 205 -155, 135 -215
               C 95 -255, 55 -285, 15 -285 Z"
            fill="#050c18"
            stroke="rgba(56, 189, 248, 0.45)"
            strokeWidth="3.5"
            strokeDasharray="14 8"
          />

          {/* 3. Anatomical Oral Cavity & Hard Palate */}
          {/* Tongue Contour */}
          <path
            d="M -135 170 C -105 162, -75 170, -60 190 C -55 200, -70 215, -95 215 C -125 215, -140 195, -135 170 Z"
            fill="#be185d"
            opacity="0.5"
          />
          {/* Hard & Soft Palate (Roof of Mouth) */}
          <path
            d="M -152 135 C -125 130, -85 132, -60 148 C -54 154, -50 168, -52 178"
            stroke="#f472b6"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          {/* 4. ANATOMICALLY ACCURATE FROZEN CEREBRUM (Lobes & Gyri) */}
          <g transform="translate(30, -95)">
            {/* Cerebral Hemisphere Outer Boundary */}
            <path
              d="M -175 -15
                 C -200 -95, -110 -165, -20 -155
                 C 55 -160, 155 -135, 185 -55
                 C 210 20, 170 100, 95 100
                 C 45 100, 30 65, -10 60
                 C -40 55, -65 75, -95 80
                 C -140 80, -160 35, -175 -15 Z"
              fill="url(#ep8BrainIceGrad)"
              stroke="#e0f2fe"
              strokeWidth="6"
              filter="url(#ep8CoverGlow)"
            />

            {/* Anatomical Sulci & Gyri (Cortex Folds) */}
            {/* Central Sulcus */}
            <path
              d="M -10 -155 C -15 -95, -35 -40, -10 10"
              stroke="#0369a1"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
            {/* Sylvian Fissure */}
            <path
              d="M -160 10 C -110 5, -45 10, 45 -10"
              stroke="#0369a1"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
            {/* Frontal Gyri */}
            <path
              d="M -145 -60 C -105 -50, -75 -90, -45 -95"
              stroke="#0369a1"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.65"
            />
            <path
              d="M -110 -115 C -70 -125, -50 -95, -25 -100"
              stroke="#0369a1"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.65"
            />
            {/* Parietal / Occipital Gyri */}
            <path
              d="M 30 -135 C 70 -110, 110 -120, 145 -75"
              stroke="#0369a1"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.65"
            />
            <path
              d="M 45 -65 C 95 -55, 125 -25, 155 10"
              stroke="#0369a1"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.65"
            />
            {/* Temporal Gyri */}
            <path
              d="M -125 45 C -85 40, -45 45, 0 35"
              stroke="#0369a1"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.65"
            />

            {/* Geometric Vector Frost Crystals */}
            <g transform="translate(-110, -75) scale(0.85)">
              <line x1="-20" y1="0" x2="20" y2="0" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <line x1="0" y1="-20" x2="0" y2="20" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
              <line x1="-14" y1="-14" x2="14" y2="14" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              <line x1="-14" y1="14" x2="14" y2="-14" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              <circle cx="0" cy="0" r="4.5" fill="#bae6fd" />
            </g>
            <g transform="translate(95, -25) scale(0.7)">
              <line x1="-20" y1="0" x2="20" y2="0" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
              <line x1="0" y1="-20" x2="0" y2="20" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
              <line x1="-14" y1="-14" x2="14" y2="14" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
              <line x1="-14" y1="14" x2="14" y2="-14" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* 5. CEREBELLUM (Otak Kecil) */}
            <g transform="translate(100, 90)">
              <ellipse cx="0" cy="0" rx="58" ry="40" fill="#0284c7" stroke="#e0f2fe" strokeWidth="4" />
              {[-18, -9, 0, 9, 18].map((ly, idx) => (
                <path
                  key={idx}
                  d={`M ${-42 + Math.abs(ly)} ${ly} Q 0 ${ly - 4}, ${42 - Math.abs(ly)} ${ly}`}
                  stroke="#38bdf8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
              ))}
            </g>

            {/* 6. BRAINSTEM (Pons & Medulla) */}
            <path
              d="M 12 75 L 12 170 L 52 170 L 62 75 Z"
              fill="#0369a1"
              stroke="#38bdf8"
              strokeWidth="4"
            />
          </g>

          {/* ── 7. SCIENTIFIC TRIGEMINAL NERVE REFERRED PAIN PATHWAY ── */}
          {/* A. Cold Impact Thermal Shock on Hard Palate (Roof of Mouth) */}
          <circle cx="-100" cy="138" r="24" fill="#38bdf8" filter="url(#ep8CoverGlow)" />
          <circle cx="-100" cy="138" r="12" fill="#ffffff" />

          {/* B. Trigeminal Ganglion (Pons Nexus) */}
          <g transform="translate(15, 45)">
            <circle cx="0" cy="0" r="17" fill="#facc15" filter="url(#ep8CoverGlow)" />
            <circle cx="0" cy="0" r="7.5" fill="#ffffff" />
          </g>

          {/* C. Maxillary Nerve Branch V2 (Palate -> Ganglion) */}
          <path
            d="M -100 138 Q -35 105, 15 45"
            stroke="#38bdf8"
            strokeWidth="9"
            strokeDasharray="14 10"
            strokeLinecap="round"
            fill="none"
            filter="url(#ep8CoverGlow)"
          />

          {/* D. Ophthalmic Nerve Branch V1 (Ganglion -> Forehead Pain Center) */}
          <path
            d="M 15 45 L -20 -15 L 8 -40 L -55 -110 L -30 -140 L -105 -190"
            stroke="#facc15"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            filter="url(#ep8CoverGlow)"
          />
          <path
            d="M 15 45 L -20 -15 L 8 -40 L -55 -110 L -30 -140 L -105 -190"
            stroke="#ef4444"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* E. Forehead Acute Throbbing Pain Starburst (Referred Pain Site) */}
          <g transform="translate(-112, -200)">
            {/* Concentric Shockwaves */}
            <circle cx="0" cy="0" r="54" fill="none" stroke="#ef4444" strokeWidth="3" opacity="0.4" strokeDasharray="6 8" />
            <circle cx="0" cy="0" r="72" fill="none" stroke="#facc15" strokeWidth="2.5" opacity="0.25" strokeDasharray="8 10" />

            {/* Razor-Sharp 10-Point Pain Burst */}
            <polygon
              points="0,-60 16,-20 60,-16 26,12 38,52 0,28 -38,52 -26,12 -60,-16 -16,-20"
              fill="#ef4444"
              stroke="#fde047"
              strokeWidth="4.5"
              filter="url(#ep8CoverGlow)"
            />
            {/* Crisp Vector Lightning Bolt */}
            <polygon
              points="-3,-24 10,-24 1,-3 10,-3 -8,25 -1,3 -8,3"
              fill="#ffffff"
            />
          </g>
        </g>

        {/* ── GIANT FROSTY ICE CREAM CONE SHOOTING COLD BLAST DIRECTLY INTO PALATE ── */}
        <g transform="translate(195, 1195) rotate(-22)" filter="drop-shadow(0 18px 35px rgba(14, 165, 233, 0.45))">
          {/* Waffle Cone */}
          <polygon points="-62,0 62,0 0,195" fill="#d97706" stroke="#fde68a" strokeWidth="5" strokeLinejoin="round" />
          <line x1="-35" y1="35" x2="25" y2="95" stroke="#92400e" strokeWidth="4" />
          <line x1="35" y1="35" x2="-25" y2="95" stroke="#92400e" strokeWidth="4" />
          {/* Ice Cream Scoops */}
          <circle cx="-28" cy="-18" r="50" fill="#7dd3fc" stroke="#e0f2fe" strokeWidth="4" />
          <circle cx="28" cy="-18" r="50" fill="#f472b6" stroke="#fce7f3" strokeWidth="4" />
          <circle cx="0" cy="-58" r="54" fill="#bae6fd" stroke="#ffffff" strokeWidth="4.5" />
          {/* Cold Mist Blast Stream Directed Straight into Mouth & Hard Palate */}
          <path
            d="M 35 -105 Q 140 -160, 265 -105"
            stroke="#38bdf8"
            strokeWidth="8"
            strokeDasharray="14 10"
            strokeLinecap="round"
            fill="none"
            filter="url(#ep8CoverGlow)"
          />
        </g>

        {/* ── BOTTOM CHANNEL TAG (Safe at Y=1500, Clean Brand Identity) ── */}
        <g transform="translate(540, 1500)">
          <rect x="-170" y="-26" width="340" height="52" rx="26" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <text
            x="0"
            y="9"
            fontFamily="'Fredoka', sans-serif"
            fontSize="26"
            fontWeight="bold"
            fill="#e0f2fe"
            textAnchor="middle"
          >
            @tibatibapaham
          </text>
        </g>
      </svg>

      {/* ── 3. GIANT CLICKABLE HOOK TYPOGRAPHY (Top Padding Safe: Y=320 to Y=580) ── */}
      <div
        style={{
          position: 'absolute',
          top: '320px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '960px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          zIndex: 50,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '72px',
            fontWeight: 900,
            lineHeight: 1.02,
            color: '#ffffff',
            textShadow: '0 8px 0 #0f172a, 0 14px 30px rgba(0,0,0,0.8)',
            letterSpacing: '1px',
          }}
        >
          KENAPA KENA
        </div>
        <div
          style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '98px',
            fontWeight: 900,
            lineHeight: 0.96,
            color: '#38bdf8',
            textShadow: '0 10px 0 #0c4a6e, 0 18px 40px rgba(56, 189, 248, 0.55)',
            letterSpacing: '2px',
          }}
        >
          BRAIN FREEZE?!
        </div>

        {/* Editorial Sub-Pill (Clean Vector & Typography, Zero AI Slop) */}
        <div
          style={{
            marginTop: '10px',
            backgroundColor: 'rgba(15, 23, 42, 0.94)',
            border: '3.5px solid #ef4444',
            borderRadius: '999px',
            padding: '12px 42px',
            boxShadow: '0 10px 30px rgba(239, 68, 68, 0.35)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '30px',
              fontWeight: 700,
              color: '#bae6fd',
              letterSpacing: '0.5px',
            }}
          >
            ES KRIM CEPAT
          </span>
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '26px',
              fontWeight: 700,
              color: '#facc15',
            }}
          >
            ➔
          </span>
          <span
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '30px',
              fontWeight: 700,
              color: '#fecaca',
              letterSpacing: '0.5px',
            }}
          >
            KEPALA TERTUSUK!
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
