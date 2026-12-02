import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';

/**
 * Latar Trotoar & Taman Kota Sore Nyata (100% tanpa ParticleBackground) untuk Scene 1 & Scene 5.
 * Suasana sore ramai & hidup (kedai kopi jalanan, pejalan kaki latar, lampu jalan, semak bunga, kucing taman).
 * Koordinat identik 1:1 untuk Seamless Loop.
 */
export const ParkSidewalkStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const echoShift = Math.sin((frame / fps) * Math.PI * 3) * 6;
  const passerbyWalk = (frame * 1.4) % 120;

  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0 }}
    >
      <defs>
        <linearGradient id="ep16-afternoon-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="52%" stopColor="#2563eb" />
          <stop offset="82%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fdba74" />
        </linearGradient>
        <linearGradient id="ep16-sidewalk" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <radialGradient id="ep16-lamp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Langit Sore + Awan Hangat + Burung */}
      <rect x="0" y="0" width="1080" height="1130" fill="url(#ep16-afternoon-sky)" />
      <g opacity="0.22" fill="#fef3c7">
        <ellipse cx="185" cy="490" rx="115" ry="26" />
        <ellipse cx="235" cy="475" rx="70" ry="22" />
        <ellipse cx="835" cy="445" rx="125" ry="24" />
      </g>
      {/* Burung Kecil di Kejauhan */}
      <g fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" opacity="0.45">
        <path d="M 620 475 Q 630 465 640 475 Q 650 465 660 475" />
        <path d="M 675 495 Q 683 487 691 495 Q 699 487 707 495" />
      </g>

      {/* Siluet Gedung Kota & Jendela Bercahaya */}
      <g opacity="0.38" fill="#0f172a">
        <rect x="30" y="680" width="130" height="450" rx="6" />
        <rect x="175" y="750" width="105" height="380" rx="6" />
        <rect x="520" y="725" width="115" height="405" rx="6" />
        <rect x="940" y="710" width="120" height="420" rx="6" />
      </g>
      <g fill="#fde047" opacity="0.35">
        <rect x="52" y="710" width="18" height="22" rx="3" />
        <rect x="86" y="710" width="18" height="22" rx="3" />
        <rect x="52" y="750" width="18" height="22" rx="3" />
        <rect x="545" y="760" width="18" height="22" rx="3" />
        <rect x="580" y="760" width="18" height="22" rx="3" />
      </g>

      {/* Kedai Kopi Pinggir Jalan (Kanan Belakang) */}
      <g transform="translate(655, 690)">
        <rect x="0" y="50" width="275" height="290" rx="10" fill="#1e293b" stroke="#334155" strokeWidth="4" />
        {/* Jendela Hangat Kedai */}
        <rect x="24" y="128" width="227" height="118" rx="10" fill="#fbbf24" opacity="0.88" />
        <rect x="34" y="138" width="207" height="98" rx="6" fill="#fef08a" opacity="0.65" />
        {/* Meja Counter */}
        <rect x="16" y="238" width="243" height="18" rx="5" fill="#78350f" />
        {/* Kanopi Awning Bergaris */}
        <path d="M -12 72 L 287 72 L 275 112 L 0 112 Z" fill="#ea580c" />
        <rect x="28" y="72" width="38" height="40" fill="#fef3c7" />
        <rect x="104" y="72" width="38" height="40" fill="#fef3c7" />
        <rect x="180" y="72" width="38" height="40" fill="#fef3c7" />
        {/* Papan Nama KOPI */}
        <rect x="78" y="16" width="120" height="40" rx="10" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
        <text x="138" y="44" textAnchor="middle" fill="#fde047" fontSize="22" fontWeight="900" fontFamily="'Fredoka', sans-serif">
          KEDAI KOPI
        </text>
      </g>

      {/* Pagar Taman & Semak Bunga Warna-Warni */}
      <rect x="0" y="1020" width="1080" height="110" fill="#14532d" />
      <g>
        <circle cx="220" cy="1058" r="24" fill="#16a34a" />
        <circle cx="255" cy="1064" r="20" fill="#15803d" />
        <circle cx="235" cy="1050" r="6" fill="#f43f5e" />
        <circle cx="262" cy="1058" r="5" fill="#facc15" />

        <circle cx="565" cy="1062" r="22" fill="#16a34a" />
        <circle cx="595" cy="1066" r="18" fill="#15803d" />
        <circle cx="575" cy="1055" r="5" fill="#facc15" />
      </g>

      {/* Pohon Kiri & Pohon Kanan Jauh */}
      <g transform="translate(115, 610)">
        <rect x="-18" y="210" width="36" height="305" rx="8" fill="#78350f" />
        <circle cx="0" cy="145" r="115" fill="#15803d" />
        <circle cx="-55" cy="185" r="80" fill="#16a34a" />
        <circle cx="62" cy="182" r="78" fill="#166534" />
      </g>
      <g transform="translate(1015, 675)">
        <rect x="-14" y="180" width="28" height="270" rx="6" fill="#78350f" />
        <circle cx="0" cy="130" r="90" fill="#15803d" />
        <circle cx="-42" cy="162" r="62" fill="#16a34a" />
      </g>

      {/* Figuran Pejalan Kaki di Trotoar Belakang (Skala Kecil, Tidak Mengganggu Fokus) */}
      <g transform={`translate(${660 + passerbyWalk * 0.25}, 985)`} opacity="0.82">
        <MainCharacter mood="happy" scale={0.62} shirtColor="amber" hairStyle="spiky" flipX />
      </g>
      <g transform="translate(865, 985)" opacity="0.85">
        <MainCharacter mood="eureka" scale={0.6} shirtColor="emerald" glasses />
      </g>

      {/* Trotoar Bertekstur Paving & Jalan */}
      <rect x="0" y="1130" width="1080" height="790" fill="url(#ep16-sidewalk)" />
      <line x1="0" y1="1130" x2="1080" y2="1130" stroke="#94a3b8" strokeWidth="6" />
      <line x1="0" y1="1265" x2="1080" y2="1265" stroke="#334155" strokeWidth="4" />
      <g stroke="#334155" strokeWidth="3" opacity="0.65">
        <line x1="180" y1="1130" x2="140" y2="1265" />
        <line x1="360" y1="1130" x2="340" y2="1265" />
        <line x1="540" y1="1130" x2="540" y2="1265" />
        <line x1="720" y1="1130" x2="740" y2="1265" />
        <line x1="900" y1="1130" x2="940" y2="1265" />
      </g>

      {/* Tong Sampah Taman di Kiri */}
      <g transform="translate(80, 1030)">
        <rect x="0" y="18" width="58" height="92" rx="10" fill="#0f766e" stroke="#134e4a" strokeWidth="4" />
        <rect x="-5" y="6" width="68" height="16" rx="6" fill="#14b8a6" />
      </g>

      {/* Lampu Taman Kanan */}
      <g transform="translate(945, 535)">
        <circle cx="0" cy="25" r="130" fill="url(#ep16-lamp-glow)" />
        <rect x="-8" y="35" width="16" height="585" rx="6" fill="#1e293b" />
        <rect x="-24" y="600" width="48" height="22" rx="6" fill="#0f172a" />
        <circle cx="0" cy="22" r="32" fill="#fef08a" stroke="#f59e0b" strokeWidth="5" />
      </g>

      {/* Bangku Taman Kayu + Kucing Santai (Kanan) */}
      <g transform="translate(615, 965)">
        <ellipse cx="135" cy="195" rx="145" ry="16" fill="#020617" opacity="0.45" />
        <rect x="18" y="25" width="235" height="62" rx="10" fill="#92400e" stroke="#451a03" strokeWidth="4" />
        <rect x="8" y="96" width="255" height="24" rx="8" fill="#b45309" stroke="#451a03" strokeWidth="4" />
        <rect x="28" y="120" width="20" height="70" rx="5" fill="#1e293b" />
        <rect x="222" y="120" width="20" height="70" rx="5" fill="#1e293b" />
        {/* Kucing Oranye Santai di Bangku */}
        <g transform="translate(198, 60)">
          <ellipse cx="0" cy="24" rx="18" ry="14" fill="#f97316" />
          <circle cx="-4" cy="6" r="12" fill="#fb923c" />
          <polygon points="-14,-2 -10,-14 -2,-5" fill="#ea580c" />
          <polygon points="0,-5 6,-14 8,-1" fill="#ea580c" />
          <path d="M 16 26 Q 32 16 28 4" fill="none" stroke="#ea580c" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>

      {/* Bayangan Ganda (Echo Deja Vu) di Belakang MainCharacter */}
      <g transform={`translate(${375 - 48 - echoShift}, 955)`} opacity="0.32">
        <MainCharacter mood="shocked" scale={1.22} shirtColor="purple" />
      </g>
      <g transform={`translate(${375 + 48 + echoShift}, 955)`} opacity="0.32">
        <MainCharacter mood="shocked" scale={1.22} shirtColor="emerald" />
      </g>

      {/* MainCharacter Utama di Trotoar (Sol Sepatu Y ~ 1175, aman jauh di atas ViralCaptions) */}
      <g transform="translate(375, 955)">
        <ellipse cx="0" cy="222" rx="115" ry="18" fill="#020617" opacity="0.55" />
        <MainCharacter mood="shocked" scale={1.24} />
      </g>
    </svg>
  );
};
