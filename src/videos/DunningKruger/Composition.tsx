import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';

import { Scene1_Hook } from './scenes/Scene1_Hook';
import { Scene2_MountStupid } from './scenes/Scene2_MountStupid';
import { Scene3_BlindSpotMechanism } from './scenes/Scene3_BlindSpotMechanism';
import { Scene4_KeepLearningHack } from './scenes/Scene4_KeepLearningHack';
import { Scene5_SeamlessLoop } from './scenes/Scene5_SeamlessLoop';

import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 14: "Efek Dunning-Kruger: Ilmu Dikit Malah Sok Tahu?"
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS | 904 frame (30.13 detik)
 * Tersinkron penuh dengan ep14_voiceover/scene1..5.mp3 (+15f safety breathing room).
 */
export const DunningKrugerVideo: React.FC = () => {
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

      {/* SCENE 1: 0.00s - 4.70s (141 frames | audio 4.21s + 15f safety) */}
      <Sequence from={0} durationInFrames={141}>
        <Audio src={staticFile('audio/ep14_voiceover/scene1.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.14} />
        <Scene1_Hook />

        <Sequence from={0} durationInFrames={38}>
          <ViralCaptions text="Kenapa orang yang" highlightWord="orang" />
        </Sequence>
        <Sequence from={38} durationInFrames={37}>
          <ViralCaptions text="ilmunya baru sedikit," highlightWord="baru sedikit," />
        </Sequence>
        <Sequence from={75} durationInFrames={66}>
          <ViralCaptions text="justru paling sok tahu?" highlightWord="sok tahu?" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 1 -> 2 */}
      <Sequence from={135} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#f59e0b" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 2: 4.70s - 11.80s (213 frames | audio 6.61s + 15f safety) */}
      <Sequence from={141} durationInFrames={213}>
        <Audio src={staticFile('audio/ep14_voiceover/scene2.mp3')} volume={1.0} />
        <Scene2_MountStupid />

        <Sequence from={0} durationInFrames={42}>
          <ViralCaptions text="Ini jebakan psikologi" highlightWord="psikologi" />
        </Sequence>
        <Sequence from={42} durationInFrames={54}>
          <ViralCaptions text="bernama Dunning-Kruger Effect," highlightWord="Dunning-Kruger" />
        </Sequence>
        <Sequence from={96} durationInFrames={66}>
          <ViralCaptions text="saat percaya diri melesat" highlightWord="percaya diri" />
        </Sequence>
        <Sequence from={162} durationInFrames={51}>
          <ViralCaptions text="di puncak kebodohan." highlightWord="kebodohan." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 2 -> 3 */}
      <Sequence from={348} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#38bdf8" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 3: 11.80s - 20.10s (249 frames | audio 7.81s + 15f safety) */}
      <Sequence from={354} durationInFrames={249}>
        <Audio src={staticFile('audio/ep14_voiceover/scene3.mp3')} volume={1.0} />
        <Scene3_BlindSpotMechanism />

        <Sequence from={0} durationInFrames={36}>
          <ViralCaptions text="Untuk sadar kalau" highlightWord="sadar" />
        </Sequence>
        <Sequence from={36} durationInFrames={32}>
          <ViralCaptions text="kita belum tahu," highlightWord="belum tahu," />
        </Sequence>
        <Sequence from={68} durationInFrames={36}>
          <ViralCaptions text="otak butuh ilmu" highlightWord="butuh ilmu" />
        </Sequence>
        <Sequence from={104} durationInFrames={36}>
          <ViralCaptions text="yang cukup dulu." highlightWord="cukup dulu." />
        </Sequence>
        <Sequence from={140} durationInFrames={42}>
          <ViralCaptions text="Kalau ilmunya minim," highlightWord="minim," />
        </Sequence>
        <Sequence from={182} durationInFrames={67}>
          <ViralCaptions text="titik butanya nggak terlihat." highlightWord="titik butanya" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 3 -> 4 */}
      <Sequence from={597} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#10b981" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 4: 20.10s - 26.63s (196 frames | audio 6.03s + 15f safety) */}
      <Sequence from={603} durationInFrames={196}>
        <Audio src={staticFile('audio/ep14_voiceover/scene4.mp3')} volume={1.0} />
        <Scene4_KeepLearningHack />

        <Sequence from={0} durationInFrames={43}>
          <ViralCaptions text="Cara keluarnya simpel:" highlightWord="simpel:" />
        </Sequence>
        <Sequence from={43} durationInFrames={53}>
          <ViralCaptions text="jangan berhenti di puncak," highlightWord="di puncak," />
        </Sequence>
        <Sequence from={96} durationInFrames={44}>
          <ViralCaptions text="tetap rendah hati" highlightWord="rendah hati" />
        </Sequence>
        <Sequence from={140} durationInFrames={56}>
          <ViralCaptions text="dan terus gali ilmu." highlightWord="gali ilmu." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 4 -> 5 */}
      <Sequence from={793} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#facc15" />
      </Sequence>

      {/* SCENE 5: 26.63s - 30.13s (105 frames | audio 3.00s + 15f safety) */}
      <Sequence from={799} durationInFrames={105}>
        <Audio src={staticFile('audio/ep14_voiceover/scene5.mp3')} volume={1.0} />
        <Scene5_SeamlessLoop />

        <Sequence from={0} durationInFrames={43}>
          <ViralCaptions text="Jadi hati-hati," highlightWord="hati-hati," />
        </Sequence>
        <Sequence from={43} durationInFrames={62}>
          <ViralCaptions text="jangan-jangan kita..." highlightWord="kita..." />
        </Sequence>
      </Sequence>

      <ProgressBar color="#facc15" />
    </AbsoluteFill>
  );
};
