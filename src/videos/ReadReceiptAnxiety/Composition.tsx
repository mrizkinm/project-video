import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';

import { Scene1_Hook } from './scenes/Scene1_Hook';
import { Scene2_NegativityBias } from './scenes/Scene2_NegativityBias';
import { Scene3_AmygdalaMechanism } from './scenes/Scene3_AmygdalaMechanism';
import { Scene4_RealityCheckHack } from './scenes/Scene4_RealityCheckHack';
import { Scene5_SeamlessLoop } from './scenes/Scene5_SeamlessLoop';

import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 12: "Kenapa Chat Di-Read Doang Bikin Overthinking?" (Read Receipt Anxiety)
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Gaya Visual: Gaya Atmosferik Khas Tiba-Tiba Paham (Setting Kamar Nyata + ParticleBackground)
 *              + Motion Polish (Squash-and-Stretch, Gravity Drop-In, 16f Crossfade)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS
 * Durasi Total: 965 frame (32.17 detik) — Tersinkron penuh dengan ep12_voiceover/scene1..5.mp3 (+14..16f breathing room)
 */
export const ReadReceiptAnxietyVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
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

      {/* BGM Steady Loop (tanpa fade-out di akhir agar Seamless Loop mulus) */}
      <Audio
        src={staticFile('audio/bgm/sneaky_snitch.mp3')}
        volume={0.14}
        loop
      />

      {/* SCENE 1: 0.00s - 4.27s (128 frames | audio 3.79s + 14f safety) */}
      <Sequence from={0} durationInFrames={128}>
        <Audio src={staticFile('audio/ep12_voiceover/scene1.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.14} />
        <Scene1_Hook />

        <Sequence from={0} durationInFrames={32}>
          <ViralCaptions text="Chat cuma di-read" highlightWord="di-read" />
        </Sequence>
        <Sequence from={32} durationInFrames={32}>
          <ViralCaptions text="tanpa dibalas," highlightWord="tanpa dibalas," />
        </Sequence>
        <Sequence from={64} durationInFrames={64}>
          <ViralCaptions text="kenapa langsung overthinking?" highlightWord="overthinking?" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 1 -> 2 */}
      <Sequence from={122} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#6366f1" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 2: 4.27s - 10.27s (180 frames | audio 5.49s + 15f safety) */}
      <Sequence from={128} durationInFrames={180}>
        <Audio src={staticFile('audio/ep12_voiceover/scene2.mp3')} volume={1.0} />
        <Scene2_NegativityBias />

        <Sequence from={0} durationInFrames={60}>
          <ViralCaptions text="Padahal dia cuma sibuk," highlightWord="cuma sibuk," />
        </Sequence>
        <Sequence from={60} durationInFrames={55}>
          <ViralCaptions text="tapi otakmu langsung" highlightWord="otakmu" />
        </Sequence>
        <Sequence from={115} durationInFrames={65}>
          <ViralCaptions text="kena jebakan Negativity Bias!" highlightWord="Negativity Bias!" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 2 -> 3 */}
      <Sequence from={302} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#7c3aed" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 3: 10.27s - 18.77s (255 frames | audio 7.97s + 16f safety) */}
      <Sequence from={308} durationInFrames={255}>
        <Audio src={staticFile('audio/ep12_voiceover/scene3.mp3')} volume={1.0} />
        <Scene3_AmygdalaMechanism />

        <Sequence from={0} durationInFrames={42}>
          <ViralCaptions text="Karena teks nggak punya" highlightWord="teks" />
        </Sequence>
        <Sequence from={42} durationInFrames={46}>
          <ViralCaptions text="nada suara atau ekspresi," highlightWord="ekspresi," />
        </Sequence>
        <Sequence from={88} durationInFrames={42}>
          <ViralCaptions text="amigdala di otak" highlightWord="amigdala" />
        </Sequence>
        <Sequence from={130} durationInFrames={42}>
          <ViralCaptions text="menyalakan alarm bahaya" highlightWord="alarm bahaya" />
        </Sequence>
        <Sequence from={172} durationInFrames={36}>
          <ViralCaptions text="dan memutar" highlightWord="memutar" />
        </Sequence>
        <Sequence from={208} durationInFrames={47}>
          <ViralCaptions text="skenario terburuk!" highlightWord="terburuk!" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 3 -> 4 */}
      <Sequence from={557} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#10b981" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 4: 18.77s - 28.60s (295 frames | audio 9.33s + 15f safety) */}
      <Sequence from={563} durationInFrames={295}>
        <Audio src={staticFile('audio/ep12_voiceover/scene4.mp3')} volume={1.0} />
        <Scene4_RealityCheckHack />

        <Sequence from={0} durationInFrames={39}>
          <ViralCaptions text="Biar nggak kebawa panik," highlightWord="kebawa panik," />
        </Sequence>
        <Sequence from={39} durationInFrames={51}>
          <ViralCaptions text="pakai Aturan 10 Detik:" highlightWord="10 Detik:" />
        </Sequence>
        <Sequence from={90} durationInFrames={52}>
          <ViralCaptions text="tarik napas dulu," highlightWord="tarik napas" />
        </Sequence>
        <Sequence from={142} durationInFrames={62}>
          <ViralCaptions text="ingat orang bisa sibuk," highlightWord="bisa sibuk," />
        </Sequence>
        <Sequence from={204} durationInFrames={44}>
          <ViralCaptions text="atau lupa balas" highlightWord="lupa balas" />
        </Sequence>
        <Sequence from={248} durationInFrames={47}>
          <ViralCaptions text="tanpa benci kamu." highlightWord="benci kamu." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 4 -> 5 */}
      <Sequence from={852} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#38bdf8" />
      </Sequence>

      {/* SCENE 5: 28.60s - 32.17s (107 frames | audio 3.08s + 15f safety) — Pixel-Aligned Seamless Loop */}
      <Sequence from={858} durationInFrames={107}>
        <Audio src={staticFile('audio/ep12_voiceover/scene5.mp3')} volume={1.0} />
        <Scene5_SeamlessLoop />

        <Sequence from={0} durationInFrames={54}>
          <ViralCaptions text="Jadi lain kali kalau" highlightWord="lain kali" />
        </Sequence>
        <Sequence from={54} durationInFrames={53}>
          <ViralCaptions text="melihat status itu..." highlightWord="status itu..." />
        </Sequence>
      </Sequence>

      <ProgressBar color="#38bdf8" />
    </AbsoluteFill>
  );
};
