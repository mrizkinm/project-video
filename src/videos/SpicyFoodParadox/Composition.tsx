import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
} from 'remotion';

// Import 8 Dedicated Scenes
import { Scene1_FieryPanicHook } from './scenes/Scene1_FieryPanicHook';
import { Scene2_ReflexiveGulp } from './scenes/Scene2_ReflexiveGulp';
import { Scene3_FieryBackfire } from './scenes/Scene3_FieryBackfire';
import { Scene4_ChemicalVillainCapsaicin } from './scenes/Scene4_ChemicalVillainCapsaicin';
import { Scene5_WaterVsOilDisaster } from './scenes/Scene5_WaterVsOilDisaster';
import { Scene6_CaseinMilkAntidote } from './scenes/Scene6_CaseinMilkAntidote';
import { Scene7_EmergencyAlternatives } from './scenes/Scene7_EmergencyAlternatives';
import { Scene8_OutroCTA } from './scenes/Scene8_OutroCTA';

// Shared Components
import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 6: "Kenapa Minum Air Putih Pas Kepedasan Malah Makin Terbakar?" (Spicy Food Paradox / Capsaicin Dilemma)
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS
 * Total Durasi: 2040 frame (68.00 detik)
 * 100% Zero Audio Clipping with +17 to +18 frames safety breathing room per scene
 * Subtitle Kinetik: Maksimal 3-4 kata per chunk (Rule 2 GEMINI.md)
 */
export const SpicyFoodParadoxVideo: React.FC = () => {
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

      {/* 🎵 BACKGROUND MUSIC (Pop-Science Mystery/Groove Theme) */}
      <Audio
        src={staticFile('audio/bgm/bgm_mystery.mp3')}
        volume={(f) => {
          if (f > 1980) {
            return interpolate(f, [1980, 2040], [0.14, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }
          return 0.14;
        }}
        loop
      />

      {/* ══════════════════════════════════════════════════════════════
          SCENE 1: 0 - 6.83s (205 frames)
          Audio VO: scene1.mp3 (6.27s = 188 frames) | Safety room: +17 frames
          Naskah: "Lagi asyik makan mie pedas atau ayam geprek level dewa, lidahmu mendadak berasa disembur api neraka!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={205}>
        <Audio src={staticFile('audio/ep6_voiceover/scene1.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/glitch.wav')} volume={0.10} />
        <Scene1_FieryPanicHook />

        {/* Dynamic Chunk 1 (0.00s - 1.27s / frames 0 - 38) */}
        <Sequence from={0} durationInFrames={38}>
          <ViralCaptions text="Lagi asyik makan..." highlightWord="makan..." />
        </Sequence>
        {/* Dynamic Chunk 2 (1.27s - 2.40s / frames 38 - 72) */}
        <Sequence from={38} durationInFrames={34}>
          <ViralCaptions text="...mie pedas atau..." highlightWord="mie pedas" />
        </Sequence>
        {/* Dynamic Chunk 3 (2.40s - 3.67s / frames 72 - 110) */}
        <Sequence from={72} durationInFrames={38}>
          <ViralCaptions text="...ayam geprek level dewa..." highlightWord="level dewa" />
        </Sequence>
        {/* Dynamic Chunk 4 (3.67s - 5.07s / frames 110 - 152) */}
        <Sequence from={110} durationInFrames={42}>
          <ViralCaptions text="...lidahmu mendadak berasa..." highlightWord="mendadak" />
        </Sequence>
        {/* Dynamic Chunk 5 (5.07s - 6.83s / frames 152 - 205) */}
        <Sequence from={152} durationInFrames={53}>
          <ViralCaptions text="...disembur api neraka!" highlightWord="api neraka!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 1→2: Centered at frame 205 (frames 199 - 211) */}
      <Sequence from={199} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#ef4444" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 2: 6.83s - 12.33s (165 frames, from 205 to 370)
          Audio VO: scene2.mp3 (4.91s = 147 frames) | Safety room: +18 frames
          Naskah: "Secara refleks, kamu langsung panik nyamber segelas air es dingin buat diglek-glek..."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={205} durationInFrames={165}>
        <Audio src={staticFile('audio/ep6_voiceover/scene2.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.12} />
        <Scene2_ReflexiveGulp />

        {/* Dynamic Chunk 1 (0.00s - 1.33s / frames 0 - 40) */}
        <Sequence from={0} durationInFrames={40}>
          <ViralCaptions text="Secara refleks, kamu..." highlightWord="Secara refleks" />
        </Sequence>
        {/* Dynamic Chunk 2 (1.33s - 2.60s / frames 40 - 78) */}
        <Sequence from={40} durationInFrames={38}>
          <ViralCaptions text="...langsung panik nyamber..." highlightWord="panik" />
        </Sequence>
        {/* Dynamic Chunk 3 (2.60s - 3.93s / frames 78 - 118) */}
        <Sequence from={78} durationInFrames={40}>
          <ViralCaptions text="...segelas air es dingin..." highlightWord="air es dingin" />
        </Sequence>
        {/* Dynamic Chunk 4 (3.93s - 5.50s / frames 118 - 165) */}
        <Sequence from={118} durationInFrames={47}>
          <ViralCaptions text="...buat diglek-glek!" highlightWord="diglek-glek!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 2→3: Centered at frame 370 (frames 364 - 376) */}
      <Sequence from={364} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#0284c7" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 3: 12.33s - 19.00s (200 frames, from 370 to 570)
          Audio VO: scene3.mp3 (6.11s = 183 frames) | Safety room: +17 frames
          Naskah: "Tapi anehnya, bukannya padam, rasa pedasnya malah makin meledak dan menyebar ke seluruh mulut!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={370} durationInFrames={200}>
        <Audio src={staticFile('audio/ep6_voiceover/scene3.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.12} />
        <Scene3_FieryBackfire />

        {/* Dynamic Chunk 1 (0.00s - 1.50s / frames 0 - 45) */}
        <Sequence from={0} durationInFrames={45}>
          <ViralCaptions text="Tapi anehnya..." highlightWord="Tapi anehnya" />
        </Sequence>
        {/* Dynamic Chunk 2 (1.50s - 2.83s / frames 45 - 85) */}
        <Sequence from={45} durationInFrames={40}>
          <ViralCaptions text="...bukannya padam..." highlightWord="bukannya padam" />
        </Sequence>
        {/* Dynamic Chunk 3 (2.83s - 4.07s / frames 85 - 122) */}
        <Sequence from={85} durationInFrames={37}>
          <ViralCaptions text="...rasa pedasnya malah..." highlightWord="pedasnya" />
        </Sequence>
        {/* Dynamic Chunk 4 (4.07s - 5.33s / frames 122 - 160) */}
        <Sequence from={122} durationInFrames={38}>
          <ViralCaptions text="...makin meledak dan..." highlightWord="makin meledak" />
        </Sequence>
        {/* Dynamic Chunk 5 (5.33s - 6.67s / frames 160 - 200) */}
        <Sequence from={160} durationInFrames={40}>
          <ViralCaptions text="...menyebar ke seluruh mulut!" highlightWord="seluruh mulut!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 3→4: Centered at frame 570 (frames 564 - 576) */}
      <Sequence from={564} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#e11d48" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 4: 19.00s - 28.33s (280 frames, from 570 to 850)
          Audio VO: scene4.mp3 (8.75s = 263 frames) | Safety room: +17 frames
          Naskah: "Kenapa bisa gitu? Biang kerok rasa pedas adalah zat bernama Capsaicin. Dan capsaicin ini sifat aslinya adalah senyawa minyak!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={570} durationInFrames={280}>
        <Audio src={staticFile('audio/ep6_voiceover/scene4.mp3')} volume={1.0} />
        <Scene4_ChemicalVillainCapsaicin />

        {/* Dynamic Chunk 1 (0.00s - 1.50s / frames 0 - 45) */}
        <Sequence from={0} durationInFrames={45}>
          <ViralCaptions text="Kenapa bisa gitu?" highlightWord="Kenapa bisa gitu?" />
        </Sequence>
        {/* Dynamic Chunk 2 (1.50s - 3.00s / frames 45 - 90) */}
        <Sequence from={45} durationInFrames={45}>
          <ViralCaptions text="Biang kerok rasa pedas..." highlightWord="Biang kerok" />
        </Sequence>
        {/* Dynamic Chunk 3 (3.00s - 4.83s / frames 90 - 145) */}
        <Sequence from={90} durationInFrames={55}>
          <ViralCaptions text="...adalah zat bernama Capsaicin." highlightWord="Capsaicin." />
        </Sequence>
        {/* Dynamic Chunk 4 (4.83s - 6.33s / frames 145 - 190) */}
        <Sequence from={145} durationInFrames={45}>
          <ViralCaptions text="Dan capsaicin ini..." highlightWord="capsaicin" />
        </Sequence>
        {/* Dynamic Chunk 5 (6.33s - 7.83s / frames 190 - 235) */}
        <Sequence from={190} durationInFrames={45}>
          <ViralCaptions text="...sifat aslinya adalah..." highlightWord="sifat aslinya" />
        </Sequence>
        {/* Dynamic Chunk 6 (7.83s - 9.33s / frames 235 - 280) */}
        <Sequence from={235} durationInFrames={45}>
          <ViralCaptions text="...senyawa minyak!" highlightWord="senyawa minyak!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 4→5: Centered at frame 850 (frames 844 - 856) */}
      <Sequence from={844} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#f59e0b" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 5: 28.33s - 40.33s (360 frames, from 850 to 1210)
          Audio VO: scene5.mp3 (11.39s = 342 frames) | Safety room: +18 frames
          Naskah: "Hukum kimia membuktikan: air dan minyak nggak bisa nyatu! Menyiram air ke capsaicin sama aja kayak nyiram wajan minyak goreng: minyak cabainya malah muncrat dan menyebar kemana-mana!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={850} durationInFrames={360}>
        <Audio src={staticFile('audio/ep6_voiceover/scene5.mp3')} volume={1.0} />
        <Scene5_WaterVsOilDisaster />

        {/* Dynamic Chunk 1 (0.00s - 1.83s / frames 0 - 55) */}
        <Sequence from={0} durationInFrames={55}>
          <ViralCaptions text="Hukum kimia membuktikan..." highlightWord="Hukum kimia" />
        </Sequence>
        {/* Dynamic Chunk 2 (1.83s - 3.00s / frames 55 - 90) */}
        <Sequence from={55} durationInFrames={35}>
          <ViralCaptions text="...air dan minyak..." highlightWord="air dan minyak" />
        </Sequence>
        {/* Dynamic Chunk 3 (3.00s - 4.13s / frames 90 - 124) */}
        <Sequence from={90} durationInFrames={34}>
          <ViralCaptions text="...nggak bisa nyatu!" highlightWord="nggak bisa nyatu!" />
        </Sequence>
        {/* Dynamic Chunk 4 (4.13s - 5.50s / frames 124 - 165) */}
        <Sequence from={124} durationInFrames={41}>
          <ViralCaptions text="Menyiram air ke capsaicin..." highlightWord="capsaicin" />
        </Sequence>
        {/* Dynamic Chunk 5 (5.50s - 6.83s / frames 165 - 205) */}
        <Sequence from={165} durationInFrames={40}>
          <ViralCaptions text="...sama aja kayak..." highlightWord="sama aja" />
        </Sequence>
        {/* Dynamic Chunk 6 (6.83s - 8.20s / frames 205 - 246) */}
        <Sequence from={205} durationInFrames={41}>
          <ViralCaptions text="...nyiram wajan minyak goreng..." highlightWord="wajan minyak goreng" />
        </Sequence>
        {/* Dynamic Chunk 7 (8.20s - 9.50s / frames 246 - 285) */}
        <Sequence from={246} durationInFrames={39}>
          <ViralCaptions text="...minyak cabainya malah..." highlightWord="minyak cabainya" />
        </Sequence>
        {/* Dynamic Chunk 8 (9.50s - 10.73s / frames 285 - 322) */}
        <Sequence from={285} durationInFrames={37}>
          <ViralCaptions text="...muncrat dan menyebar..." highlightWord="muncrat" />
        </Sequence>
        {/* Dynamic Chunk 9 (10.73s - 12.00s / frames 322 - 360) */}
        <Sequence from={322} durationInFrames={38}>
          <ViralCaptions text="...kemana-mana!" highlightWord="kemana-mana!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 5→6: Centered at frame 1210 (frames 1204 - 1216) */}
      <Sequence from={1204} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#10b981" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 6: 40.33s - 53.17s (385 frames, from 1210 to 1595)
          Audio VO: scene6.mp3 (12.28s = 368 frames) | Safety room: +17 frames
          Naskah: "Pemadam api yang beneran ampuh adalah susu atau es krim! Susu mengandung protein Kasein yang bertindak kayak sabun pembersih: membungkus minyak capsaicin dan membilasnya sampai tuntas."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1210} durationInFrames={385}>
        <Audio src={staticFile('audio/ep6_voiceover/scene6.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/chime.wav')} volume={0.14} />
        <Scene6_CaseinMilkAntidote />

        {/* Dynamic Chunk 1 (0.00s - 2.07s / frames 0 - 62) */}
        <Sequence from={0} durationInFrames={62}>
          <ViralCaptions text="Pemadam api yang beneran ampuh..." highlightWord="beneran ampuh" />
        </Sequence>
        {/* Dynamic Chunk 2 (2.07s - 4.13s / frames 62 - 124) */}
        <Sequence from={62} durationInFrames={62}>
          <ViralCaptions text="...adalah susu atau es krim!" highlightWord="susu atau es krim!" />
        </Sequence>
        {/* Dynamic Chunk 3 (4.13s - 6.20s / frames 124 - 186) */}
        <Sequence from={124} durationInFrames={62}>
          <ViralCaptions text="Susu mengandung protein Kasein..." highlightWord="protein Kasein" />
        </Sequence>
        {/* Dynamic Chunk 4 (6.20s - 8.27s / frames 186 - 248) */}
        <Sequence from={186} durationInFrames={62}>
          <ViralCaptions text="...yang bertindak kayak sabun..." highlightWord="sabun" />
        </Sequence>
        {/* Dynamic Chunk 5 (8.27s - 9.83s / frames 248 - 295) */}
        <Sequence from={248} durationInFrames={47}>
          <ViralCaptions text="...membungkus minyak capsaicin..." highlightWord="minyak capsaicin" />
        </Sequence>
        {/* Dynamic Chunk 6 (9.83s - 11.33s / frames 295 - 340) */}
        <Sequence from={295} durationInFrames={45}>
          <ViralCaptions text="...dan membilasnya..." highlightWord="membilasnya" />
        </Sequence>
        {/* Dynamic Chunk 7 (11.33s - 12.83s / frames 340 - 385) */}
        <Sequence from={340} durationInFrames={45}>
          <ViralCaptions text="...sampai tuntas!" highlightWord="sampai tuntas!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 6→7: Centered at frame 1595 (frames 1589 - 1601) */}
      <Sequence from={1589} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#34d399" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 7: 53.17s - 60.67s (225 frames, from 1595 to 1820)
          Audio VO: scene7.mp3 (6.92s = 208 frames) | Safety room: +17 frames
          Naskah: "Kalau nggak ada susu, kamu juga bisa netralin pakai sesendok gula pasir, es krim, atau sesuap nasi putih hangat!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1595} durationInFrames={225}>
        <Audio src={staticFile('audio/ep6_voiceover/scene7.mp3')} volume={1.0} />
        <Scene7_EmergencyAlternatives />

        {/* Dynamic Chunk 1 (0.00s - 1.93s / frames 0 - 58) */}
        <Sequence from={0} durationInFrames={58}>
          <ViralCaptions text="Kalau nggak ada susu..." highlightWord="nggak ada susu" />
        </Sequence>
        {/* Dynamic Chunk 2 (1.93s - 3.67s / frames 58 - 110) */}
        <Sequence from={58} durationInFrames={52}>
          <ViralCaptions text="...kamu juga bisa netralin..." highlightWord="bisa netralin" />
        </Sequence>
        {/* Dynamic Chunk 3 (3.67s - 5.00s / frames 110 - 150) */}
        <Sequence from={110} durationInFrames={40}>
          <ViralCaptions text="...pakai sesendok gula pasir..." highlightWord="gula pasir" />
        </Sequence>
        {/* Dynamic Chunk 4 (5.00s - 6.17s / frames 150 - 185) */}
        <Sequence from={150} durationInFrames={35}>
          <ViralCaptions text="...es krim, atau sesuap..." highlightWord="es krim" />
        </Sequence>
        {/* Dynamic Chunk 5 (6.17s - 7.50s / frames 185 - 225) */}
        <Sequence from={185} durationInFrames={40}>
          <ViralCaptions text="...nasi putih hangat!" highlightWord="nasi putih hangat!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 7→8: Centered at frame 1820 (frames 1814 - 1826) */}
      <Sequence from={1814} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#f59e0b" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 8: 60.67s - 68.00s (220 frames, from 1820 to 2040)
          Audio VO: scene8.mp3 (6.77s = 203 frames) | Safety room: +17 frames
          Naskah: "Level pedas terparah apa yang pernah bikin kamu tersiksa? Tulis di komentar dan follow biar Tiba-Tiba Paham!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1820} durationInFrames={220}>
        <Audio src={staticFile('audio/ep6_voiceover/scene8.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/bell.wav')} volume={0.14} />
        <Scene8_OutroCTA />

        {/* Dynamic Chunk 1 (0.00s - 1.67s / frames 0 - 50) */}
        <Sequence from={0} durationInFrames={50}>
          <ViralCaptions text="Level pedas terparah apa..." highlightWord="Level pedas" />
        </Sequence>
        {/* Dynamic Chunk 2 (1.67s - 3.33s / frames 50 - 100) */}
        <Sequence from={50} durationInFrames={50}>
          <ViralCaptions text="...yang pernah bikin kamu tersiksa?" highlightWord="tersiksa?" />
        </Sequence>
        {/* Dynamic Chunk 3 (3.33s - 5.00s / frames 100 - 150) */}
        <Sequence from={100} durationInFrames={50}>
          <ViralCaptions text="Tulis di komentar..." highlightWord="Tulis di komentar" />
        </Sequence>
        {/* Dynamic Chunk 4 (5.00s - 7.33s / frames 150 - 220) */}
        <Sequence from={150} durationInFrames={70}>
          <ViralCaptions text="...dan follow biar Tiba-Tiba Paham!" highlightWord="Tiba-Tiba Paham!" />
        </Sequence>
      </Sequence>

      {/* 📊 BOTTOM PROGRESS BAR (With Animated Walking Cat Mascot) */}
      <ProgressBar color="#f59e0b" />
    </AbsoluteFill>
  );
};
