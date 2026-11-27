import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';

import { Scene1_Hook } from './scenes/Scene1_Hook';
import { Scene2_EarwormPhenomenon } from './scenes/Scene2_EarwormPhenomenon';
import { Scene3_PhonologicalLoop } from './scenes/Scene3_PhonologicalLoop';
import { Scene4_StopEarwormHack } from './scenes/Scene4_StopEarwormHack';
import { Scene5_SeamlessLoop } from './scenes/Scene5_SeamlessLoop';

import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 13: "Kenapa Lagu Suka Nyangkut di Kepala?" (Earworm Effect)
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS | 925 frame (30.83 detik)
 * Tersinkron penuh dengan ep13_voiceover/scene1..5.mp3 (+15f safety breathing room).
 */
export const EarwormEffectVideo: React.FC = () => {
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

      <Audio src={staticFile('audio/bgm/sneaky_snitch.mp3')} volume={0.14} loop />

      {/* SCENE 1: 0.00s - 4.77s (143 frames | audio 4.28s + 15f safety) */}
      <Sequence from={0} durationInFrames={143}>
        <Audio src={staticFile('audio/ep13_voiceover/scene1.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.14} />
        <Scene1_Hook />

        <Sequence from={0} durationInFrames={46}>
          <ViralCaptions text="Lagi mau fokus," highlightWord="fokus," />
        </Sequence>
        <Sequence from={46} durationInFrames={44}>
          <ViralCaptions text="kok lagu nyebelin ini" highlightWord="lagu" />
        </Sequence>
        <Sequence from={90} durationInFrames={53}>
          <ViralCaptions text="muter terus di kepala?" highlightWord="muter terus" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 1 -> 2 */}
      <Sequence from={137} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#f59e0b" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 2: 4.77s - 11.00s (187 frames | audio 5.72s + 15f safety) */}
      <Sequence from={143} durationInFrames={187}>
        <Audio src={staticFile('audio/ep13_voiceover/scene2.mp3')} volume={1.0} />
        <Scene2_EarwormPhenomenon />

        <Sequence from={0} durationInFrames={42}>
          <ViralCaptions text="Fenomena ini disebut" highlightWord="disebut" />
        </Sequence>
        <Sequence from={42} durationInFrames={54}>
          <ViralCaptions text="Earworm, saat otakmu" highlightWord="Earworm," />
        </Sequence>
        <Sequence from={96} durationInFrames={44}>
          <ViralCaptions text="terjebak memutar lagu" highlightWord="memutar lagu" />
        </Sequence>
        <Sequence from={140} durationInFrames={47}>
          <ViralCaptions text="yang belum selesai." highlightWord="belum selesai." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 2 -> 3 */}
      <Sequence from={324} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#fb7185" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 3: 11.00s - 19.93s (268 frames | audio 8.44s + 15f safety) */}
      <Sequence from={330} durationInFrames={268}>
        <Audio src={staticFile('audio/ep13_voiceover/scene3.mp3')} volume={1.0} />
        <Scene3_PhonologicalLoop />

        <Sequence from={0} durationInFrames={42}>
          <ViralCaptions text="Otak punya sistem" highlightWord="sistem" />
        </Sequence>
        <Sequence from={42} durationInFrames={40}>
          <ViralCaptions text="pengingat suara bernama" highlightWord="pengingat suara" />
        </Sequence>
        <Sequence from={82} durationInFrames={33}>
          <ViralCaptions text="Phonological Loop." highlightWord="Phonological Loop." />
        </Sequence>
        <Sequence from={115} durationInFrames={50}>
          <ViralCaptions text="Karena lagunya terpotong," highlightWord="terpotong," />
        </Sequence>
        <Sequence from={165} durationInFrames={45}>
          <ViralCaptions text="otak terus mengulang" highlightWord="mengulang" />
        </Sequence>
        <Sequence from={210} durationInFrames={58}>
          <ViralCaptions text="biar terasa tuntas." highlightWord="tuntas." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 3 -> 4 */}
      <Sequence from={592} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#10b981" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 4: 19.93s - 28.00s (242 frames | audio 7.55s + 15f safety) */}
      <Sequence from={598} durationInFrames={242}>
        <Audio src={staticFile('audio/ep13_voiceover/scene4.mp3')} volume={1.0} />
        <Scene4_StopEarwormHack />

        <Sequence from={0} durationInFrames={52}>
          <ViralCaptions text="Cara menghentikannya gampang:" highlightWord="gampang:" />
        </Sequence>
        <Sequence from={52} durationInFrames={40}>
          <ViralCaptions text="kunyah permen karet" highlightWord="permen karet" />
        </Sequence>
        <Sequence from={92} durationInFrames={43}>
          <ViralCaptions text="untuk mengganggu loop," highlightWord="loop," />
        </Sequence>
        <Sequence from={135} durationInFrames={41}>
          <ViralCaptions text="atau putar lagunya" highlightWord="putar lagunya" />
        </Sequence>
        <Sequence from={176} durationInFrames={66}>
          <ViralCaptions text="sampai benar-benar habis!" highlightWord="habis!" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 4 -> 5 */}
      <Sequence from={834} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#facc15" />
      </Sequence>

      {/* SCENE 5: 28.00s - 30.83s (85 frames | audio 2.35s + 15f safety) */}
      <Sequence from={840} durationInFrames={85}>
        <Audio src={staticFile('audio/ep13_voiceover/scene5.mp3')} volume={1.0} />
        <Scene5_SeamlessLoop />

        <Sequence from={0} durationInFrames={42}>
          <ViralCaptions text="Jadi kalau besok" highlightWord="kalau besok" />
        </Sequence>
        <Sequence from={42} durationInFrames={43}>
          <ViralCaptions text="ada nada yang..." highlightWord="nada yang..." />
        </Sequence>
      </Sequence>

      <ProgressBar color="#facc15" />
    </AbsoluteFill>
  );
};
