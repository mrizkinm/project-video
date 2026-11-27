import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 1: Hook — Chat Di-Read Doang?! (0.0s - 3.5s | 105 frames)
 * Tanpa ParticleBackground: 100% latar kamar sore nyata (dinding kamar, rak buku,
 * jendela senja dengan tirai, jam dinding 17:02, meja kayu + lampu meja + smartphone),
 * minim tulisan, mengandalkan ekspresi karakter & komponen visual asli.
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

  const bubbleFloatY = Math.sin((frame / fps) * Math.PI * 2.2) * 7;
  const blinkCycle = frame % 75;
  const eyeScaleY =
    frame > 0 && blinkCycle >= 58 && blinkCycle <= 64
      ? interpolate(blinkCycle, [58, 61, 64], [1, 0.08, 1])
      : 1;

  const phoneGlowPulse = interpolate(Math.sin((frame / fps) * Math.PI * 3), [-1, 1], [0.22, 0.38]);

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={128}>
      <AbsoluteFill style={{ backgroundColor: '#1a2035' }}>
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <linearGradient id="ep12-wall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#263147" />
            </linearGradient>
            <linearGradient id="ep12-floor" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b2618" />
              <stop offset="100%" stopColor="#1e120a" />
            </linearGradient>
            <linearGradient id="ep12-window-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="55%" stopColor="#6d28d9" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
            <radialGradient id="ep12-lamp-glow" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ep12-phone-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity={phoneGlowPulse} />
              <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* === REAL ROOM ENVIRONMENT (100% KAMAR SORE HARI) === */}
          {/* Dinding kamar & list papan bawah (baseboard) */}
          <rect x="0" y="0" width="1080" height="1160" fill="url(#ep12-wall)" />
          <rect x="0" y="1135" width="1080" height="25" fill="#475569" />

          {/* Lantai kayu kamar + garis papan kayu + karpet */}
          <rect x="0" y="1160" width="1080" height="760" fill="url(#ep12-floor)" />
          <line x1="0" y1="1260" x2="1080" y2="1260" stroke="#27170d" strokeWidth="3" />
          <line x1="0" y1="1380" x2="1080" y2="1380" stroke="#27170d" strokeWidth="3" />
          <ellipse cx="420" cy="1225" rx="340" ry="52" fill="#334155" opacity="0.65" />
          <ellipse cx="420" cy="1225" rx="300" ry="38" fill="#1e293b" opacity="0.7" />

          {/* Jendela kamar sore hari + tirai di kiri */}
          <g transform="translate(65, 430)">
            <rect x="0" y="0" width="260" height="350" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth="8" />
            <rect x="14" y="14" width="232" height="322" rx="6" fill="url(#ep12-window-sky)" />
            {/* Siluet gedung di luar jendela */}
            <rect x="26" y="235" width="40" height="101" fill="#0f172a" opacity="0.75" />
            <rect x="74" y="205" width="52" height="131" fill="#0f172a" opacity="0.75" />
            <rect x="136" y="245" width="38" height="91" fill="#0f172a" opacity="0.75" />
            <rect x="184" y="218" width="48" height="118" fill="#0f172a" opacity="0.75" />
            {/* Kisi jendela */}
            <line x1="130" y1="14" x2="130" y2="336" stroke="#475569" strokeWidth="7" />
            <line x1="14" y1="175" x2="246" y2="175" stroke="#475569" strokeWidth="7" />
            {/* Tirai kiri & kanan */}
            <path d="M -10 -10 L 58 -10 C 48 120 34 240 46 370 L -10 370 Z" fill="#475569" />
            <path d="M 270 -10 L 202 -10 C 212 120 226 240 214 370 L 270 370 Z" fill="#475569" />
            <rect x="-20" y="-16" width="300" height="14" rx="7" fill="#94a3b8" />
            {/* Cahaya senja masuk ke lantai */}
            <polygon points="14,336 246,336 420,730 -60,730" fill="#fb923c" opacity="0.07" />
          </g>

          {/* Rak dinding + buku & tanaman hias kecil di tengah-atas */}
          <g transform="translate(430, 480)">
            <rect x="0" y="75" width="230" height="16" rx="5" fill="#78350f" />
            {/* Buku berdiri */}
            <rect x="18" y="15" width="22" height="60" rx="3" fill="#38bdf8" />
            <rect x="44" y="5" width="26" height="70" rx="3" fill="#f59e0b" />
            <rect x="74" y="22" width="20" height="53" rx="3" fill="#ef4444" />
            {/* Pot tanaman kecil */}
            <polygon points="165,45 198,45 192,75 171,75" fill="#d97706" />
            <path d="M 181 45 C 165 25 162 12 175 18 C 180 5 192 8 188 24 C 202 18 202 34 185 45 Z" fill="#22c55e" />
          </g>

          {/* Jam dinding kamar menunjukkan pukul 17:02 */}
          <g transform="translate(910, 495)">
            <circle cx="0" cy="0" r="64" fill="#0f172a" stroke="#64748b" strokeWidth="6" />
            <circle cx="0" cy="0" r="52" fill="#1e293b" />
            <line x1="0" y1="-44" x2="0" y2="-36" stroke="#cbd5e1" strokeWidth="3.5" />
            <line x1="44" y1="0" x2="36" y2="0" stroke="#cbd5e1" strokeWidth="3.5" />
            <line x1="0" y1="44" x2="0" y2="36" stroke="#cbd5e1" strokeWidth="3.5" />
            <line x1="-44" y1="0" x2="-36" y2="0" stroke="#cbd5e1" strokeWidth="3.5" />
            <line x1="0" y1="0" x2="15" y2="25" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
            <line x1="0" y1="0" x2="4" y2="-38" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="0" cy="0" r="5" fill="#f59e0b" />
          </g>

          {/* Meja kayu + Lampu Meja + Cangkir + Smartphone di kanan */}
          <g transform="translate(550, 995)">
            {/* Pendar lampu meja */}
            <circle cx="355" cy="-95" r="190" fill="url(#ep12-lamp-glow)" />
            {/* Meja */}
            <rect x="0" y="0" width="440" height="24" rx="6" fill="#78350f" />
            <rect x="30" y="24" width="22" height="150" rx="4" fill="#451a03" />
            <rect x="388" y="24" width="22" height="150" rx="4" fill="#451a03" />
            {/* Lampu meja di kanan */}
            <rect x="330" y="-12" width="52" height="12" rx="4" fill="#475569" />
            <rect x="351" y="-82" width="10" height="70" fill="#64748b" />
            <polygon points="318,-82 394,-82 378,-132 334,-132" fill="#fef08a" stroke="#f59e0b" strokeWidth="3" />
            {/* Cangkir di kiri meja */}
            <rect x="52" y="-42" width="38" height="42" rx="6" fill="#e2e8f0" />
            <path d="M 90 -32 C 106 -32 106 -12 90 -12" fill="none" stroke="#e2e8f0" strokeWidth="5" />
            {/* Smartphone menyala di meja */}
            <rect x="145" y="-24" width="145" height="24" rx="7" fill="#020617" stroke="#38bdf8" strokeWidth="3" />
            <rect x="165" y="-20" width="105" height="6" rx="3" fill="#38bdf8" />
          </g>

          {/* Pendar cahaya biru dari layar HP */}
          <circle cx="755" cy="825" r="280" fill="url(#ep12-phone-glow)" />

          {/* Bayangan karakter di atas karpet kamar */}
          <ellipse cx="305" cy="1212" rx="140" ry="20" fill="#020617" opacity="0.6" />

          {/* MainCharacter berdiri di kamar menatap layar chat */}
          <g transform="translate(305, 945)">
            <MainCharacter mood="confused" scale={1.18} sweatDrop />
          </g>

          {/* Balon Chat "Read 14:02" Antropomorfik (Komponen Asli, Tanpa Teks Tambahan Berlebih) */}
          <g transform={`translate(755, ${765 + bubbleFloatY})`}>
            <rect
              x="-185"
              y="-120"
              width="370"
              height="218"
              rx="42"
              fill="#0c4a6e"
              stroke="#38bdf8"
              strokeWidth="4.5"
            />
            <polygon points="-135,96 -184,142 -85,96" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="4.5" />
            <rect x="-181" y="-116" width="362" height="210" rx="38" fill="#0ea5e9" opacity="0.22" />

            {/* Mata Ekspresif Berkedip */}
            <g transform={`translate(-60, -42) scale(1, ${eyeScaleY})`}>
              <ellipse cx="0" cy="0" rx="25" ry="30" fill="#ffffff" />
              <circle cx="-5" cy="3" r="12" fill="#0f172a" />
              <circle cx="-10" cy="-3" r="4" fill="#ffffff" />
            </g>
            <g transform={`translate(60, -42) scale(1, ${eyeScaleY})`}>
              <ellipse cx="0" cy="0" rx="25" ry="30" fill="#ffffff" />
              <circle cx="-5" cy="3" r="12" fill="#0f172a" />
              <circle cx="-10" cy="-3" r="4" fill="#ffffff" />
            </g>

            {/* Alis */}
            <line x1="-86" y1="-82" x2="-36" y2="-75" stroke="#e0f2fe" strokeWidth="7" strokeLinecap="round" />
            <line x1="36" y1="-75" x2="86" y2="-82" stroke="#e0f2fe" strokeWidth="7" strokeLinecap="round" />

            {/* Pill Read 14:02 */}
            <rect x="-122" y="18" width="244" height="54" rx="27" fill="#020617" opacity="0.88" />
            <path d="M -90 45 L -78 57 L -58 35" fill="none" stroke="#38bdf8" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M -76 45 L -64 57 L -44 35" fill="none" stroke="#38bdf8" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <text
              x="32"
              y="54"
              textAnchor="middle"
              fill="#e0f2fe"
              fontSize="26"
              fontWeight="800"
              fontFamily="'Plus Jakarta Sans', sans-serif"
            >
              Read 14:02
            </text>
          </g>
        </svg>

        {/* Hook Headline Singkat (Clean Top Area, Tanpa Pill Berlebihan) */}
        <div
          style={{
            position: 'absolute',
            top: 250,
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
              fontSize: 82,
              color: '#ffffff',
              textAlign: 'center',
              lineHeight: 1.08,
              textShadow: '0 6px 24px rgba(2, 6, 23, 0.9)',
            }}
          >
            DI-READ <span style={{ color: '#38bdf8' }}>DOANG?!</span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
