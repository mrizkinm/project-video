import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 1: Hook — Lagu Nyangkut?! (0.0s - 3.5s | 105 frames)
 * Gerbong KRL sore yang ramai: papan rute LED di atas jendela, banyak hand strap,
 * penumpang duduk & berdiri di kiri-kanan (silhouette muted agar MainCharacter tetap hero),
 * jendela dengan siluet kota bergerak, serta headphone + not balok di kepala.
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

  const cityScroll = -(frame * 4) % 520;
  const strapSwing = Math.sin((frame / fps) * Math.PI * 1.8) * 4;
  const noteBounce = Math.sin((frame / fps) * Math.PI * 3.5) * 9;

  return (
    <CameraRig zoomFrom={1.0} zoomTo={1.05} startFrame={0} endFrame={143}>
      <AbsoluteFill style={{ backgroundColor: '#162032' }}>
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <linearGradient id="ep13-train-wall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#283548" />
            </linearGradient>
            <linearGradient id="ep13-train-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="55%" stopColor="#7c2d12" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="ep13-train-floor" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <clipPath id="ep13-win-clip">
              <rect x="75" y="420" width="930" height="360" rx="28" />
            </clipPath>
          </defs>

          {/* === REAL TRAIN INTERIOR ENVIRONMENT (RAMAI PENUMPANG) === */}
          <rect x="0" y="0" width="1080" height="1180" fill="url(#ep13-train-wall)" />
          <rect x="0" y="1180" width="1080" height="740" fill="url(#ep13-train-floor)" />
          <line x1="0" y1="1180" x2="1080" y2="1180" stroke="#475569" strokeWidth="5" />

          {/* Papan Rute KRL di Atas Jendela */}
          <g transform="translate(540, 382)">
            <rect x="-250" y="-20" width="500" height="34" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="2.5" />
            <line x1="-210" y1="-3" x2="210" y2="-3" stroke="#38bdf8" strokeWidth="3" />
            {[-180, -90, 0, 90, 180].map((sx, idx) => (
              <circle key={idx} cx={sx} cy="-3" r="6" fill={idx === 2 ? '#facc15' : '#38bdf8'} />
            ))}
          </g>

          {/* Jendela Kereta Panjang + Pemandangan Kota Bergerak */}
          <rect x="65" y="410" width="950" height="380" rx="34" fill="#0f172a" stroke="#64748b" strokeWidth="10" />
          <g clipPath="url(#ep13-win-clip)">
            <rect x="75" y="420" width="930" height="360" fill="url(#ep13-train-sky)" />
            <g transform={`translate(${cityScroll}, 0)`}>
              {[0, 520, 1040].map((offset) => (
                <g key={offset} transform={`translate(${offset}, 0)`} fill="#0f172a" opacity="0.72">
                  <rect x="40" y="610" width="75" height="170" />
                  <rect x="135" y="560" width="95" height="220" />
                  <rect x="250" y="635" width="65" height="145" />
                  <rect x="340" y="580" width="110" height="200" />
                  <rect x="470" y="620" width="50" height="160" />
                </g>
              ))}
            </g>
          </g>
          <rect x="530" y="415" width="20" height="370" fill="#475569" />

          {/* Tiang Pegangan Atas & Banyak Hand Straps Bergoyang */}
          <rect x="0" y="345" width="1080" height="14" fill="#94a3b8" />
          {[115, 235, 365, 715, 845, 965].map((hx, idx) => (
            <g key={idx} transform={`translate(${hx}, 355) rotate(${strapSwing * (idx % 2 === 0 ? 1 : -0.8)})`}>
              <rect x="-5" y="0" width="10" height="62" fill="#cbd5e1" />
              <circle cx="0" cy="84" r="24" fill="none" stroke="#e2e8f0" strokeWidth="9" />
            </g>
          ))}

          {/* Penumpang Duduk di Kursi Kiri (Muted Background Characters) */}
          <g opacity="0.72">
            {/* Penumpang Kiri 1 (Main HP) */}
            <g transform="translate(125, 865)">
              <rect x="-42" y="25" width="84" height="105" rx="22" fill="#475569" />
              <circle cx="0" cy="-12" r="34" fill="#cbd5e1" />
              <path d="M -34 -16 C -34 -52 34 -52 34 -16 Z" fill="#1e293b" />
              <rect x="-14" y="42" width="28" height="44" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            </g>
            {/* Penumpang Kiri 2 (Pakai Topi) */}
            <g transform="translate(275, 875)">
              <rect x="-42" y="25" width="84" height="95" rx="22" fill="#64748b" />
              <circle cx="0" cy="-12" r="33" fill="#e2e8f0" />
              <path d="M -36 -18 C -36 -52 36 -52 36 -18 Z" fill="#b45309" />
              <rect x="-10" y="-22" width="54" height="10" rx="5" fill="#d97706" />
            </g>
          </g>

          {/* Penumpang Duduk di Kursi Kanan (Muted Background Characters) */}
          <g opacity="0.72">
            {/* Penumpang Kanan 1 */}
            <g transform="translate(805, 875)">
              <rect x="-42" y="25" width="84" height="95" rx="22" fill="#0f766e" />
              <circle cx="0" cy="-12" r="33" fill="#e2e8f0" />
              <path d="M -35 -12 C -35 -52 35 -52 35 -12 L 38 15 L -38 15 Z" fill="#334155" />
            </g>
            {/* Penumpang Kanan 2 (Pakai Tas Ransel) */}
            <g transform="translate(955, 865)">
              <rect x="-42" y="25" width="84" height="105" rx="22" fill="#6d28d9" />
              <circle cx="0" cy="-12" r="34" fill="#cbd5e1" />
              <path d="M -34 -16 C -34 -52 34 -52 34 -16 Z" fill="#0f172a" />
            </g>
          </g>

          {/* Kursi Penumpang KRL di Kiri & Kanan Bawah */}
          <rect x="40" y="965" width="330" height="130" rx="22" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="3" />
          <rect x="40" y="1065" width="330" height="55" rx="14" fill="#1e3a8a" />
          <rect x="710" y="965" width="330" height="130" rx="22" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="3" />
          <rect x="710" y="1065" width="330" height="55" rx="14" fill="#1e3a8a" />

          {/* Penumpang Berdiri di Samping Tiang (Background Depth) */}
          <g>
            <g transform="translate(185, 920)">
              <rect x="-36" y="-45" width="72" height="165" rx="24" fill="#334155" />
              <rect x="-24" y="120" width="18" height="125" rx="8" fill="#1e293b" />
              <rect x="6" y="120" width="18" height="125" rx="8" fill="#1e293b" />
              <circle cx="0" cy="-78" r="30" fill="#cbd5e1" />
              <path d="M -30 -82 C -30 -114 30 -114 30 -82 Z" fill="#0f172a" />
            </g>
            <g transform="translate(895, 920)">
              <rect x="-36" y="-45" width="72" height="165" rx="24" fill="#475569" />
              <rect x="-24" y="120" width="18" height="125" rx="8" fill="#1e293b" />
              <rect x="6" y="120" width="18" height="125" rx="8" fill="#1e293b" />
              <circle cx="0" cy="-78" r="30" fill="#e2e8f0" />
              <path d="M -32 -80 C -32 -114 32 -114 32 -80 Z" fill="#334155" />
            </g>
          </g>

          {/* Tiang Vertikal Pegangan Kereta */}
          <rect x="355" y="350" width="16" height="830" fill="#94a3b8" />
          <rect x="709" y="350" width="16" height="830" fill="#94a3b8" />

          {/* Bayangan & MainCharacter Hero di Tengah Gerbong */}
          <ellipse cx="540" cy="1218" rx="155" ry="22" fill="#020617" opacity="0.65" />
          <g transform="translate(540, 935)">
            <MainCharacter mood="confused" scale={1.28} sweatDrop />
          </g>

          {/* Headphone + Not Balok Melingkar di Kepala Karakter */}
          <g transform="translate(540, 668)">
            <path d="M -82 -10 C -82 -118 82 -118 82 -10" fill="none" stroke="#f59e0b" strokeWidth="12" strokeLinecap="round" />
            <rect x="-94" y="-24" width="22" height="52" rx="11" fill="#f59e0b" stroke="#0f172a" strokeWidth="3" />
            <rect x="72" y="-24" width="22" height="52" rx="11" fill="#f59e0b" stroke="#0f172a" strokeWidth="3" />

            <g transform={`translate(-145, ${-40 + noteBounce})`}>
              <circle cx="0" cy="20" r="15" fill="#facc15" />
              <rect x="11" y="-28" width="7" height="48" fill="#facc15" />
              <path d="M 11 -28 L 38 -17 L 38 -4 L 11 -15 Z" fill="#facc15" />
            </g>
            <g transform={`translate(135, ${-50 - noteBounce})`}>
              <circle cx="0" cy="18" r="14" fill="#38bdf8" />
              <rect x="10" y="-26" width="7" height="44" fill="#38bdf8" />
              <path d="M 10 -26 L 34 -16 L 34 -4 L 10 -14 Z" fill="#38bdf8" />
            </g>
          </g>
        </svg>

        {/* Hook Headline */}
        <div
          style={{
            position: 'absolute',
            top: 220,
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
              fontSize: 80,
              color: '#ffffff',
              textAlign: 'center',
              lineHeight: 1.08,
              textShadow: '0 6px 24px rgba(2, 6, 23, 0.9)',
            }}
          >
            LAGU <span style={{ color: '#facc15' }}>NYANGKUT?!</span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
