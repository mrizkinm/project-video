import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';

import { Scene1_Hook } from './scenes/Scene1_Hook';
import { Scene2_MythVsGlitch } from './scenes/Scene2_MythVsGlitch';
import { Scene3_TemporalLobe } from './scenes/Scene3_TemporalLobe';
import { Scene4_FatigueHack } from './scenes/Scene4_FatigueHack';
import { Scene5_SeamlessLoop } from './scenes/Scene5_SeamlessLoop';

import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 16: "Kenapa Sering Merasa Deja Vu? Ini Kata Sains!"
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS | 871 frame (29.03 detik)
 * Tersinkron penuh dengan ep16_voiceover/scene1..5.mp3 (+15f safety breathing room).
 */
export const DejaVuEffectVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b0f1d' }}>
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
      <Audio src={staticFile('audio/bgm/lofi_mystery.wav')} volume={0.14} loop />

      {/* SCENE 1: 0.00s - 4.13s (124 frames | audio 3.63s + 15f safety) */}
      <Sequence from={0} durationInFrames={124}>
        <Audio src={staticFile('audio/ep16_voiceover/scene1.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.14} />
        <Scene1_Hook />

        <Sequence from={0} durationInFrames={54}>
          <ViralCaptions text="Rasanya momen ini" highlightWord="momen ini" />
        </Sequence>
        <Sequence from={54} durationInFrames={70}>
          <ViralCaptions text="kayak pernah terjadi sebelumnya?!" highlightWord="sebelumnya?!" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 1 -> 2 */}
      <Sequence from={118} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#8b5cf6" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 2: 4.13s - 9.97s (175 frames | audio 5.33s + 15f safety) */}
      <Sequence from={124} durationInFrames={175}>
        <Audio src={staticFile('audio/ep16_voiceover/scene2.mp3')} volume={1.0} />
        <Scene2_MythVsGlitch />

        <Sequence from={0} durationInFrames={50}>
          <ViralCaptions text="Bukan soal ramalan" highlightWord="ramalan" />
        </Sequence>
        <Sequence from={50} durationInFrames={62}>
          <ViralCaptions text="atau alam semesta paralel," highlightWord="paralel," />
        </Sequence>
        <Sequence from={112} durationInFrames={63}>
          <ViralCaptions text="ini murni glitch memori." highlightWord="glitch memori." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 2 -> 3 */}
      <Sequence from={293} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#38bdf8" />
        <Audio src={staticFile('audio/sfx/chime.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 3: 9.97s - 19.30s (280 frames | audio 8.83s + 15f safety) */}
      <Sequence from={299} durationInFrames={280}>
        <Audio src={staticFile('audio/ep16_voiceover/scene3.mp3')} volume={1.0} />
        <Scene3_TemporalLobe />

        <Sequence from={0} durationInFrames={46}>
          <ViralCaptions text="Saat melihat kejadian baru," highlightWord="kejadian baru," />
        </Sequence>
        <Sequence from={46} durationInFrames={46}>
          <ViralCaptions text="sinyal di lobus temporal" highlightWord="lobus temporal" />
        </Sequence>
        <Sequence from={92} durationInFrames={44}>
          <ViralCaptions text="salah masuk ke jalur" highlightWord="salah masuk" />
        </Sequence>
        <Sequence from={136} durationInFrames={44}>
          <ViralCaptions text="memori jangka panjang." highlightWord="jangka panjang." />
        </Sequence>
        <Sequence from={180} durationInFrames={44}>
          <ViralCaptions text="Otak pun mengira" highlightWord="Otak" />
        </Sequence>
        <Sequence from={224} durationInFrames={56}>
          <ViralCaptions text="momen itu sudah lama." highlightWord="sudah lama." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 3 -> 4 */}
      <Sequence from={573} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#10b981" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 4: 19.30s - 26.17s (206 frames | audio 6.35s + 15f safety) */}
      <Sequence from={579} durationInFrames={206}>
        <Audio src={staticFile('audio/ep16_voiceover/scene4.mp3')} volume={1.0} />
        <Scene4_FatigueHack />

        <Sequence from={0} durationInFrames={48}>
          <ViralCaptions text="Efek ini sering muncul" highlightWord="sering muncul" />
        </Sequence>
        <Sequence from={48} durationInFrames={48}>
          <ViralCaptions text="saat otak lagi lelah" highlightWord="lagi lelah" />
        </Sequence>
        <Sequence from={96} durationInFrames={48}>
          <ViralCaptions text="atau kurang fokus." highlightWord="kurang fokus." />
        </Sequence>
        <Sequence from={144} durationInFrames={62}>
          <ViralCaptions text="Solusinya, cukupi tidurmu." highlightWord="cukupi tidurmu." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 4 -> 5 */}
      <Sequence from={779} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#facc15" />
      </Sequence>

      {/* SCENE 5: 26.17s - 29.03s (86 frames | audio 2.35s + 15f safety) */}
      <Sequence from={785} durationInFrames={86}>
        <Audio src={staticFile('audio/ep16_voiceover/scene5.mp3')} volume={1.0} />
        <Scene5_SeamlessLoop durationInFrames={86} />

        <Sequence from={0} durationInFrames={86}>
          <ViralCaptions text="Nah, itulah alasan kenapa..." highlightWord="alasan kenapa..." />
        </Sequence>
      </Sequence>

      <ProgressBar color="#a78bfa" />
    </AbsoluteFill>
  );
};
