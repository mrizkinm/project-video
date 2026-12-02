import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 4: Jalur B — Efek Nocebo (Plot Twist)
 * Metafora kamar malam gelap dengan cahaya layar HP memicu kecemasan & hormon KORTISOL.
 */
export const Scene4_NoceboEffect: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 190 },
  });
  const headerScale = interpolate(headerSpring, [0, 1], [0.85, 1]);

  const cortisolHeight = interpolate(frame, [45, 165], [35, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const screenFlicker = 0.78 + Math.sin((frame / fps) * Math.PI * 6) * 0.22;

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={238}>
      <AbsoluteFill style={{ backgroundColor: '#110b14' }}>
        <ParticleBackground theme="rose" />

        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="ep15-phone-glow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#f87171" stopOpacity={0.35 * screenFlicker} />
              <stop offset="100%" stopColor="#110b14" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Latar Kamar Malam Gelap: Jendela Malam + Lantai */}
          <g transform="translate(80, 400)" opacity="0.55">
            <rect x="0" y="0" width="230" height="290" rx="12" fill="#090d16" stroke="#334155" strokeWidth="7" />
            <circle cx="170" cy="70" r="24" fill="#e2e8f0" opacity="0.7" />
            <line x1="115" y1="0" x2="115" y2="290" stroke="#334155" strokeWidth="5" />
          </g>

          <rect x="0" y="1140" width="1080" height="780" fill="#18101c" />
          <line x1="0" y1="1140" x2="1080" y2="1140" stroke="#ef4444" strokeWidth="3" opacity="0.4" />

          {/* MainCharacter Kiri (Cemas Memegang HP di Malam Hari) */}
          <circle cx="385" cy="780" r="210" fill="url(#ep15-phone-glow)" />
          <g transform="translate(310, 945)">
            <ellipse cx="0" cy="220" rx="115" ry="18" fill="#020617" opacity="0.65" />
            <MainCharacter mood="confused" scale={1.24} />
          </g>

          {/* Layar HP Menyala Merah (Artikel Gejala Sakit) */}
          <g transform="translate(465, 735)">
            <rect x="0" y="0" width="150" height="235" rx="22" fill="#0f172a" stroke="#ef4444" strokeWidth="5" />
            <rect x="14" y="22" width="122" height="190" rx="12" fill="#450a0a" />
            <text x="75" y="76" textAnchor="middle" fill="#fecaca" fontSize="22" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              GEJALA
            </text>
            <text x="75" y="106" textAnchor="middle" fill="#fca5a5" fontSize="22" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              BAHAYA!
            </text>
            <line x1="28" y1="138" x2="122" y2="138" stroke="#f87171" strokeWidth="6" strokeLinecap="round" />
            <line x1="28" y1="164" x2="108" y2="164" stroke="#f87171" strokeWidth="6" strokeLinecap="round" />
          </g>

          {/* Meteran Hormon Stres KORTISOL di Kanan */}
          <g transform="translate(715, 650)">
            <rect x="0" y="0" width="245" height="420" rx="28" fill="#1e1b2e" stroke="#ef4444" strokeWidth="4" />
            <text x="122" y="56" textAnchor="middle" fill="#fca5a5" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              KORTISOL
            </text>
            {/* Track Bar */}
            <rect x="85" y="90" width="74" height="240" rx="16" fill="#0f172a" stroke="#475569" strokeWidth="3" />
            {/* Bar Naik */}
            <rect
              x="93"
              y={322 - cortisolHeight}
              width="58"
              height={cortisolHeight}
              rx="10"
              fill="#ef4444"
            />
            <text x="122" y="382" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              STRES NAIK
            </text>
          </g>

          {/* Pita Informasi Bawah (Aman di Y=1210) */}
          <g transform="translate(150, 1210)">
            <rect x="0" y="0" width="780" height="74" rx="37" fill="#1e1b2e" stroke="#ef4444" strokeWidth="4" />
            <text x="390" y="47" textAnchor="middle" fill="#fecaca" fontSize="28" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              PIKIRAN CEMAS = SAKIT BENERAN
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
            transform: `scale(${headerScale})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#dc2626',
              borderRadius: 999,
              padding: '14px 54px',
              border: '3px solid #fca5a5',
              boxShadow: '0 10px 30px rgba(239, 68, 68, 0.38)',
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
              EFEK NOCEBO
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
