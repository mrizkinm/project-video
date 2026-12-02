import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 2: Jalur A — Efek Placebo
 * Metafora ruang lab farmasi moody dark dengan kapsul/salep bercahaya cyan PLACEBO.
 */
export const Scene2_PlaceboEffect: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerDrop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const headerY = interpolate(headerDrop, [0, 1], [-80, 0]);

  const signalProgress = interpolate(frame, [20, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dashOffset = interpolate(signalProgress, [0, 1], [420, 0]);
  const glowPulse = 0.8 + Math.sin((frame / fps) * Math.PI * 3) * 0.2;

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={197}>
      <AbsoluteFill style={{ backgroundColor: '#0b1120' }}>
        {/* Lapisan atmosfer tipis di belakang ruang lab moody dark */}
        <ParticleBackground theme="cyber" />

        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <radialGradient id="ep15-placebo-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.38 * glowPulse} />
              <stop offset="100%" stopColor="#0b1120" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Rak Lab Farmasi Siluet Gelap di Latar */}
          <g opacity="0.45">
            <rect x="70" y="340" width="940" height="16" rx="6" fill="#1e293b" />
            <rect x="115" y="255" width="52" height="85" rx="8" fill="#1e293b" />
            <rect x="185" y="275" width="44" height="65" rx="8" fill="#1e293b" />
            <rect x="820" y="260" width="58" height="80" rx="8" fill="#1e293b" />
            <rect x="895" y="280" width="46" height="60" rx="8" fill="#1e293b" />
            <rect x="70" y="530" width="940" height="16" rx="6" fill="#1e293b" />
          </g>

          {/* Lantai Panggung Lab */}
          <rect x="0" y="1140" width="1080" height="780" fill="#0f172a" />
          <line x1="0" y1="1140" x2="1080" y2="1140" stroke="#38bdf8" strokeWidth="3" opacity="0.45" />

          {/* Meja Lab Kiri + Botol Salep Bercahaya PLACEBO */}
          <g transform="translate(100, 910)">
            <ellipse cx="165" cy="240" rx="165" ry="18" fill="#020617" opacity="0.65" />
            <rect x="0" y="55" width="330" height="28" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
            <rect x="35" y="83" width="22" height="150" rx="6" fill="#1e293b" />
            <rect x="273" y="83" width="22" height="150" rx="6" fill="#1e293b" />

            {/* Aura Cyan */}
            <circle cx="165" cy="-25" r="145" fill="url(#ep15-placebo-glow)" />

            {/* Botol PLACEBO */}
            <rect x="130" y="-110" width="70" height="26" rx="6" fill="#0284c7" />
            <rect x="102" y="-86" width="126" height="142" rx="18" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
            <rect x="114" y="-52" width="102" height="74" rx="10" fill="#0284c7" />
            <text x="165" y="-8" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              PLACEBO
            </text>
          </g>

          {/* Garis Sinyal Mengalir dari Botol Placebo ke Kepala MainCharacter */}
          <path
            d="M 330 855 C 470 720, 560 640, 680 655"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="420"
            strokeDashoffset={dashOffset}
          />

          {/* MainCharacter Kanan (Lega & Tersenyum) */}
          <g transform="translate(760, 945)">
            <ellipse cx="0" cy="220" rx="115" ry="18" fill="#020617" opacity="0.6" />
            <MainCharacter mood="happy" scale={1.25} flipX />
          </g>

          {/* Pita Informasi Bawah (Aman di Y=1210..1285, di bawah sepatu karakter Y<=1165, di atas ViralCaptions Y~1380) */}
          <g transform="translate(150, 1210)">
            <rect x="0" y="0" width="780" height="74" rx="37" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
            <text x="390" y="47" textAnchor="middle" fill="#e0f2fe" fontSize="28" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              KEYAKINAN POSITIF = RESPONS NYATA
            </text>
          </g>
        </svg>

        {/* Header Atas */}
        <div
          style={{
            position: 'absolute',
            top: 230,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            transform: `translateY(${headerY}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: '#0284c7',
              borderRadius: 999,
              padding: '14px 54px',
              border: '3px solid #7dd3fc',
              boxShadow: '0 10px 30px rgba(56, 189, 248, 0.35)',
            }}
          >
            <span
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 42,
                fontWeight: 900,
                color: '#ffffff',
                letterSpacing: 1.5,
              }}
            >
              EFEK PLACEBO
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
