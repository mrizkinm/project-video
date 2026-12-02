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
 * Draft visual preview (1020 frames / 34.00 detik @ 30 FPS) sebelum integrasi voiceover.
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

      <Audio src={staticFile('audio/bgm/lofi_mystery.wav')} volume={0.14} loop />

      {/* SCENE 1: 0.00s - 3.80s (114 frames) */}
      <Sequence from={0} durationInFrames={114}>
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.14} />
        <Scene1_Hook />

        <Sequence from={0} durationInFrames={54}>
          <ViralCaptions text="Rasanya momen ini" highlightWord="momen ini" />
        </Sequence>
        <Sequence from={54} durationInFrames={60}>
          <ViralCaptions text="kayak pernah terjadi sebelumnya?!" highlightWord="sebelumnya?!" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 1 -> 2 */}
      <Sequence from={108} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#8b5cf6" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 2: 3.80s - 9.80s (180 frames) */}
      <Sequence from={114} durationInFrames={180}>
        <Scene2_MythVsGlitch />

        <Sequence from={0} durationInFrames={52}>
          <ViralCaptions text="Bukan soal ramalan" highlightWord="ramalan" />
        </Sequence>
        <Sequence from={52} durationInFrames={64}>
          <ViralCaptions text="atau alam semesta paralel," highlightWord="paralel," />
        </Sequence>
        <Sequence from={116} durationInFrames={64}>
          <ViralCaptions text="ini murni glitch memori." highlightWord="glitch memori." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 2 -> 3 */}
      <Sequence from={288} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#38bdf8" />
        <Audio src={staticFile('audio/sfx/chime.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 3: 9.80s - 21.80s (360 frames) */}
      <Sequence from={294} durationInFrames={360}>
        <Scene3_TemporalLobe />

        <Sequence from={0} durationInFrames={58}>
          <ViralCaptions text="Saat melihat kejadian baru," highlightWord="kejadian baru," />
        </Sequence>
        <Sequence from={58} durationInFrames={60}>
          <ViralCaptions text="sinyal di lobus temporal" highlightWord="lobus temporal" />
        </Sequence>
        <Sequence from={118} durationInFrames={60}>
          <ViralCaptions text="salah masuk ke jalur" highlightWord="salah masuk" />
        </Sequence>
        <Sequence from={178} durationInFrames={56}>
          <ViralCaptions text="memori jangka panjang." highlightWord="jangka panjang." />
        </Sequence>
        <Sequence from={234} durationInFrames={56}>
          <ViralCaptions text="Otak pun mengira" highlightWord="Otak" />
        </Sequence>
        <Sequence from={290} durationInFrames={70}>
          <ViralCaptions text="momen itu sudah lama." highlightWord="sudah lama." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 3 -> 4 */}
      <Sequence from={648} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#10b981" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 4: 21.80s - 31.00s (276 frames) */}
      <Sequence from={654} durationInFrames={276}>
        <Scene4_FatigueHack />

        <Sequence from={0} durationInFrames={66}>
          <ViralCaptions text="Efek ini sering muncul" highlightWord="sering muncul" />
        </Sequence>
        <Sequence from={66} durationInFrames={66}>
          <ViralCaptions text="saat otak lagi lelah" highlightWord="lagi lelah" />
        </Sequence>
        <Sequence from={132} durationInFrames={64}>
          <ViralCaptions text="atau kurang fokus." highlightWord="kurang fokus." />
        </Sequence>
        <Sequence from={196} durationInFrames={80}>
          <ViralCaptions text="Solusinya, cukupi tidurmu." highlightWord="cukupi tidurmu." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 4 -> 5 */}
      <Sequence from={924} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#facc15" />
      </Sequence>

      {/* SCENE 5: 31.00s - 34.00s (90 frames) */}
      <Sequence from={930} durationInFrames={90}>
        <Scene5_SeamlessLoop durationInFrames={90} />

        <Sequence from={0} durationInFrames={90}>
          <ViralCaptions text="Nah, itulah alasan kenapa..." highlightWord="alasan kenapa..." />
        </Sequence>
      </Sequence>

      <ProgressBar color="#a78bfa" />
    </AbsoluteFill>
  );
};
