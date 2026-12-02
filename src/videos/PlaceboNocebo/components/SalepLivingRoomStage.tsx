import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';

interface SalepLivingRoomStageProps {
  /** Efek aura hangat di bahu (0..1) untuk Frame-0 action / loop */
  warmGlowIntensity?: number;
}

/**
 * Latar Ruang Keluarga Nyata (100% tanpa ParticleBackground) untuk Scene 1 & Scene 6.
 * Memastikan koordinat karakter, sofa, meja, dan botol SALEP HANGAT identik 1:1 untuk Seamless Loop.
 */
export const SalepLivingRoomStage: React.FC<SalepLivingRoomStageProps> = ({
  warmGlowIntensity = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulse = 0.85 + Math.sin((frame / fps) * Math.PI * 3.5) * 0.15;

  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0 }}
    >
      <defs>
        <linearGradient id="ep15-room-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#293548" />
        </linearGradient>
        <linearGradient id="ep15-room-floor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#452719" />
          <stop offset="100%" stopColor="#26140c" />
        </linearGradient>
        <linearGradient id="ep15-day-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="70%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>
        <radialGradient id="ep15-shoulder-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fb923c" stopOpacity={0.75 * warmGlowIntensity * pulse} />
          <stop offset="55%" stopColor="#f97316" stopOpacity={0.32 * warmGlowIntensity * pulse} />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
        <clipPath id="ep15-sofa-seat-clip">
          <rect x="0" y="0" width="1080" height="1015" />
        </clipPath>
      </defs>

      {/* Dinding & Panel Kayu Bawah */}
      <rect x="0" y="0" width="1080" height="1140" fill="url(#ep15-room-wall)" />
      <rect x="0" y="960" width="1080" height="180" fill="#1e2430" />
      <line x1="0" y1="960" x2="1080" y2="960" stroke="#475569" strokeWidth="4" />

      {/* Lantai Kayu */}
      <rect x="0" y="1140" width="1080" height="780" fill="url(#ep15-room-floor)" />
      <line x1="0" y1="1245" x2="1080" y2="1245" stroke="#311a10" strokeWidth="3" />
      <line x1="0" y1="1365" x2="1080" y2="1365" stroke="#311a10" strokeWidth="3" />

      {/* Jendela Siang Cerah di Kiri */}
      <g transform="translate(65, 420)">
        <rect x="0" y="0" width="280" height="360" rx="14" fill="#0f172a" stroke="#cbd5e1" strokeWidth="8" />
        <rect x="12" y="12" width="256" height="336" rx="8" fill="url(#ep15-day-sky)" />
        <circle cx="205" cy="82" r="34" fill="#fef08a" opacity="0.9" />
        <line x1="140" y1="12" x2="140" y2="348" stroke="#e2e8f0" strokeWidth="6" />
        <line x1="12" y1="180" x2="268" y2="180" stroke="#e2e8f0" strokeWidth="6" />
        <polygon points="12,348 268,348 430,720 -40,720" fill="#fef08a" opacity="0.06" />
      </g>

      {/* Rak Dinding & Jam Dinding di Kanan */}
      <g transform="translate(765, 445)">
        <circle cx="130" cy="65" r="56" fill="#f8fafc" stroke="#334155" strokeWidth="8" />
        <line x1="130" y1="65" x2="130" y2="34" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
        <line x1="130" y1="65" x2="156" y2="75" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <circle cx="130" cy="65" r="5" fill="#0f172a" />
        {/* Rak Kecil */}
        <rect x="0" y="190" width="245" height="16" rx="6" fill="#78350f" />
        <rect x="28" y="135" width="32" height="55" rx="4" fill="#38bdf8" />
        <rect x="66" y="145" width="26" height="45" rx="4" fill="#f59e0b" />
        {/* Tanaman Hias */}
        <path d="M 165 190 L 175 152 L 210 152 L 220 190 Z" fill="#b45309" />
        <ellipse cx="182" cy="138" rx="14" ry="22" fill="#22c55e" transform="rotate(-18 182 138)" />
        <ellipse cx="204" cy="136" rx="14" ry="22" fill="#16a34a" transform="rotate(18 204 136)" />
      </g>

      {/* Sofa Ruang Keluarga (Belakang Karakter) */}
      <g transform="translate(155, 815)">
        <rect x="0" y="0" width="520" height="230" rx="34" fill="#334155" stroke="#1e293b" strokeWidth="6" />
        <rect x="25" y="135" width="470" height="80" rx="20" fill="#475569" />
        <rect x="-22" y="95" width="58" height="165" rx="18" fill="#1e293b" />
        <rect x="484" y="95" width="58" height="165" rx="18" fill="#1e293b" />
      </g>

      {/* MainCharacter Duduk di Sofa */}
      <g clipPath="url(#ep15-sofa-seat-clip)">
        <g transform="translate(390, 965)">
          <MainCharacter mood="shocked" scale={1.22} />
        </g>
      </g>

      {/* Kaki Duduk & Sepatu di Lantai (Sol Sepatu Y = 1190, aman jauh di atas ViralCaptions) */}
      <g>
        <ellipse cx="405" cy="1192" rx="125" ry="16" fill="#020617" opacity="0.55" />
        <rect x="330" y="998" width="125" height="36" rx="14" fill="#1e293b" />
        <rect x="338" y="1020" width="32" height="145" rx="12" fill="#1e293b" />
        <rect x="412" y="1020" width="32" height="145" rx="12" fill="#1e293b" />
        <rect x="326" y="1156" width="56" height="28" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
        <rect x="404" y="1156" width="56" height="28" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
      </g>

      {/* Efek Aura Hangat Salep di Bahu Kanan Karakter */}
      <circle cx="465" cy="835" r="88" fill="url(#ep15-shoulder-warm)" />
      <path
        d="M 442 798 Q 465 776 488 798"
        fill="none"
        stroke="#fb923c"
        strokeWidth="5"
        strokeLinecap="round"
        opacity={0.85 * warmGlowIntensity * pulse}
      />
      <path
        d="M 432 780 Q 465 752 498 780"
        fill="none"
        stroke="#fde047"
        strokeWidth="4"
        strokeLinecap="round"
        opacity={0.7 * warmGlowIntensity * pulse}
      />

      {/* Meja Kopi Depan & Botol Salep Hangat + Kotak P3K */}
      <g transform="translate(555, 1015)">
        <ellipse cx="185" cy="180" rx="185" ry="18" fill="#020617" opacity="0.55" />
        {/* Kaki Meja */}
        <rect x="36" y="34" width="20" height="140" rx="6" fill="#451a03" />
        <rect x="314" y="34" width="20" height="140" rx="6" fill="#451a03" />
        {/* Daun Meja */}
        <rect x="0" y="0" width="370" height="38" rx="14" fill="#92400e" stroke="#451a03" strokeWidth="5" />

        {/* Kotak P3K */}
        <g transform="translate(215, -72)">
          <rect x="0" y="0" width="118" height="74" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="4" />
          <rect x="48" y="16" width="22" height="42" rx="4" fill="#ef4444" />
          <rect x="38" y="26" width="42" height="22" rx="4" fill="#ef4444" />
        </g>

        {/* Botol / Tube SALEP HANGAT Besar & Terbaca */}
        <g transform="translate(42, -118)">
          <rect x="30" y="0" width="46" height="20" rx="5" fill="#ef4444" stroke="#991b1b" strokeWidth="3" />
          <rect x="10" y="18" width="86" height="100" rx="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="4" />
          <rect x="16" y="42" width="74" height="54" rx="8" fill="#ea580c" />
          <text x="53" y="66" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="900" fontFamily="'Fredoka', sans-serif">
            SALEP
          </text>
          <text x="53" y="86" textAnchor="middle" fill="#fef08a" fontSize="14" fontWeight="800" fontFamily="'Fredoka', sans-serif">
            HANGAT
          </text>
        </g>
      </g>
    </svg>
  );
};
