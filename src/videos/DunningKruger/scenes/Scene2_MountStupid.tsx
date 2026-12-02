import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 2: Kurva Mount Stupid — Pegunungan Berkabut Nyata (3.5s - 9.0s | 165 frames)
 * Tanpa ParticleBackground: Bukit & pegunungan nyata di bawah langit senja berkabut.
 * MainCharacter berdiri bangga di puncak bukit kecil pertama ("MERASA AHLI"),
 * tanpa sadar di balik kabut belakang menjulang gunung yang jauh lebih tinggi.
 */
export const Scene2_MountStupid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const curveDraw = interpolate(frame, [8, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flagDrop = spring({ frame: frame - 46, fps, config: { damping: 9, stiffness: 185 } });
  const labelSpring = spring({ frame: frame - 72, fps, config: { damping: 12, stiffness: 160 } });
  const flagY = interpolate(flagDrop, [0, 1], [-110, 0]);
  const mistDrift = Math.sin((frame / fps) * Math.PI * 1.2) * 18;

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={213}>
      <AbsoluteFill style={{ backgroundColor: '#0b1120' }}>
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <linearGradient id="ep14-mtn-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#7c2d12" />
            </linearGradient>
            <radialGradient id="ep14-peak-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#facc15" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ep14-mist-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* === REAL MOUNTAIN & VALLEY ENVIRONMENT === */}
          <rect x="0" y="0" width="1080" height="1060" fill="url(#ep14-mtn-sky)" />
          <rect x="0" y="1060" width="1080" height="860" fill="#070b14" />

          {/* Bintang Malam Halus */}
          {[
            [150, 220], [340, 175], [620, 210], [880, 165], [960, 290], [210, 340],
          ].map(([sx, sy], idx) => (
            <circle key={idx} cx={sx} cy={sy} r={idx % 2 === 0 ? 3.5 : 2.5} fill="#fde68a" opacity="0.55" />
          ))}

          {/* Gunung Raksasa Sebenarnya di Balik Kabut Kanan */}
          <polygon points="560,1060 910,270 1160,1060" fill="#172033" />
          <polygon points="815,485 910,270 1005,485 950,455 910,490 865,455" fill="#e2e8f0" opacity="0.25" />

          {/* Lapisan Kabut Tengah */}
          <g transform={`translate(${mistDrift}, 0)`}>
            <ellipse cx="560" cy="790" rx="540" ry="75" fill="url(#ep14-mist-grad)" />
            <ellipse cx="780" cy="650" rx="340" ry="55" fill="url(#ep14-mist-grad)" />
          </g>

          {/* Glow di Puncak Pertama (Mount Stupid) */}
          <circle cx="315" cy="560" r="190" fill="url(#ep14-peak-glow)" />

          {/* Siluet Bukit & Lembah Depan Mengikuti Kurva Dunning-Kruger */}
          <path
            d="M 0 1060 L 0 985 C 120 960 220 555 315 555 C 405 555 445 925 570 925 C 710 925 815 695 960 615 L 1080 560 L 1080 1060 Z"
            fill="#1e293b"
          />

          {/* Garis Rim Cahaya Emas Sepanjang Punggungan Kurva */}
          <path
            d="M 40 975 C 145 950 225 555 315 555 C 405 555 445 925 570 925 C 710 925 815 695 955 618"
            fill="none"
            stroke="#facc15"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="1350"
            strokeDashoffset={1350 * (1 - curveDraw)}
          />

          {/* Pohon Pinus Kecil di Lereng Bukit */}
          <g fill="#0f172a">
            <polygon points="120,930 102,975 138,975" />
            <polygon points="165,860 148,910 182,910" />
            <polygon points="645,875 628,925 662,925" />
          </g>

          {/* MainCharacter Kecil Berdiri Bangga di Puncak Mount Stupid */}
          <g transform="translate(278, 465)">
            <MainCharacter mood="eureka" scale={0.46} />
          </g>

          {/* Bendera di Puncak Pertama */}
          <g transform={`translate(345, ${555 + flagY})`} opacity={flagDrop}>
            <line x1="0" y1="0" x2="0" y2="-115" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
            <polygon points="3,-115 165,-85 3,-55" fill="#ef4444" />
            <text x="80" y="-77" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              MERASA AHLI
            </text>
          </g>

          {/* Label Ringkas */}
          <g transform={`translate(540, 1135) scale(${labelSpring})`} opacity={labelSpring}>
            <rect x="-270" y="-42" width="540" height="84" rx="42" fill="#0f172a" fillOpacity="0.92" stroke="#facc15" strokeWidth="3" />
            <text x="0" y="13" textAnchor="middle" fill="#fde047" fontSize="36" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              DUNNING-KRUGER EFFECT
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    </CameraRig>
  );
};
