import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';

import { Scene1_Hook } from './scenes/Scene1_Hook';
import { Scene2_PlaceboEffect } from './scenes/Scene2_PlaceboEffect';
import { Scene3_BrainPharmacy } from './scenes/Scene3_BrainPharmacy';
import { Scene4_NoceboEffect } from './scenes/Scene4_NoceboEffect';
import { Scene5_FilterInfoHack } from './scenes/Scene5_FilterInfoHack';
import { Scene6_SeamlessLoop } from './scenes/Scene6_SeamlessLoop';

import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 15: "Placebo vs Nocebo: Pikiran Bikin Sembuh/Sakit?"
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS | 1058 frame (35.27 detik)
 * Tersinkron penuh dengan ep15_voiceover/scene1..6.mp3 (+15f safety breathing room).
 */
export const PlaceboNoceboVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0b1120' }}>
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
      <Audio src={staticFile('audio/bgm/bgm_mystery.mp3')} volume={0.14} loop />

      {/* SCENE 1: 0.00s - 4.13s (124 frames | audio 3.63s + 15f safety) */}
      <Sequence from={0} durationInFrames={124}>
        <Audio src={staticFile('audio/ep15_voiceover/scene1.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.14} />
        <Scene1_Hook />

        <Sequence from={0} durationInFrames={58}>
          <ViralCaptions text="Baru dioles salep hangat," highlightWord="salep hangat," />
        </Sequence>
        <Sequence from={58} durationInFrames={66}>
          <ViralCaptions text="pegalmu langsung terasa hilang!" highlightWord="hilang!" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 1 -> 2 */}
      <Sequence from={118} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#38bdf8" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 2: 4.13s - 10.67s (196 frames | audio 6.03s + 15f safety) */}
      <Sequence from={124} durationInFrames={196}>
        <Audio src={staticFile('audio/ep15_voiceover/scene2.mp3')} volume={1.0} />
        <Scene2_PlaceboEffect />

        <Sequence from={0} durationInFrames={58}>
          <ViralCaptions text="Ini namanya Efek Placebo:" highlightWord="Efek Placebo:" />
        </Sequence>
        <Sequence from={58} durationInFrames={62}>
          <ViralCaptions text="saat kamu yakin sembuh," highlightWord="yakin sembuh," />
        </Sequence>
        <Sequence from={120} durationInFrames={76}>
          <ViralCaptions text="tubuhmu ikut merespons nyata." highlightWord="merespons nyata." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 2 -> 3 */}
      <Sequence from={314} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#34d399" />
        <Audio src={staticFile('audio/sfx/chime.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 3: 10.67s - 18.80s (244 frames | audio 7.63s + 15f safety) */}
      <Sequence from={320} durationInFrames={244}>
        <Audio src={staticFile('audio/ep15_voiceover/scene3.mp3')} volume={1.0} />
        <Scene3_BrainPharmacy />

        <Sequence from={0} durationInFrames={52}>
          <ViralCaptions text="Keyakinan positif memicu otak" highlightWord="positif" />
        </Sequence>
        <Sequence from={52} durationInFrames={62}>
          <ViralCaptions text="membuka apotek alaminya sendiri," highlightWord="apotek alaminya" />
        </Sequence>
        <Sequence from={114} durationInFrames={60}>
          <ViralCaptions text="lalu melepas hormon endorfin" highlightWord="endorfin" />
        </Sequence>
        <Sequence from={174} durationInFrames={70}>
          <ViralCaptions text="untuk meredam rasa sakit." highlightWord="meredam" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 3 -> 4 */}
      <Sequence from={558} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#ef4444" />
        <Audio src={staticFile('audio/sfx/glitch.wav')} volume={0.12} />
      </Sequence>

      {/* SCENE 4: 18.80s - 26.93s (244 frames | audio 7.63s + 15f safety) */}
      <Sequence from={564} durationInFrames={244}>
        <Audio src={staticFile('audio/ep15_voiceover/scene4.mp3')} volume={1.0} />
        <Scene4_NoceboEffect />

        <Sequence from={0} durationInFrames={48}>
          <ViralCaptions text="Tapi ada kebalikannya," highlightWord="kebalikannya," />
        </Sequence>
        <Sequence from={48} durationInFrames={58}>
          <ViralCaptions text="yaitu Efek Nocebo." highlightWord="Efek Nocebo." />
        </Sequence>
        <Sequence from={106} durationInFrames={64}>
          <ViralCaptions text="Pikiran cemas dan takut" highlightWord="cemas" />
        </Sequence>
        <Sequence from={170} durationInFrames={74}>
          <ViralCaptions text="bisa memicu sakit beneran." highlightWord="sakit beneran." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 4 -> 5 */}
      <Sequence from={802} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#10b981" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 5: 26.93s - 32.50s (167 frames | audio 5.07s + 15f safety) */}
      <Sequence from={808} durationInFrames={167}>
        <Audio src={staticFile('audio/ep15_voiceover/scene5.mp3')} volume={1.0} />
        <Scene5_FilterInfoHack />

        <Sequence from={0} durationInFrames={56}>
          <ViralCaptions text="Jadi kelola ekspektasimu," highlightWord="ekspektasimu," />
        </Sequence>
        <Sequence from={56} durationInFrames={52}>
          <ViralCaptions text="dan jangan telan mentah" highlightWord="jangan telan" />
        </Sequence>
        <Sequence from={108} durationInFrames={59}>
          <ViralCaptions text="info yang bikin panik." highlightWord="bikin panik." />
        </Sequence>
      </Sequence>

      {/* TRANSISI 5 -> 6 */}
      <Sequence from={969} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#facc15" />
      </Sequence>

      {/* SCENE 6: 32.50s - 35.27s (83 frames | audio 2.27s + 15f safety) */}
      <Sequence from={975} durationInFrames={83}>
        <Audio src={staticFile('audio/ep15_voiceover/scene6.mp3')} volume={1.0} />
        <Scene6_SeamlessLoop durationInFrames={83} />

        <Sequence from={0} durationInFrames={83}>
          <ViralCaptions text="Nah, itulah alasan kenapa..." highlightWord="alasan kenapa..." />
        </Sequence>
      </Sequence>

      <ProgressBar color="#facc15" />
    </AbsoluteFill>
  );
};
