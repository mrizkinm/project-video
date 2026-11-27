import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { CameraRig } from '../../../shared/effects/CameraRig';

/**
 * Scene 5: Seamless Loop CTA (31.5s - 35.0s | 105 frames)
 * Tanpa ParticleBackground: 100% latar kamar sore nyata identik 1:1 dengan Scene 1.
 * Minim tulisan: hanya pita ajakan share ringkas di zona atas.
 */
export const Scene5_SeamlessLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({ frame, fps, config: { damping: 12, stiffness: 170 } });
  const bubbleFloatY = Math.sin((frame / fps) * Math.PI * 2.2) * 7;
  const phoneGlowPulse = interpolate(Math.sin((frame / fps) * Math.PI * 3), [-1, 1], [0.22, 0.38]);

  return (
    <CameraRig zoomFrom={1.04} zoomTo={1.0} startFrame={0} endFrame={107}>
      <AbsoluteFill style={{ backgroundColor: '#1a2035' }}>
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <linearGradient id="ep12-wall-s5" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#263147" />
            </linearGradient>
            <linearGradient id="ep12-floor-s5" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b2618" />
              <stop offset="100%" stopColor="#1e120a" />
            </linearGradient>
            <linearGradient id="ep12-window-sky-s5" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="55%" stopColor="#6d28d9" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
            <radialGradient id="ep12-lamp-glow-s5" cx="50%" cy="30%" r="60%">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ep12-phone-glow-s5" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity={phoneGlowPulse} />
              <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* === REAL ROOM ENVIRONMENT (IDENTIK 1:1 DENGAN SCENE 1) === */}
          <rect x="0" y="0" width="1080" height="1160" fill="url(#ep12-wall-s5)" />
          <rect x="0" y="1135" width="1080" height="25" fill="#475569" />

          <rect x="0" y="1160" width="1080" height="760" fill="url(#ep12-floor-s5)" />
          <line x1="0" y1="1260" x2="1080" y2="1260" stroke="#27170d" strokeWidth="3" />
          <line x1="0" y1="1380" x2="1080" y2="1380" stroke="#27170d" strokeWidth="3" />
          <ellipse cx="420" cy="1225" rx="340" ry="52" fill="#334155" opacity="0.65" />
          <ellipse cx="420" cy="1225" rx="300" ry="38" fill="#1e293b" opacity="0.7" />

          <g transform="translate(65, 430)">
            <rect x="0" y="0" width="260" height="350" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth="8" />
            <rect x="14" y="14" width="232" height="322" rx="6" fill="url(#ep12-window-sky-s5)" />
            <rect x="26" y="235" width="40" height="101" fill="#0f172a" opacity="0.75" />
            <rect x="74" y="205" width="52" height="131" fill="#0f172a" opacity="0.75" />
            <rect x="136" y="245" width="38" height="91" fill="#0f172a" opacity="0.75" />
            <rect x="184" y="218" width="48" height="118" fill="#0f172a" opacity="0.75" />
            <line x1="130" y1="14" x2="130" y2="336" stroke="#475569" strokeWidth="7" />
            <line x1="14" y1="175" x2="246" y2="175" stroke="#475569" strokeWidth="7" />
            <path d="M -10 -10 L 58 -10 C 48 120 34 240 46 370 L -10 370 Z" fill="#475569" />
            <path d="M 270 -10 L 202 -10 C 212 120 226 240 214 370 L 270 370 Z" fill="#475569" />
            <rect x="-20" y="-16" width="300" height="14" rx="7" fill="#94a3b8" />
            <polygon points="14,336 246,336 420,730 -60,730" fill="#fb923c" opacity="0.07" />
          </g>

          <g transform="translate(430, 480)">
            <rect x="0" y="75" width="230" height="16" rx="5" fill="#78350f" />
            <rect x="18" y="15" width="22" height="60" rx="3" fill="#38bdf8" />
            <rect x="44" y="5" width="26" height="70" rx="3" fill="#f59e0b" />
            <rect x="74" y="22" width="20" height="53" rx="3" fill="#ef4444" />
            <polygon points="165,45 198,45 192,75 171,75" fill="#d97706" />
            <path d="M 181 45 C 165 25 162 12 175 18 C 180 5 192 8 188 24 C 202 18 202 34 185 45 Z" fill="#22c55e" />
          </g>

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

          <g transform="translate(550, 995)">
            <circle cx="355" cy="-95" r="190" fill="url(#ep12-lamp-glow-s5)" />
            <rect x="0" y="0" width="440" height="24" rx="6" fill="#78350f" />
            <rect x="30" y="24" width="22" height="150" rx="4" fill="#451a03" />
            <rect x="388" y="24" width="22" height="150" rx="4" fill="#451a03" />
            <rect x="330" y="-12" width="52" height="12" rx="4" fill="#475569" />
            <rect x="351" y="-82" width="10" height="70" fill="#64748b" />
            <polygon points="318,-82 394,-82 378,-132 334,-132" fill="#fef08a" stroke="#f59e0b" strokeWidth="3" />
            <rect x="52" y="-42" width="38" height="42" rx="6" fill="#e2e8f0" />
            <path d="M 90 -32 C 106 -32 106 -12 90 -12" fill="none" stroke="#e2e8f0" strokeWidth="5" />
            <rect x="145" y="-24" width="145" height="24" rx="7" fill="#020617" stroke="#38bdf8" strokeWidth="3" />
            <rect x="165" y="-20" width="105" height="6" rx="3" fill="#38bdf8" />
          </g>

          <circle cx="755" cy="825" r="280" fill="url(#ep12-phone-glow-s5)" />

          <ellipse cx="305" cy="1212" rx="140" ry="20" fill="#020617" opacity="0.6" />
          <g transform="translate(305, 945)">
            <MainCharacter mood="happy" scale={1.18} />
          </g>

          <g transform={`translate(755, ${765 + bubbleFloatY})`}>
            <rect x="-185" y="-120" width="370" height="218" rx="42" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="4.5" />
            <polygon points="-135,96 -184,142 -85,96" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="4.5" />
            <rect x="-181" y="-116" width="362" height="210" rx="38" fill="#0ea5e9" opacity="0.22" />

            <g transform="translate(-60, -42)">
              <ellipse cx="0" cy="0" rx="25" ry="30" fill="#ffffff" />
              <circle cx="-5" cy="3" r="12" fill="#0f172a" />
              <circle cx="-10" cy="-3" r="4" fill="#ffffff" />
            </g>
            <g transform="translate(60, -42)">
              <ellipse cx="0" cy="0" rx="25" ry="30" fill="#ffffff" />
              <circle cx="-5" cy="3" r="12" fill="#0f172a" />
              <circle cx="-10" cy="-3" r="4" fill="#ffffff" />
            </g>

            <line x1="-86" y1="-82" x2="-36" y2="-75" stroke="#e0f2fe" strokeWidth="7" strokeLinecap="round" />
            <line x1="36" y1="-75" x2="86" y2="-82" stroke="#e0f2fe" strokeWidth="7" strokeLinecap="round" />

            <rect x="-122" y="18" width="244" height="54" rx="27" fill="#020617" opacity="0.88" />
            <path d="M -90 45 L -78 57 L -58 35" fill="none" stroke="#38bdf8" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M -76 45 L -64 57 L -44 35" fill="none" stroke="#38bdf8" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="32" y="54" textAnchor="middle" fill="#e0f2fe" fontSize="26" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              Read 14:02
            </text>
          </g>
        </svg>

        {/* Pita Ajakan Share di Zona Atas */}
        <div
          style={{
            position: 'absolute',
            top: 255,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${ctaSpring})`,
            opacity: ctaSpring,
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: '2.5px solid #facc15',
              borderRadius: 999,
              padding: '16px 46px',
              boxShadow: '0 0 26px rgba(250, 204, 21, 0.22)',
            }}
          >
            <span
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontWeight: 800,
                fontSize: 28,
                color: '#fef08a',
              }}
            >
              Kirim ke temanmu yang langsung panik kalau di-read!
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </CameraRig>
  );
};
