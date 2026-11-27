import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 3: Diagnosis Medis Keren — Sphenopalatine Ganglioneuralgia
 * Anatomi: Siluet profil kepala manusia akurat dan jelas (Kurzgesagt aesthetic).
 * Titik ganglion emas di atap mulut menjalar ke dahi dengan pemindaian laser sci-fi.
 */
export const Scene3_MedicalIdentity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Scanning laser cycle (sweeping from Y=360 to Y=1060)
  const scanY = interpolate(Math.sin(frame * 0.08), [-1, 1], [380, 1060]);

  // Pulsing golden ganglion cluster
  const ganglionPulse = Math.sin(frame * 0.22) * 6;
  const zapFlicker = interpolate(Math.sin(frame * 0.4), [-1, 1], [0.85, 1.15]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. ACTIVE INDIGO CYBER PARTICLES ── */}
      <ParticleBackground theme="indigo" transparentBg={false} />

      {/* ── 2. TOP HEADER STAMP (100% 1 Baris Saja) ── */}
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
            border: '4px solid #818cf8',
            borderRadius: '999px',
            padding: '14px 50px',
            boxShadow: '0 12px 30px rgba(129, 140, 248, 0.45)',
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
              color: '#818cf8',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            DIAGNOSIS MEDIS RESMI 🩺
          </span>
        </div>
      </div>

      {/* ── 3. FULL-SCREEN HOLOGRAPHIC X-RAY SCANNER ── */}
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
          {/* Laser Glow Filter */}
          <filter id="hologramGlowEp3" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Golden Cluster Glow */}
          <radialGradient id="ganglionGradEp3">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
            <stop offset="40%" stopColor="#facc15" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ca8a04" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── ACCURATE ANATOMICAL HUMAN HEAD PROFILE (Center X=500, Y=700) ── */}
        <g
          transform={`translate(480, 690) scale(${enterSpring})`}
          filter="drop-shadow(0 20px 45px rgba(99, 102, 241, 0.45))"
        >
          {/* Outer Head Silhouette with Clear Facial Features: Nose, Lips, Chin, Cranium */}
          <path
            d="
              M -110 270 
              C -160 210 -210 140 -220 30 
              C -230 -80 -190 -220 -80 -290 
              C -20 -330 90 -330 170 -250 
              C 215 -205 225 -130 215 -70 
              C 210 -55 198 -45 198 -35 
              C 208 -30 260 -5 260 15 
              C 260 25 210 35 205 45 
              C 218 52 228 62 220 75 
              C 210 82 200 80 198 88 
              C 208 94 218 105 210 130 
              C 200 160 160 190 110 200 
              C 60 210 -10 195 -30 155 
              L 70 270 Z
            "
            fill="rgba(30, 27, 75, 0.85)"
            stroke="#6366f1"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* Cranial Brain Interior (Glow in skull cavity) */}
          <path
            d="
              M -140 -60 
              C -150 -180 -70 -260 60 -260 
              C 160 -260 200 -160 180 -60 
              C 160 10 110 40 50 40 
              C 0 40 -60 20 -100 -10 
              C -130 -30 -140 -45 -140 -60 Z
            "
            fill="rgba(99, 102, 241, 0.3)"
            stroke="#818cf8"
            strokeWidth="3"
            strokeDasharray="8 6"
          />

          {/* Brain Creases / Folds */}
          <path d="M -90 -120 Q 20 -180 120 -100" stroke="#c7d2fe" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.6" />
          <path d="M -50 -50 Q 40 -110 100 -30" stroke="#c7d2fe" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.6" />

          {/* Roof of the Mouth (Hard Palate) */}
          <path
            d="M 60 70 Q 130 65 190 75"
            stroke="#38bdf8"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          {/* Label Palate */}
          <text x="135" y="45" fill="#38bdf8" fontSize="20" fontFamily="Fredoka" fontWeight="bold" textAnchor="middle">
            Langit Mulut (Palatum)
          </text>

          {/* Neural Pathway Cable: From Ganglion to Forehead */}
          <path
            d="M 70 65 C 80 -20 120 -100 175 -160"
            stroke="#facc15"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray="10 6"
            fill="none"
            filter="url(#hologramGlowEp3)"
          />

          {/* SPHENOPALATINE GANGLION (Golden Radiant Cluster at x=70, y=65) */}
          <g transform={`translate(70, 65) scale(${zapFlicker})`}>
            <circle cx="0" cy="0" r={36 + ganglionPulse} fill="url(#ganglionGradEp3)" />
            <circle cx="0" cy="0" r="16" fill="#fef08a" filter="url(#hologramGlowEp3)" />
            <circle cx="0" cy="0" r="7" fill="#ffffff" />

            {/* Target Reticle Crosshairs */}
            <circle cx="0" cy="0" r="44" stroke="#facc15" strokeWidth="2.5" strokeDasharray="8 4" fill="none" />
            <line x1="-54" y1="0" x2="-22" y2="0" stroke="#facc15" strokeWidth="2.5" />
            <line x1="22" y1="0" x2="54" y2="0" stroke="#facc15" strokeWidth="2.5" />
            <line x1="0" y1="-54" x2="0" y2="-22" stroke="#facc15" strokeWidth="2.5" />
            <line x1="0" y1="22" x2="0" y2="54" stroke="#facc15" strokeWidth="2.5" />
          </g>

          {/* Ganglion Callout Indicator */}
          <g transform="translate(-80, 100)">
            <line x1="140" y1="-30" x2="30" y2="0" stroke="#facc15" strokeWidth="2.5" />
            <rect x="-160" y="-22" width="200" height="44" rx="14" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
            <text x="-60" y="7" fill="#facc15" fontSize="18" fontFamily="Fredoka" fontWeight="bold" textAnchor="middle">
              Ganglion Sphenopalatine
            </text>
          </g>

          {/* Forehead Pain Receptor Ending (x=175, y=-160) */}
          <g transform="translate(175, -160)">
            <circle cx="0" cy="0" r="28" fill="rgba(244, 63, 94, 0.4)" filter="url(#hologramGlowEp3)" />
            <circle cx="0" cy="0" r="12" fill="#f43f5e" />
            {/* Callout box to the right */}
            <g transform="translate(45, -5)">
              <rect x="0" y="-22" width="220" height="44" rx="14" fill="#0f172a" stroke="#f43f5e" strokeWidth="2.5" />
              <text x="110" y="7" fill="#fda4af" fontSize="18" fontFamily="Fredoka" fontWeight="bold" textAnchor="middle">
                ⚡ Alarm Nyeri Dahi!
              </text>
            </g>
          </g>
        </g>

        {/* ── HORIZONTAL SCANNING LASER BEAM ── */}
        <g transform={`translate(0, ${scanY})`}>
          <line x1="100" y1="0" x2="980" y2="0" stroke="#38bdf8" strokeWidth="3" opacity="0.9" filter="url(#hologramGlowEp3)" />
          <polygon points="90,-8 100,0 90,8" fill="#38bdf8" />
          <polygon points="990,-8 980,0 990,8" fill="#38bdf8" />
          <text x="120" y="-12" fill="#38bdf8" fontSize="15" fontFamily="Plus Jakarta Sans" fontWeight="bold" letterSpacing="2">
            BIO-METRIC SCAN • NERVUS TRIGEMINALIS
          </text>
        </g>

        {/* ── FLOATING HEADLINE: SCI-FI SCIENTIFIC IDENTITY (Bottom Zone Y=1070 - 1200) ── */}
        <g transform={`translate(540, 1140) scale(${enterSpring})`}>
          <rect
            x="-460"
            y="-52"
            width="920"
            height="104"
            rx="26"
            fill="#0f172a"
            stroke="#facc15"
            strokeWidth="4"
            filter="drop-shadow(0 14px 35px rgba(250, 204, 21, 0.4))"
          />
          <text
            x="0"
            y="-10"
            fontFamily="Fredoka"
            fontSize="32"
            fontWeight="bold"
            fill="#facc15"
            textAnchor="middle"
            letterSpacing="1px"
          >
            SPHENOPALATINE GANGLIONEURALGIA
          </text>
          <text
            x="0"
            y="28"
            fontFamily="Plus Jakarta Sans"
            fontSize="21"
            fontWeight="bold"
            fill="#e2e8f0"
            textAnchor="middle"
          >
            Simpul Saraf Langit Mulut Korslet Memicu Nyeri Dahi! ⚡
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
