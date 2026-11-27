import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
} from 'remotion';

// Import 8 Dedicated Scenes
import { Scene1_IceCreamHook } from './scenes/Scene1_IceCreamHook';
import { Scene2_BrainDoesNotFreeze } from './scenes/Scene2_BrainDoesNotFreeze';
import { Scene3_MedicalIdentity } from './scenes/Scene3_MedicalIdentity';
import { Scene4_BloodVesselShock } from './scenes/Scene4_BloodVesselShock';
import { Scene5_TrigeminalGlitch } from './scenes/Scene5_TrigeminalGlitch';
import { Scene6_ReferredPain } from './scenes/Scene6_ReferredPain';
import { Scene7_WarmTongueHack } from './scenes/Scene7_WarmTongueHack';
import { Scene8_OutroPoll } from './scenes/Scene8_OutroPoll';

// Shared Components
import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 8: "Kenapa Makan Es Bikin Kepala Tertusuk? (Sains Brain Freeze)"
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS
 * Total Durasi: 1328 frame (44.27 detik)
 * Sinkronisasi Audio: 100% Verbatim & Smart Phrasal Chunking (2-4 kata dinamis)
 */
export const BrainFreezeVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070f1e' }}>
      {/* 100% Offline Local Fonts Setup */}
      <style>{`
        @font-face {
          font-family: 'Fredoka';
          src: url('${staticFile('fonts/Fredoka.ttf')}') format('truetype');
          font-weight: 400 900;
          font-style: normal;
          font-display: block;
        }
        @font-face {
          font-family: 'Plus Jakarta Sans';
          src: url('${staticFile('fonts/PlusJakartaSans.ttf')}') format('truetype');
          font-weight: 400 800;
          font-style: normal;
          font-display: block;
        }
      `}</style>

      {/* 🎵 BACKGROUND MUSIC (Pop-Science Mystery/Groove Theme) */}
      <Audio
        src={staticFile('audio/bgm/bgm_mystery.mp3')}
        volume={(f) => {
          if (f > 1240) {
            return interpolate(f, [1240, 1328], [0.14, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }
          return 0.14;
        }}
        loop
      />

      {/* ══════════════════════════════════════════════════════════════
          SCENE 1: 0 - 5.17s (155 frames, 0 to 155)
          Voiceover: "Lagi asyik makan es krim, tiba-tiba dahimu serasa ditusuk jarum beku?"
          Durasi Audio: 4.680s (140 frames) + 15 frames safety margin
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={155}>
        <Scene1_IceCreamHook />
        <Audio src={staticFile('audio/ep8_voiceover/scene1.mp3')} />

        {/* Dynamic Chunk 1 (0.00s - 1.67s / frames 0 - 50) */}
        <Sequence from={0} durationInFrames={50}>
          <ViralCaptions
            text="Lagi asyik makan es krim..."
            highlightWord="es krim"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.67s - 3.13s / frames 50 - 94) */}
        <Sequence from={50} durationInFrames={44}>
          <ViralCaptions
            text="...tiba-tiba dahimu..."
            highlightWord="dahimu"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (3.13s - 5.00s / frames 94 - 150) */}
        <Sequence from={94} durationInFrames={56}>
          <ViralCaptions
            text="...serasa ditusuk jarum beku?"
            highlightWord="jarum beku"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 1→2: Centered at frame 155 */}
      <Sequence from={149} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#38bdf8" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 2: 5.17s - 10.67s (165 frames, 155 to 320)
          Voiceover: "Sensasi beku ini sering disebut Brain Freeze, tapi otakmu nggak beku kok!"
          Durasi Audio: 4.990s (150 frames) + 15 frames safety margin
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={155} durationInFrames={165}>
        <Scene2_BrainDoesNotFreeze />
        <Audio src={staticFile('audio/ep8_voiceover/scene2.mp3')} />

        {/* Dynamic Chunk 1 (0.00s - 1.47s / frames 0 - 44) */}
        <Sequence from={0} durationInFrames={44}>
          <ViralCaptions
            text="Sensasi beku ini..."
            highlightWord="Sensasi beku"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.47s - 3.00s / frames 44 - 90) */}
        <Sequence from={44} durationInFrames={46}>
          <ViralCaptions
            text="...sering disebut Brain Freeze..."
            highlightWord="Brain Freeze"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (3.00s - 5.33s / frames 90 - 160) */}
        <Sequence from={90} durationInFrames={70}>
          <ViralCaptions
            text="...tapi otakmu nggak beku kok!"
            highlightWord="nggak beku"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 2→3: Centered at frame 320 */}
      <Sequence from={314} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#6366f1" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 3: 10.67s - 17.27s (198 frames, 320 to 518)
          Voiceover: "Nama medis kerennya: Sphenopalatine Ganglioneuralgia. Glitch sistem saraf tubuh kita!"
          Durasi Audio: 6.110s (183 frames) + 15 frames safety margin
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={320} durationInFrames={198}>
        <Scene3_MedicalIdentity />
        <Audio src={staticFile('audio/ep8_voiceover/scene3.mp3')} />

        {/* Dynamic Chunk 1 (0.00s - 1.20s / frames 0 - 36) */}
        <Sequence from={0} durationInFrames={36}>
          <ViralCaptions
            text="Nama medis kerennya..."
            highlightWord="Nama medis"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.20s - 3.73s / frames 36 - 112) */}
        <Sequence from={36} durationInFrames={76}>
          <ViralCaptions
            text="Sphenopalatine Ganglioneuralgia!"
            highlightWord="Sphenopalatine Ganglioneuralgia"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (3.73s - 6.43s / frames 112 - 193) */}
        <Sequence from={112} durationInFrames={81}>
          <ViralCaptions
            text="Glitch sistem saraf tubuh kita!"
            highlightWord="Glitch sistem saraf"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 3→4: Centered at frame 518 */}
      <Sequence from={512} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#f43f5e" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 4: 17.27s - 23.27s (180 frames, 518 to 698)
          Voiceover: "Saat es menyentuh langit-langit mulut, pembuluh darah di sana langsung kaget dan membengkak!"
          Durasi Audio: 5.490s (165 frames) + 15 frames safety margin
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={518} durationInFrames={180}>
        <Scene4_BloodVesselShock />
        <Audio src={staticFile('audio/ep8_voiceover/scene4.mp3')} />

        {/* Dynamic Chunk 1 (0.00s - 1.07s / frames 0 - 32) */}
        <Sequence from={0} durationInFrames={32}>
          <ViralCaptions
            text="Saat es menyentuh..."
            highlightWord="Saat es"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.07s - 2.20s / frames 32 - 66) */}
        <Sequence from={32} durationInFrames={34}>
          <ViralCaptions
            text="...langit-langit mulut..."
            highlightWord="langit-langit mulut"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (2.20s - 3.80s / frames 66 - 114) */}
        <Sequence from={66} durationInFrames={48}>
          <ViralCaptions
            text="...pembuluh darah di sana..."
            highlightWord="pembuluh darah"
          />
        </Sequence>
        {/* Dynamic Chunk 4 (3.80s - 5.83s / frames 114 - 175) */}
        <Sequence from={114} durationInFrames={61}>
          <ViralCaptions
            text="...langsung kaget dan membengkak!"
            highlightWord="kaget dan membengkak!"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 4→5: Centered at frame 698 */}
      <Sequence from={692} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#f59e0b" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 5: 23.27s - 29.33s (182 frames, 698 to 880)
          Voiceover: "Lonjakan darah ini memicu saraf Trigeminal. Otak pun salah baca lokasi nyerinya!"
          Durasi Audio: 5.560s (167 frames) + 15 frames safety margin
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={698} durationInFrames={182}>
        <Scene5_TrigeminalGlitch />
        <Audio src={staticFile('audio/ep8_voiceover/scene5.mp3')} />

        {/* Dynamic Chunk 1 (0.00s - 1.47s / frames 0 - 44) */}
        <Sequence from={0} durationInFrames={44}>
          <ViralCaptions
            text="Lonjakan darah ini..."
            highlightWord="Lonjakan darah"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.47s - 3.07s / frames 44 - 92) */}
        <Sequence from={44} durationInFrames={48}>
          <ViralCaptions
            text="...memicu saraf Trigeminal!"
            highlightWord="saraf Trigeminal!"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (3.07s - 4.47s / frames 92 - 134) */}
        <Sequence from={92} durationInFrames={42}>
          <ViralCaptions
            text="Otak pun salah baca..."
            highlightWord="salah baca"
          />
        </Sequence>
        {/* Dynamic Chunk 4 (4.47s - 5.90s / frames 134 - 177) */}
        <Sequence from={134} durationInFrames={43}>
          <ViralCaptions
            text="...lokasi nyerinya!"
            highlightWord="lokasi nyerinya!"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 5→6: Centered at frame 880 */}
      <Sequence from={874} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#a855f7" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 6: 29.33s - 34.37s (151 frames, 880 to 1031)
          Voiceover: "Ini namanya Referred Pain, nyeri di mulut tapi kerasa di dahi."
          Durasi Audio: 4.520s (136 frames) + 15 frames safety margin
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={880} durationInFrames={151}>
        <Scene6_ReferredPain />
        <Audio src={staticFile('audio/ep8_voiceover/scene6.mp3')} />

        {/* Dynamic Chunk 1 (0.00s - 1.90s / frames 0 - 57) */}
        <Sequence from={0} durationInFrames={57}>
          <ViralCaptions
            text="Ini namanya Referred Pain..."
            highlightWord="Referred Pain"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.90s - 2.97s / frames 57 - 89) */}
        <Sequence from={57} durationInFrames={32}>
          <ViralCaptions
            text="...nyeri di mulut..."
            highlightWord="nyeri di mulut"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (2.97s - 4.87s / frames 89 - 146) */}
        <Sequence from={89} durationInFrames={57}>
          <ViralCaptions
            text="...tapi kerasa di dahi!"
            highlightWord="kerasa di dahi!"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 6→7: Centered at frame 1031 */}
      <Sequence from={1025} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#10b981" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 7: 34.37s - 40.13s (173 frames, 1031 to 1204)
          Voiceover: "Solusinya gampang: tekan lidah bagian bawah yang hangat ke langit-langit mulutmu!"
          Durasi Audio: 5.250s (158 frames) + 15 frames safety margin
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1031} durationInFrames={173}>
        <Scene7_WarmTongueHack />
        <Audio src={staticFile('audio/ep8_voiceover/scene7.mp3')} />

        {/* Dynamic Chunk 1 (0.00s - 1.47s / frames 0 - 44) */}
        <Sequence from={0} durationInFrames={44}>
          <ViralCaptions
            text="Solusinya gampang:"
            highlightWord="Solusinya gampang"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.47s - 2.80s / frames 44 - 84) */}
        <Sequence from={44} durationInFrames={40}>
          <ViralCaptions
            text="...tekan lidah bagian bawah..."
            highlightWord="tekan lidah"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (2.80s - 3.73s / frames 84 - 112) */}
        <Sequence from={84} durationInFrames={28}>
          <ViralCaptions
            text="...yang hangat..."
            highlightWord="yang hangat"
          />
        </Sequence>
        {/* Dynamic Chunk 4 (3.73s - 5.60s / frames 112 - 168) */}
        <Sequence from={112} durationInFrames={56}>
          <ViralCaptions
            text="...ke langit-langit mulutmu!"
            highlightWord="langit-langit mulutmu!"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 7→8: Centered at frame 1204 */}
      <Sequence from={1198} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#facc15" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 8: 40.13s - 44.27s (124 frames, 1204 to 1328)
          Voiceover: "Pernah kena brain freeze pas makan apa nih? Tulis di komentar!"
          Durasi Audio: 3.630s (109 frames) + 15 frames safety margin
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1204} durationInFrames={124}>
        <Scene8_OutroPoll />
        <Audio src={staticFile('audio/ep8_voiceover/scene8.mp3')} />

        {/* Dynamic Chunk 1 (0.00s - 1.27s / frames 0 - 38) */}
        <Sequence from={0} durationInFrames={38}>
          <ViralCaptions
            text="Pernah kena Brain Freeze..."
            highlightWord="Brain Freeze"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.27s - 2.47s / frames 38 - 74) */}
        <Sequence from={38} durationInFrames={36}>
          <ViralCaptions
            text="...pas makan apa nih?"
            highlightWord="makan apa nih?"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (2.47s - 3.97s / frames 74 - 119) */}
        <Sequence from={74} durationInFrames={45}>
          <ViralCaptions
            text="Tulis di komentar! 💬"
            highlightWord="Tulis di komentar!"
          />
        </Sequence>
      </Sequence>

      {/* ── INTERACTIVE TOP PROGRESS BAR WITH RUNNING CAT ── */}
      <ProgressBar />
    </AbsoluteFill>
  );
};
