import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
} from 'remotion';

// Import 8 Dedicated Scenes
import { Scene1_ColdGoosebumps } from './scenes/Scene1_ColdGoosebumps';
import { Scene2_TwoTypesParadox } from './scenes/Scene2_TwoTypesParadox';
import { Scene3_ArrectorPiliAnatomy } from './scenes/Scene3_ArrectorPiliAnatomy';
import { Scene4_EvolutionaryShield } from './scenes/Scene4_EvolutionaryShield';
import { Scene5_MusicalFrissonDopamine } from './scenes/Scene5_MusicalFrissonDopamine';
import { Scene6_EmotionalChills } from './scenes/Scene6_EmotionalChills';
import { Scene7_HalfPopulationStat } from './scenes/Scene7_HalfPopulationStat';
import { Scene8_OutroPoll } from './scenes/Scene8_OutroPoll';

// Shared Components
import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 9: "Kenapa Kita Merinding? (Kedinginan vs Terpukau Musik)"
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS
 * Total Durasi: 1813 frame (60.43 detik)
 * Sinkronisasi Audio: 100% Verbatim & Acoustic Pause Alignment + 15f safety buffer per scene
 */
export const MerindingFrissonVideo: React.FC = () => {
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
        loop
        volume={(f) => {
          if (f > 1725) {
            return interpolate(f, [1725, 1813], [0.12, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }
          return 0.12;
        }}
      />

      {/* ══════════════════════════════════════════════════════════════
          SCENE 1: 0.00s - 6.30s (189 frames, 0 to 189 | Audio: 5.80s / 174f + 15f buffer)
          Voiceover: "Pernah nggak, kamu tiba-tiba merinding pas kedinginan, tapi juga merinding pas dengar lagu favorit?"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={189}>
        <Scene1_ColdGoosebumps />
        <Audio src={staticFile('audio/ep9_voiceover/scene1.mp3')} volume={1.0} />

        <Sequence from={0} durationInFrames={26}>
          <ViralCaptions text="Pernah nggak," highlightWord="Pernah" />
        </Sequence>
        <Sequence from={26} durationInFrames={36}>
          <ViralCaptions text="kamu tiba-tiba merinding" highlightWord="merinding" />
        </Sequence>
        <Sequence from={62} durationInFrames={32}>
          <ViralCaptions text="pas kedinginan," highlightWord="kedinginan," />
        </Sequence>
        <Sequence from={94} durationInFrames={42}>
          <ViralCaptions text="tapi juga merinding" highlightWord="merinding" />
        </Sequence>
        <Sequence from={136} durationInFrames={53}>
          <ViralCaptions text="pas dengar lagu favorit?" highlightWord="lagu favorit?" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 1→2 */}
      <Sequence from={183} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#38bdf8" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.12} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 2: 6.30s - 12.23s (178 frames, 189 to 367 | Audio: 5.41s / 163f + 15f buffer)
          Voiceover: "Dua sensasi ini kelihatannya sama, tapi asalnya ternyata beda jauh!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={189} durationInFrames={178}>
        <Scene2_TwoTypesParadox />
        <Audio src={staticFile('audio/ep9_voiceover/scene2.mp3')} volume={1.0} />

        <Sequence from={0} durationInFrames={36}>
          <ViralCaptions text="Dua sensasi ini" highlightWord="Dua sensasi" />
        </Sequence>
        <Sequence from={36} durationInFrames={36}>
          <ViralCaptions text="kelihatannya sama," highlightWord="sama," />
        </Sequence>
        <Sequence from={72} durationInFrames={42}>
          <ViralCaptions text="tapi asalnya" highlightWord="asalnya" />
        </Sequence>
        <Sequence from={114} durationInFrames={64}>
          <ViralCaptions text="ternyata beda jauh!" highlightWord="beda jauh!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 2→3 */}
      <Sequence from={361} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#a855f7" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.12} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 3: 12.23s - 22.23s (300 frames, 367 to 667 | Audio: 9.48s / 285f + 15f buffer)
          Voiceover: "Saat kedinginan, otak memicu refleks piloerection. Otot kecil bernama arrector pili berkontraksi, menarik folikel bulu berdiri tegak."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={367} durationInFrames={300}>
        <Scene3_ArrectorPiliAnatomy />
        <Audio src={staticFile('audio/ep9_voiceover/scene3.mp3')} volume={1.0} />

        <Sequence from={0} durationInFrames={34}>
          <ViralCaptions text="Saat kedinginan," highlightWord="kedinginan," />
        </Sequence>
        <Sequence from={34} durationInFrames={36}>
          <ViralCaptions text="otak memicu" highlightWord="otak" />
        </Sequence>
        <Sequence from={70} durationInFrames={40}>
          <ViralCaptions text="refleks piloerection." highlightWord="piloerection." />
        </Sequence>
        <Sequence from={110} durationInFrames={48}>
          <ViralCaptions text="Otot kecil bernama" highlightWord="Otot kecil" />
        </Sequence>
        <Sequence from={158} durationInFrames={52}>
          <ViralCaptions text="arrector pili berkontraksi," highlightWord="arrector pili" />
        </Sequence>
        <Sequence from={210} durationInFrames={42}>
          <ViralCaptions text="menarik folikel bulu" highlightWord="folikel bulu" />
        </Sequence>
        <Sequence from={252} durationInFrames={48}>
          <ViralCaptions text="berdiri tegak." highlightWord="tegak." />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 3→4 */}
      <Sequence from={661} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#f59e0b" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.12} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 4: 22.23s - 31.50s (278 frames, 667 to 945 | Audio: 8.75s / 263f + 15f buffer)
          Voiceover: "Dulu pada nenek moyang kita, bulu tegak ini menjebak lapisan udara hangat biar nggak beku. Refleks purba ini masih tersisa di tubuh kita!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={667} durationInFrames={278}>
        <Scene4_EvolutionaryShield />
        <Audio src={staticFile('audio/ep9_voiceover/scene4.mp3')} volume={1.0} />

        <Sequence from={0} durationInFrames={30}>
          <ViralCaptions text="Dulu pada" highlightWord="Dulu" />
        </Sequence>
        <Sequence from={30} durationInFrames={31}>
          <ViralCaptions text="nenek moyang kita," highlightWord="nenek moyang" />
        </Sequence>
        <Sequence from={61} durationInFrames={38}>
          <ViralCaptions text="bulu tegak ini" highlightWord="bulu tegak" />
        </Sequence>
        <Sequence from={99} durationInFrames={42}>
          <ViralCaptions text="menjebak lapisan udara hangat" highlightWord="udara hangat" />
        </Sequence>
        <Sequence from={141} durationInFrames={32}>
          <ViralCaptions text="biar nggak beku." highlightWord="beku." />
        </Sequence>
        <Sequence from={173} durationInFrames={40}>
          <ViralCaptions text="Refleks purba ini" highlightWord="Refleks purba" />
        </Sequence>
        <Sequence from={213} durationInFrames={32}>
          <ViralCaptions text="masih tersisa" highlightWord="tersisa" />
        </Sequence>
        <Sequence from={245} durationInFrames={33}>
          <ViralCaptions text="di tubuh kita!" highlightWord="tubuh kita!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 4→5 */}
      <Sequence from={939} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#f472b6" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.12} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 5: 31.50s - 40.07s (257 frames, 945 to 1202 | Audio: 8.05s / 242f + 15f buffer)
          Voiceover: "Tapi merinding karena musik? Itu namanya musical frisson! Melodi klimaks membanjiri otak dengan hormon dopamin."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={945} durationInFrames={257}>
        <Scene5_MusicalFrissonDopamine />
        <Audio src={staticFile('audio/ep9_voiceover/scene5.mp3')} volume={1.0} />

        <Sequence from={0} durationInFrames={30}>
          <ViralCaptions text="Tapi merinding" highlightWord="merinding" />
        </Sequence>
        <Sequence from={30} durationInFrames={32}>
          <ViralCaptions text="karena musik?" highlightWord="musik?" />
        </Sequence>
        <Sequence from={62} durationInFrames={34}>
          <ViralCaptions text="Itu namanya" highlightWord="namanya" />
        </Sequence>
        <Sequence from={96} durationInFrames={40}>
          <ViralCaptions text="musical frisson!" highlightWord="musical frisson!" />
        </Sequence>
        <Sequence from={136} durationInFrames={38}>
          <ViralCaptions text="Melodi klimaks" highlightWord="klimaks" />
        </Sequence>
        <Sequence from={174} durationInFrames={38}>
          <ViralCaptions text="membanjiri otak" highlightWord="otak" />
        </Sequence>
        <Sequence from={212} durationInFrames={45}>
          <ViralCaptions text="dengan hormon dopamin." highlightWord="dopamin." />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 5→6 */}
      <Sequence from={1196} durationInFrames={12}>
        <SceneTransition type="slide-up" durationFrames={12} color="#8b5cf6" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.12} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 6: 40.07s - 46.37s (189 frames, 1202 to 1391 | Audio: 5.80s / 174f + 15f buffer)
          Voiceover: "Lonjakan emosi ini mengirim sinyal getar lewat saraf tulang belakang sampai ke kulit lenganmu."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1202} durationInFrames={189}>
        <Scene6_EmotionalChills />
        <Audio src={staticFile('audio/ep9_voiceover/scene6.mp3')} volume={1.0} />

        <Sequence from={0} durationInFrames={45}>
          <ViralCaptions text="Lonjakan emosi ini" highlightWord="emosi ini" />
        </Sequence>
        <Sequence from={45} durationInFrames={46}>
          <ViralCaptions text="mengirim sinyal getar" highlightWord="sinyal getar" />
        </Sequence>
        <Sequence from={91} durationInFrames={48}>
          <ViralCaptions text="lewat saraf tulang belakang" highlightWord="tulang belakang" />
        </Sequence>
        <Sequence from={139} durationInFrames={50}>
          <ViralCaptions text="sampai ke kulit lenganmu." highlightWord="kulit lenganmu." />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 6→7 */}
      <Sequence from={1385} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#f59e0b" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.12} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 7: 46.37s - 53.07s (201 frames, 1391 to 1592 | Audio: 6.19s / 186f + 15f buffer)
          Voiceover: "Uniknya, cuma separuh manusia di dunia yang punya koneksi saraf sepeka ini terhadap melodi lagu."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1391} durationInFrames={201}>
        <Scene7_HalfPopulationStat />
        <Audio src={staticFile('audio/ep9_voiceover/scene7.mp3')} volume={1.0} />

        <Sequence from={0} durationInFrames={28}>
          <ViralCaptions text="Uniknya," highlightWord="Uniknya," />
        </Sequence>
        <Sequence from={28} durationInFrames={46}>
          <ViralCaptions text="cuma separuh manusia" highlightWord="separuh manusia" />
        </Sequence>
        <Sequence from={74} durationInFrames={44}>
          <ViralCaptions text="di dunia yang punya" highlightWord="di dunia" />
        </Sequence>
        <Sequence from={118} durationInFrames={42}>
          <ViralCaptions text="koneksi saraf sepeka ini" highlightWord="sepeka ini" />
        </Sequence>
        <Sequence from={160} durationInFrames={41}>
          <ViralCaptions text="terhadap melodi lagu." highlightWord="melodi lagu." />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 7→8 */}
      <Sequence from={1586} durationInFrames={12}>
        <SceneTransition type="zoom-out" durationFrames={12} color="#facc15" />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.12} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 8: 53.07s - 60.43s (221 frames, 1592 to 1813 | Audio: 6.84s / 206f + 15f buffer)
          Voiceover: "Kamu tim yang gampang merinding atau kebal? Coba tulis lagu pemicumu di komentar, dan follow Tiba-Tiba Paham!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1592} durationInFrames={221}>
        <Scene8_OutroPoll />
        <Audio src={staticFile('audio/ep9_voiceover/scene8.mp3')} volume={1.0} />

        <Sequence from={0} durationInFrames={38}>
          <ViralCaptions text="Kamu tim yang" highlightWord="Kamu tim" />
        </Sequence>
        <Sequence from={38} durationInFrames={42}>
          <ViralCaptions text="gampang merinding atau kebal?" highlightWord="merinding" />
        </Sequence>
        <Sequence from={80} durationInFrames={36}>
          <ViralCaptions text="Coba tulis lagu pemicumu" highlightWord="lagu pemicumu" />
        </Sequence>
        <Sequence from={116} durationInFrames={28}>
          <ViralCaptions text="di komentar," highlightWord="komentar," />
        </Sequence>
        <Sequence from={144} durationInFrames={77}>
          <ViralCaptions text="dan follow Tiba-Tiba Paham!" highlightWord="Tiba-Tiba Paham!" />
        </Sequence>
      </Sequence>

      {/* 📊 PROGRESS BAR */}
      <ProgressBar />
    </AbsoluteFill>
  );
};
