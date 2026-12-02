import React from 'react';

interface AnatomyHeadBrainProps {
  /** 'endorfin' untuk Scene 3B (sirkuit apotek otak), 'split' untuk Cover (Placebo vs Nocebo) */
  variant?: 'endorfin' | 'split';
}

/**
 * Siluet anatomi kepala berlekuk halus + otak berlapis (korteks, sulci, serebelum, batang otak)
 * bergaya pop-science Kurzgesagt / Vox.
 */
export const AnatomyHeadBrain: React.FC<AnatomyHeadBrainProps> = ({
  variant = 'endorfin',
}) => {
  return (
    <g>
      {/* Bahu & Leher Melengkung Halus + Profil Wajah & Cranium Akurat */}
      <path
        d="M 335 765
           C 350 725, 395 705, 445 695
           L 445 595
           C 405 592, 378 575, 372 545
           C 368 525, 372 512, 378 504
           C 364 498, 358 486, 366 475
           C 356 468, 358 452, 372 444
           L 332 412
           C 320 402, 322 386, 336 372
           L 368 326
           C 365 292, 372 258, 390 226
           C 425 160, 505 125, 595 130
           C 720 136, 805 232, 795 368
           C 788 455, 742 528, 692 578
           L 692 695
           C 748 706, 792 728, 808 765
           Z"
        fill="#172033"
        stroke={variant === 'split' ? '#94a3b8' : '#38bdf8'}
        strokeWidth="6"
        strokeLinejoin="round"
      />

      {/* Inner Cranium Highlight */}
      <path
        d="M 425 235 C 460 175, 530 148, 600 152 C 702 158, 770 240, 762 355 C 756 432, 716 496, 672 542"
        fill="none"
        stroke={variant === 'split' ? '#64748b' : '#7dd3fc'}
        strokeWidth="3"
        opacity="0.35"
        strokeLinecap="round"
      />

      {/* === OTAK BERLAPIS (KORTEKS, SEREBELUM, BATANG OTAK) === */}
      {variant === 'endorfin' ? (
        <g transform="translate(572, 315)">
          {/* Aura Otak */}
          <ellipse cx="0" cy="-10" rx="165" ry="125" fill="#0284c7" opacity="0.28" />

          {/* Batang Otak */}
          <path
            d="M -18 58 C -22 105, -24 148, -12 185 L 22 185 C 16 142, 18 100, 26 58 Z"
            fill="#0ea5e9"
            opacity="0.75"
          />

          {/* Serebelum (Otak Kecil di Kanan Bawah) */}
          <ellipse cx="64" cy="64" rx="54" ry="38" fill="#0369a1" stroke="#7dd3fc" strokeWidth="3" />
          <path d="M 28 56 Q 64 48 100 56" fill="none" stroke="#bae6fd" strokeWidth="2.5" opacity="0.7" />
          <path d="M 24 72 Q 64 64 104 72" fill="none" stroke="#bae6fd" strokeWidth="2.5" opacity="0.7" />

          {/* Korteks Serebral Utama */}
          <path
            d="M -135 8
               C -145 -45, -108 -95, -52 -102
               C -18 -112, 35 -112, 72 -94
               C 122 -82, 152 -35, 142 18
               C 134 54, 98 68, 52 54
               C 18 68, -28 66, -62 48
               C -105 56, -132 36, -135 8 Z"
            fill="#38bdf8"
            stroke="#bae6fd"
            strokeWidth="4"
          />

          {/* Lekukan Gyri / Sulci Otak */}
          <path d="M -88 -36 C -62 -52, -32 -42, -22 -18" fill="none" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
          <path d="M -12 -64 C 18 -72, 48 -58, 56 -32" fill="none" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
          <path d="M 74 -42 C 98 -32, 112 -8, 100 18" fill="none" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
          <path d="M -92 14 C -58 26, -18 18, 12 4" fill="none" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
          <path d="M 28 18 C 56 28, 86 22, 102 6" fill="none" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
        </g>
      ) : (
        <g transform="translate(572, 315)">
          {/* Split Aura Kiri (Cyan) vs Kanan (Merah) */}
          <ellipse cx="-65" cy="-10" rx="115" ry="115" fill="#38bdf8" opacity="0.22" />
          <ellipse cx="65" cy="-10" rx="115" ry="115" fill="#ef4444" opacity="0.22" />

          {/* Batang Otak */}
          <path
            d="M -18 58 C -22 105, -24 148, -12 185 L 22 185 C 16 142, 18 100, 26 58 Z"
            fill="#64748b"
            opacity="0.8"
          />

          {/* Serebelum Split */}
          <ellipse cx="64" cy="64" rx="54" ry="38" fill="#b91c1c" stroke="#fca5a5" strokeWidth="3" />

          {/* Belahan Otak Kiri: PLACEBO (Cyan) */}
          <path
            d="M -135 8
               C -145 -45, -108 -95, -52 -102
               C -30 -109, -12 -111, 2 -110
               L 2 62
               C -22 65, -45 58, -62 48
               C -105 56, -132 36, -135 8 Z"
            fill="#38bdf8"
            stroke="#bae6fd"
            strokeWidth="4"
          />
          <path d="M -88 -36 C -62 -52, -32 -42, -22 -18" fill="none" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
          <path d="M -92 14 C -58 26, -26 20, -8 8" fill="none" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />

          {/* Belahan Otak Kanan: NOCEBO (Merah) */}
          <path
            d="M 2 -110
               C 28 -110, 52 -103, 72 -94
               C 122 -82, 152 -35, 142 18
               C 134 54, 98 68, 52 54
               C 36 61, 18 63, 2 62 Z"
            fill="#ef4444"
            stroke="#fecaca"
            strokeWidth="4"
          />
          <path d="M 18 -64 C 42 -70, 62 -56, 68 -32" fill="none" stroke="#991b1b" strokeWidth="5" strokeLinecap="round" />
          <path d="M 28 18 C 56 28, 86 22, 102 6" fill="none" stroke="#991b1b" strokeWidth="5" strokeLinecap="round" />

          {/* Garis Pemisah Tengah Bercahaya */}
          <line x1="2" y1="-112" x2="2" y2="66" stroke="#f8fafc" strokeWidth="4" opacity="0.85" />
        </g>
      )}
    </g>
  );
};
