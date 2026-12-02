import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 1: Hook — Ilmu Dikit Sok Tahu?! (0.0s - 3.5s | 105 frames)
 * Kafe diskusi sore nyata (tanpa ParticleBackground):
 * MainCharacter (kiri, eureka) dan temannya (kanan, MainCharacter flipX confused)
 * sama-sama duduk di kursi kayu kafe berhadapan di meja bundar dengan 2 es kopi.
 */
export const Scene1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headlineSpring = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 200 },
  });
  const scaleX = interpolate(headlineSpring, [0, 0.65, 1], [1.1, 0.97, 1.0]);
  const scaleY = interpolate(headlineSpring, [0, 0.65, 1], [0.9, 1.03, 1.0]);

  const badgeFloat = Math.sin((frame / fps) * Math.PI * 2.5) * 6;

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={141}>
      <AbsoluteFill style={{ backgroundColor: '#1f1826' }}>
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <linearGradient id="ep14-cafe-wall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#261d30" />
              <stop offset="100%" stopColor="#32263d" />
            </linearGradient>
            <linearGradient id="ep14-cafe-floor" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b2314" />
              <stop offset="100%" stopColor="#1e1109" />
            </linearGradient>
            <linearGradient id="ep14-cafe-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#312e81" />
              <stop offset="60%" stopColor="#9a3412" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <radialGradient id="ep14-pendant-glow" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#261d30" stopOpacity="0" />
            </radialGradient>
            {/* Clip-path agar tubuh karakter duduk rapi di atas dudukan kursi (Y <= 1022) */}
            <clipPath id="ep14-seated-clip">
              <rect x="0" y="0" width="1080" height="1022" />
            </clipPath>
          </defs>

          {/* === REAL CAFE ENVIRONMENT === */}
          <rect x="0" y="0" width="1080" height="1170" fill="url(#ep14-cafe-wall)" />
          <rect x="0" y="960" width="1080" height="210" fill="#2d1b12" />
          <line x1="0" y1="960" x2="1080" y2="960" stroke="#5c3a28" strokeWidth="5" />

          <rect x="0" y="1170" width="1080" height="750" fill="url(#ep14-cafe-floor)" />
          <line x1="0" y1="1275" x2="1080" y2="1275" stroke="#24140b" strokeWidth="3" />
          <line x1="0" y1="1395" x2="1080" y2="1395" stroke="#24140b" strokeWidth="3" />

          {/* Jendela Besar Kafe di Kiri */}
          <g transform="translate(55, 430)">
            <rect x="0" y="0" width="320" height="390" rx="14" fill="#1c1917" stroke="#57534e" strokeWidth="8" />
            <rect x="14" y="14" width="292" height="362" rx="8" fill="url(#ep14-cafe-sky)" />
            <line x1="160" y1="14" x2="160" y2="376" stroke="#44403c" strokeWidth="7" />
            <line x1="14" y1="195" x2="306" y2="195" stroke="#44403c" strokeWidth="7" />
            <polygon points="14,376 306,376 470,740 -50,740" fill="#fb923c" opacity="0.06" />
          </g>

          {/* Lampu Gantung Kafe */}
          <g transform="translate(540, 390)">
            <circle cx="0" cy="80" r="240" fill="url(#ep14-pendant-glow)" />
            <line x1="0" y1="-390" x2="0" y2="0" stroke="#78716c" strokeWidth="4" />
            <path d="M -52 38 L 52 38 L 32 0 L -32 0 Z" fill="#f59e0b" stroke="#fbbf24" strokeWidth="3" />
            <ellipse cx="0" cy="40" rx="18" ry="8" fill="#fef08a" />
          </g>

          {/* Papan Menu Kafe */}
          <g transform="translate(765, 430)">
            <rect x="0" y="0" width="245" height="270" rx="12" fill="#0f172a" stroke="#78350f" strokeWidth="10" />
            <text x="122" y="54" textAnchor="middle" fill="#fde047" fontSize="26" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              MENU KAFE
            </text>
            <line x1="30" y1="74" x2="215" y2="74" stroke="#475569" strokeWidth="3" />
            <line x1="35" y1="112" x2="175" y2="112" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
            <line x1="35" y1="156" x2="195" y2="156" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
            <line x1="35" y1="200" x2="155" y2="200" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
          </g>

          {/* === KURSI KAYU KIRI & KANAN (SANDARAN BELAKANG) === */}
          {/* Sandaran Kursi Kiri */}
          <rect x="200" y="805" width="26" height="225" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="3" />
          {/* Sandaran Kursi Kanan */}
          <rect x="854" y="805" width="26" height="225" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="3" />

          {/* === KEDUA KARAKTER DUDUK (MENGGUNAKAN MAINCHARACTER) === */}
          <g clipPath="url(#ep14-seated-clip)">
            {/* MainCharacter Kiri (Eureka, Percaya Diri) */}
            <g transform="translate(295, 985)">
              <MainCharacter mood="eureka" scale={1.15} />
            </g>
            {/* Teman Kanan (Wajah, Rambut Spiky Cokelat, Kacamata, & Baju Hijau Berbeda) */}
            <g transform="translate(785, 985)">
              <MainCharacter mood="confused" scale={1.15} flipX shirtColor="emerald" hairStyle="spiky" glasses />
            </g>
          </g>

          {/* Kaki Duduk & Sepatu Karakter Kiri */}
          <g>
            <ellipse cx="325" cy="1192" rx="115" ry="16" fill="#020617" opacity="0.55" />
            {/* Paha duduk mengarah ke kanan */}
            <rect x="255" y="1000" width="128" height="34" rx="14" fill="#1e293b" />
            {/* Betis turun ke lantai */}
            <rect x="352" y="1012" width="32" height="155" rx="12" fill="#0f172a" />
            {/* Sepatu menghadap kanan */}
            <path d="M 348 1175 L 408 1175 C 416 1175 414 1160 398 1160 L 352 1160 Z" fill="#0369a1" />
            <rect x="348" y="1172" width="64" height="9" rx="4" fill="#ffffff" />
          </g>

          {/* Kaki Duduk & Sepatu Teman Kanan */}
          <g>
            <ellipse cx="755" cy="1192" rx="115" ry="16" fill="#020617" opacity="0.55" />
            {/* Paha duduk mengarah ke kiri */}
            <rect x="697" y="1000" width="128" height="34" rx="14" fill="#1e293b" />
            {/* Betis turun ke lantai */}
            <rect x="696" y="1012" width="32" height="155" rx="12" fill="#0f172a" />
            {/* Sepatu menghadap kiri */}
            <path d="M 672 1175 L 732 1175 L 728 1160 L 682 1160 C 666 1160 664 1175 672 1175 Z" fill="#047857" />
            <rect x="668" y="1172" width="64" height="9" rx="4" fill="#ffffff" />
          </g>

          {/* Dudukan & Kaki Kursi Kayu Kiri */}
          <rect x="195" y="1022" width="165" height="22" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          <rect x="208" y="1044" width="18" height="145" rx="4" fill="#451a03" />
          <rect x="328" y="1044" width="18" height="145" rx="4" fill="#451a03" />

          {/* Dudukan & Kaki Kursi Kayu Kanan */}
          <rect x="720" y="1022" width="165" height="22" rx="8" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          <rect x="734" y="1044" width="18" height="145" rx="4" fill="#451a03" />
          <rect x="854" y="1044" width="18" height="145" rx="4" fill="#451a03" />

          {/* Meja Bundar Kafe + 2 Gelas Es Kopi di Tengah */}
          <g transform="translate(540, 965)">
            <rect x="-12" y="14" width="24" height="205" fill="#451a03" />
            <ellipse cx="0" cy="222" rx="78" ry="16" fill="#291408" />
            <rect x="-145" y="0" width="290" height="20" rx="10" fill="#92400e" stroke="#b45309" strokeWidth="3" />
            <polygon points="-88,-48 -56,-48 -61,0 -83,0" fill="#d97706" stroke="#fef3c7" strokeWidth="2.5" />
            <line x1="-66" y1="-48" x2="-56" y2="-70" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
            <polygon points="56,-48 88,-48 83,0 61,0" fill="#d97706" stroke="#fef3c7" strokeWidth="2.5" />
            <line x1="66" y1="-48" x2="76" y2="-70" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
          </g>

          {/* Tanda Tanya di Atas Teman Kanan */}
          <g transform={`translate(715, ${680 - badgeFloat * 0.5})`}>
            <circle cx="0" cy="0" r="26" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" />
            <text x="0" y="10" textAnchor="middle" fill="#e2e8f0" fontSize="30" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              ?
            </text>
          </g>

          {/* Balon Grafik Kepercayaan Diri 100% di Atas Karakter Kiri */}
          <g transform={`translate(545, ${595 + badgeFloat})`}>
            <rect x="-135" y="-44" width="270" height="88" rx="44" fill="#0f172a" fillOpacity="0.9" stroke="#facc15" strokeWidth="3.5" />
            <text x="0" y="12" textAnchor="middle" fill="#fde047" fontSize="30" fontWeight="900" fontFamily="'Fredoka', sans-serif">
              PAHAM 100%!
            </text>
          </g>
        </svg>

        {/* Hook Headline */}
        <div
          style={{
            position: 'absolute',
            top: 235,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${scaleX}, ${scaleY})`,
          }}
        >
          <div
            style={{
              fontFamily: "'Fredoka', sans-serif",
              fontWeight: 900,
              fontSize: 74,
              color: '#ffffff',
              textAlign: 'center',
              lineHeight: 1.08,
              textShadow: '0 6px 24px rgba(2, 6, 23, 0.9)',
            }}
          >
            ILMU DIKIT <span style={{ color: '#facc15' }}>SOK TAHU?!</span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
