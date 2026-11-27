import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';

import { Scene1_Hook } from './scenes/Scene1_Hook';
import { Scene2_Diagnosis } from './scenes/Scene2_Diagnosis';
import { Scene3_BrainMechanism } from './scenes/Scene3_BrainMechanism';
import { Scene4_SolutionHack } from './scenes/Scene4_SolutionHack';
import { Scene5_SeamlessLoop } from './scenes/Scene5_SeamlessLoop';

import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 11: "Kenapa Malah Begadang Scroll HP Padahal Ngantuk?" (Revenge Bedtime Procrastination)
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS
 * Total Durasi: 1022 frame (34.07 detik) — 5 Scene Padat + Pixel-Aligned Seamless Loop
 *
 * Akustik & Voiceover (public/audio/ep11_voiceover/scene1.mp3 s/d scene5.mp3):
 * - Scene 1: VO 5.72s (172f) + 14f safety = 186f
 * - Scene 2: VO 5.33s (160f) + 14f safety = 174f
 * - Scene 3: VO 10.27s (309f) + 14f safety = 323f
 * - Scene 4: VO 7.71s (232f) + 14f safety = 246f
 * - Scene 5: VO 2.93s (88f) + 5f loop buffer = 93f
 */
export const RevengeBedtimeVideo: React.FC = () => {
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

      {/* BGM Lo-Fi Mystery Steady Loop (tanpa fade-out di akhir agar Seamless Loop mulus) */}
      <Audio
        src={staticFile('audio/bgm/lofi_mystery.wav')}
        volume={0.14}
        loop
      />

      {/* SCENE 1: 0 - 186 (6.20s) | VO: 5.72s (172f) + 14f */}
      <Sequence from={0} durationInFrames={186}>
        <Audio src={staticFile('audio/ep11_voiceover/scene1.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.14} />
        <Scene1_Hook />

        <Sequence from={0} durationInFrames={44}>
          <ViralCaptions text="Mata udah sepet" highlightWord="sepet" />
        </Sequence>
        <Sequence from={44} durationInFrames={38}>
          <ViralCaptions text="minta tidur," highlightWord="tidur," />
        </Sequence>
        <Sequence from={82} durationInFrames={46}>
          <ViralCaptions text="tapi kenapa tangan" highlightWord="tangan" />
        </Sequence>
        <Sequence from={128} durationInFrames={58}>
          <ViralCaptions text="masih scroll sampai malam?" highlightWord="scroll" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 1 -> 2 */}
      <Sequence from={180} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#38bdf8" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 2: 186 - 360 (5.80s) | VO: 5.33s (160f) + 14f */}
      <Sequence from={186} durationInFrames={174}>
        <Audio src={staticFile('audio/ep11_voiceover/scene2.mp3')} volume={1.0} />
        <Scene2_Diagnosis />

        <Sequence from={0} durationInFrames={40}>
          <ViralCaptions text="Itu bukan sekadar" highlightWord="bukan sekadar" />
        </Sequence>
        <Sequence from={40} durationInFrames={38}>
          <ViralCaptions text="malas tidur—" highlightWord="malas tidur—" />
        </Sequence>
        <Sequence from={78} durationInFrames={42}>
          <ViralCaptions text="sains menyebutnya" highlightWord="sains" />
        </Sequence>
        <Sequence from={120} durationInFrames={54}>
          <ViralCaptions text="Balas Dendam Waktu Tidur!" highlightWord="Balas Dendam" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 2 -> 3 */}
      <Sequence from={354} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#8b5cf6" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 3: 360 - 683 (10.77s) | VO: 10.27s (309f) + 14f */}
      <Sequence from={360} durationInFrames={323}>
        <Audio src={staticFile('audio/ep11_voiceover/scene3.mp3')} volume={1.0} />
        <Scene3_BrainMechanism />

        <Sequence from={0} durationInFrames={48}>
          <ViralCaptions text="Karena siangmu habis" highlightWord="siangmu habis" />
        </Sequence>
        <Sequence from={48} durationInFrames={55}>
          <ViralCaptions text="diatur kerjaan dan tugas," highlightWord="kerjaan dan tugas," />
        </Sequence>
        <Sequence from={103} durationInFrames={52}>
          <ViralCaptions text="otakmu kehilangan kendali." highlightWord="kehilangan kendali." />
        </Sequence>
        <Sequence from={155} durationInFrames={48}>
          <ViralCaptions text="Jadi pas malam," highlightWord="pas malam," />
        </Sequence>
        <Sequence from={203} durationInFrames={58}>
          <ViralCaptions text="otak mencuri jam tidur" highlightWord="mencuri jam tidur" />
        </Sequence>
        <Sequence from={261} durationInFrames={62}>
          <ViralCaptions text="demi cari dopamin!" highlightWord="dopamin!" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 3 -> 4 */}
      <Sequence from={677} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#10b981" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.14} />
      </Sequence>

      {/* SCENE 4: 683 - 929 (8.20s) | VO: 7.71s (232f) + 14f */}
      <Sequence from={683} durationInFrames={246}>
        <Audio src={staticFile('audio/ep11_voiceover/scene4.mp3')} volume={1.0} />
        <Scene4_SolutionHack />

        <Sequence from={0} durationInFrames={35}>
          <ViralCaptions text="Cara memutusnya?" highlightWord="memutusnya?" />
        </Sequence>
        <Sequence from={35} durationInFrames={40}>
          <ViralCaptions text="Kasih otakmu jatah" highlightWord="jatah" />
        </Sequence>
        <Sequence from={75} durationInFrames={45}>
          <ViralCaptions text="me-time 15 menit" highlightWord="15 menit" />
        </Sequence>
        <Sequence from={120} durationInFrames={42}>
          <ViralCaptions text="sebelum naik kasur—" highlightWord="naik kasur—" />
        </Sequence>
        <Sequence from={162} durationInFrames={38}>
          <ViralCaptions text="dan taruh HP" highlightWord="taruh HP" />
        </Sequence>
        <Sequence from={200} durationInFrames={46}>
          <ViralCaptions text="di luar jangkauan tangan!" highlightWord="luar jangkauan" />
        </Sequence>
      </Sequence>

      {/* TRANSISI 4 -> 5 */}
      <Sequence from={923} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#38bdf8" />
      </Sequence>

      {/* SCENE 5: 929 - 1022 (3.10s) | VO: 2.93s (88f) + 5f loop buffer */}
      <Sequence from={929} durationInFrames={93}>
        <Audio src={staticFile('audio/ep11_voiceover/scene5.mp3')} volume={1.0} />
        <Scene5_SeamlessLoop />

        <Sequence from={0} durationInFrames={46}>
          <ViralCaptions text="Kalau dibiarkan terus," highlightWord="dibiarkan terus," />
        </Sequence>
        <Sequence from={46} durationInFrames={47}>
          <ViralCaptions text="besok malamnya..." highlightWord="besok malamnya..." />
        </Sequence>
      </Sequence>

      <ProgressBar color="#38bdf8" />
    </AbsoluteFill>
  );
};
