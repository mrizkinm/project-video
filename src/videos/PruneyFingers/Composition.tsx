import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';

import { Scene1_Hook } from './scenes/Scene1_Hook';
import { Scene2_MythVsFact } from './scenes/Scene2_MythVsFact';
import { Scene3_NerveMechanism } from './scenes/Scene3_NerveMechanism';
import { Scene4_TireTreadTwist } from './scenes/Scene4_TireTreadTwist';
import { Scene5_SeamlessLoop } from './scenes/Scene5_SeamlessLoop';

import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 10: "Jari Keriput di Air Bukan Kemasukan Air?!" (Pruney Fingers)
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS
 * Total Durasi: 1049 frame (34.97 detik) — 5 Scene Padat + Seamless Loop
 *
 * Akustik & Voiceover (public/audio/ep10_voiceover/scene1.mp3 s/d scene5.mp3):
 * - Scene 1: VO 4.52s (136f) + 14f safety = 150f
 * - Scene 2: VO 5.96s (179f) + 15f safety = 194f
 * - Scene 3: VO 8.52s (256f) + 14f safety = 270f
 * - Scene 4: VO 9.09s (273f) + 14f safety = 287f
 * - Scene 5: VO 4.75s (143f) + 5f loop buffer = 148f
 */
export const PruneyFingersVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#030712' }}>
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

      {/* BGM Steady Loop (tanpa fade-out di akhir agar mendukung Seamless Loop) */}
      <Audio
        src={staticFile('audio/bgm/sneaky_snitch.mp3')}
        volume={0.14}
        loop
      />

      {/* SCENE 1: 0 - 150 (5.00s) | VO: 4.52s (136f) + 14f */}
      <Sequence from={0} durationInFrames={150}>
        <Audio src={staticFile('audio/ep10_voiceover/scene1.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.14} />
        <Scene1_Hook />

        <Sequence from={0} durationInFrames={48}>
          <ViralCaptions text="Jari keriput habis berenang" highlightWord="Jari keriput" />
        </Sequence>
        <Sequence from={48} durationInFrames={42}>
          <ViralCaptions text="itu BUKAN karena" highlightWord="BUKAN" />
        </Sequence>
        <Sequence from={90} durationInFrames={60}>
          <ViralCaptions text="kulitmu menyerap air!" highlightWord="menyerap air!" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 1 -> 2 */}
      <Sequence from={144} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#38bdf8" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 2: 150 - 344 (6.47s) | VO: 5.96s (179f) + 15f */}
      <Sequence from={150} durationInFrames={194}>
        <Audio src={staticFile('audio/ep10_voiceover/scene2.mp3')} volume={1.0} />
        <Scene2_MythVsFact />

        <Sequence from={0} durationInFrames={55}>
          <ViralCaptions text="Kebanyakan orang ngira" highlightWord="ngira" />
        </Sequence>
        <Sequence from={55} durationInFrames={70}>
          <ViralCaptions text="kulit mengembang kayak spons." highlightWord="kayak spons." />
        </Sequence>
        <Sequence from={125} durationInFrames={69}>
          <ViralCaptions text="Padahal salah total!" highlightWord="salah total!" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 2 -> 3 */}
      <Sequence from={338} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#6366f1" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 3: 344 - 614 (9.00s) | VO: 8.52s (256f) + 14f */}
      <Sequence from={344} durationInFrames={270}>
        <Audio src={staticFile('audio/ep10_voiceover/scene3.mp3')} volume={1.0} />
        <Scene3_NerveMechanism />

        <Sequence from={0} durationInFrames={42}>
          <ViralCaptions text="Saat kena air lama," highlightWord="air lama," />
        </Sequence>
        <Sequence from={42} durationInFrames={42}>
          <ViralCaptions text="otakmu menyuruh" highlightWord="otakmu" />
        </Sequence>
        <Sequence from={84} durationInFrames={50}>
          <ViralCaptions text="pembuluh darah jari menyempit." highlightWord="menyempit." />
        </Sequence>
        <Sequence from={134} durationInFrames={40}>
          <ViralCaptions text="Kulit luar pun" highlightWord="Kulit luar" />
        </Sequence>
        <Sequence from={174} durationInFrames={42}>
          <ViralCaptions text="tertarik ke dalam" highlightWord="ke dalam" />
        </Sequence>
        <Sequence from={216} durationInFrames={54}>
          <ViralCaptions text="dan melipat jadi keriput." highlightWord="jadi keriput." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 3 -> 4 */}
      <Sequence from={608} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#10b981" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 4: 614 - 901 (9.57s) | VO: 9.09s (273f) + 14f */}
      <Sequence from={614} durationInFrames={287}>
        <Audio src={staticFile('audio/ep10_voiceover/scene4.mp3')} volume={1.0} />
        <Scene4_TireTreadTwist />

        <Sequence from={0} durationInFrames={36}>
          <ViralCaptions text="Tujuannya?" highlightWord="Tujuannya?" />
        </Sequence>
        <Sequence from={36} durationInFrames={50}>
          <ViralCaptions text="Mengubah jarimu jadi" highlightWord="Mengubah jarimu" />
        </Sequence>
        <Sequence from={86} durationInFrames={52}>
          <ViralCaptions text="tapak ban anti-slip!" highlightWord="anti-slip!" />
        </Sequence>
        <Sequence from={138} durationInFrames={54}>
          <ViralCaptions text="Alur keriput membuang air" highlightWord="membuang air" />
        </Sequence>
        <Sequence from={192} durationInFrames={45}>
          <ViralCaptions text="supaya nggak licin" highlightWord="nggak licin" />
        </Sequence>
        <Sequence from={237} durationInFrames={50}>
          <ViralCaptions text="saat pegang benda basah." highlightWord="benda basah." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 4 -> 5 */}
      <Sequence from={895} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#38bdf8" />
      </Sequence>

      {/* SCENE 5: 901 - 1049 (4.93s) | VO: 4.75s (143f) + 5f loop buffer */}
      <Sequence from={901} durationInFrames={148}>
        <Audio src={staticFile('audio/ep10_voiceover/scene5.mp3')} volume={1.0} />
        <Scene5_SeamlessLoop />

        <Sequence from={0} durationInFrames={52}>
          <ViralCaptions text="Jadi kalau ada yang bilang" highlightWord="ada yang bilang" />
        </Sequence>
        <Sequence from={52} durationInFrames={52}>
          <ViralCaptions text="kulitnya kemasukan air," highlightWord="kemasukan air," />
        </Sequence>
        <Sequence from={104} durationInFrames={44}>
          <ViralCaptions text="itulah kenapa..." highlightWord="itulah kenapa..." />
        </Sequence>
      </Sequence>

      {/* Progress Bar */}
      <ProgressBar color="#38bdf8" />
    </AbsoluteFill>
  );
};
