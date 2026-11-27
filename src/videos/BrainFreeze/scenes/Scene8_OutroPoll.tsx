import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MainCharacter } from '../../../shared/characters/MainCharacter';
import { BrainMascot } from '../../../shared/characters/BrainMascot';
import { ParticleBackground } from '../../../shared/effects/ParticleBackground';

/**
 * Scene 8: Outro CTA & Polling Komunitas
 * Konsep: Karakter (utuh 100% tanpa tertutup polling) & Maskot Otak merayakan es krim dengan riang,
 * mengajak penonton memilih di polling 2 kolom (Es Krim vs Boba/Es Serut).
 */
export const Scene8_OutroPoll: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pollSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const floatBob = Math.sin(frame * 0.1) * 6;

  return (
    <AbsoluteFill style={{ backgroundColor: '#070f1e', overflow: 'hidden' }}>
      {/* ── 1. ACTIVE CYBER/AMBER BACKGROUND ── */}
      <ParticleBackground theme="amber" transparentBg={false} />

      {/* ── 2. TOP HEADER STAMP (100% 1 Baris Saja) ── */}
      <div
        style={{
          position: 'absolute',
          top: '180px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            backgroundColor: '#0f172a',
            border: '4px solid #facc15',
            borderRadius: '999px',
            padding: '14px 50px',
            boxShadow: '0 12px 30px rgba(250, 204, 21, 0.45)',
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'Fredoka',
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#facc15',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            POLL @TIBATIBAPAHAM 💬
          </span>
        </div>
      </div>

      {/* ── 3. FULL-SCREEN SVG: CHARACTER & MASCOT (100% Utuh, Zero Clipping, Berdiri di Atas Polling) ── */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        {/* Soft Ground Shadow for Character (Y=922) */}
        <ellipse cx="360" cy="922" rx="130" ry="16" fill="rgba(0,0,0,0.5)" filter="blur(6px)" />

        {/* Soft Ambient Shadow for Brain Mascot (Y=740) */}
        <ellipse cx="760" cy="740" rx="90" ry="14" fill="rgba(0,0,0,0.35)" filter="blur(6px)" />

        {/* Dynamic Main Character (Full body, standing proudly at translate 360, 660) */}
        <g
          transform={`translate(360, ${660 + floatBob})`}
          filter="drop-shadow(0 15px 30px rgba(0,0,0,0.6))"
        >
          <MainCharacter
            mood="happy"
            scale={1.22}
          />
        </g>

        {/* Cheerful Brain Mascot (Floating & Waving beside Character at translate 760, 580) */}
        <g
          transform={`translate(760, ${580 - floatBob})`}
          filter="drop-shadow(0 15px 30px rgba(0,0,0,0.6))"
        >
          <BrainMascot
            mood="waving"
            scale={1.15}
          />
        </g>

        {/* Floating Celebration Particles around Character & Mascot */}
        {[
          { x: 180, y: 440, char: '✨', size: 36 },
          { x: 530, y: 380, char: '🍨', size: 40 },
          { x: 910, y: 460, char: '❄️', size: 36 },
          { x: 940, y: 640, char: '🧋', size: 38 },
        ].map((item, idx) => (
          <text
            key={idx}
            x={item.x}
            y={item.y + Math.sin(frame * 0.15 + idx) * 8}
            fontSize={item.size}
            textAnchor="middle"
          >
            {item.char}
          </text>
        ))}
      </svg>

      {/* ── 4. 2-COLUMN INTERACTIVE POLL DECK (Safe Y=960 - 1220, Berada di Bawah Karakter) ── */}
      <div
        style={{
          position: 'absolute',
          left: '540px',
          top: '1090px',
          transform: `translate(-50%, -50%) scale(${pollSpring})`,
          width: '940px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          zIndex: 30,
        }}
      >
        {/* Question Title Banner */}
        <div
          style={{
            backgroundColor: '#0f172a',
            border: '2.5px solid #64748b',
            borderRadius: '16px',
            padding: '12px 24px',
            textAlign: 'center',
            boxShadow: '0 6px 18px rgba(0,0,0,0.4)',
          }}
        >
          <span
            style={{
              fontFamily: 'Plus Jakarta Sans',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#f8fafc',
            }}
          >
            Paling Sering Kena Brain Freeze Pas Makan Apa? 👇
          </span>
        </div>

        {/* Side-by-Side 2 Options (Cards A & B) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '18px',
          }}
        >
          {/* Option A (Left - Cyan) */}
          <div
            style={{
              backgroundColor: '#0f172a',
              border: '4px solid #38bdf8',
              borderRadius: '22px',
              padding: '16px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 10px 25px rgba(56, 189, 248, 0.35)',
            }}
          >
            <div
              style={{
                backgroundColor: '#0284c7',
                borderRadius: '999px',
                padding: '4px 16px',
                fontFamily: 'Fredoka',
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#ffffff',
              }}
            >
              OPSI A
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '34px' }}>🍦</span>
              <span
                style={{
                  fontFamily: 'Fredoka',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#ffffff',
                }}
              >
                ES KRIM
              </span>
            </div>
            <span
              style={{
                fontFamily: 'Plus Jakarta Sans',
                fontSize: '15px',
                fontWeight: 'bold',
                color: '#7dd3fc',
              }}
            >
              Sensasi beku seketika!
            </span>
          </div>

          {/* Option B (Right - Rose) */}
          <div
            style={{
              backgroundColor: '#0f172a',
              border: '4px solid #f43f5e',
              borderRadius: '22px',
              padding: '16px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 10px 25px rgba(244, 63, 94, 0.35)',
            }}
          >
            <div
              style={{
                backgroundColor: '#be123c',
                borderRadius: '999px',
                padding: '4px 16px',
                fontFamily: 'Fredoka',
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#ffffff',
              }}
            >
              OPSI B
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '34px' }}>🧋</span>
              <span
                style={{
                  fontFamily: 'Fredoka',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#ffffff',
                }}
              >
                BOBA / ES SERUT
              </span>
            </div>
            <span
              style={{
                fontFamily: 'Plus Jakarta Sans',
                fontSize: '15px',
                fontWeight: 'bold',
                color: '#fda4af',
              }}
            >
              Seruput cepat bikin kaget!
            </span>
          </div>
        </div>

        {/* Action Prompt */}
        <div
          style={{
            backgroundColor: '#1e1b4b',
            border: '3px solid #facc15',
            borderRadius: '18px',
            padding: '12px 24px',
            textAlign: 'center',
            boxShadow: '0 8px 24px rgba(250, 204, 21, 0.3)',
          }}
        >
          <span
            style={{
              fontFamily: 'Fredoka',
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#facc15',
              letterSpacing: '0.5px',
            }}
          >
            TULIS PILIHANMU DI KOMENTAR! 💬✨
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
