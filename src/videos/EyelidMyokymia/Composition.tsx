import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
} from 'remotion';

// Import 8 Dedicated Scenes
import { Scene1_TwitchingHook } from './scenes/Scene1_TwitchingHook';
import { Scene2_MythVsReality } from './scenes/Scene2_MythVsReality';
import { Scene3_MedicalIdentity } from './scenes/Scene3_MedicalIdentity';
import { Scene4_TheCulprits } from './scenes/Scene4_TheCulprits';
import { Scene5_NerveMisfire } from './scenes/Scene5_NerveMisfire';
import { Scene6_MagnesiumDeficiency } from './scenes/Scene6_MagnesiumDeficiency';
import { Scene7_RecoveryHacks } from './scenes/Scene7_RecoveryHacks';
import { Scene8_OutroCTA } from './scenes/Scene8_OutroCTA';

// Shared Components
import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 7: "Mata Tiba-Tiba Kedutan: Mitos Rezeki vs Glitch Otot Asli" (Eyelid Myokymia)
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS
 * Total Durasi: 1300 frame (43.33 detik)
 * 100% Zero Audio Clipping with +15 to +17 frames safety breathing room per scene
 */
export const EyelidMyokymiaVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#050b14' }}>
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
          if (f > 1240) {
            return interpolate(f, [1240, 1300], [0.14, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }
          return 0.14;
        }}
        loop
      />

      {/* ══════════════════════════════════════════════════════════════
          SCENE 1: 0 - 5.50s (165 frames, VO: 150f, Safety: +15f)
          Naskah: "Lagi asyik main HP, tiba-tiba kelopak matamu kedutan sendiri tanpa henti?"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={165}>
        <Audio src={staticFile('audio/ep7_voiceover/scene1.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/glitch.wav')} volume={0.12} />
        <Scene1_TwitchingHook />
        {/* Dynamic Chunk 1 (0.00s - 1.40s / frames 0 - 42) */}
        <Sequence from={0} durationInFrames={42}>
          <ViralCaptions
            text="Lagi asyik main HP..."
            highlightWord="main HP"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.40s - 2.80s / frames 42 - 84) */}
        <Sequence from={42} durationInFrames={42}>
          <ViralCaptions
            text="...tiba-tiba kelopak matamu..."
            highlightWord="kelopak matamu"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (2.80s - 4.13s / frames 84 - 124) */}
        <Sequence from={84} durationInFrames={40}>
          <ViralCaptions
            text="...kedutan sendiri..."
            highlightWord="kedutan sendiri"
          />
        </Sequence>
        {/* Dynamic Chunk 4 (4.13s - 5.50s / frames 124 - 165) */}
        <Sequence from={124} durationInFrames={41}>
          <ViralCaptions
            text="...tanpa henti?"
            highlightWord="tanpa henti?"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 1→2: Centered at frame 165 */}
      <Sequence from={159} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#38bdf8" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 2: 5.50s - 10.33s (145 frames, from 165 to 310, VO: 129f, Safety: +16f)
          Naskah: "Bukan mau dapat rezeki atau sial, itu mitos zaman dulu!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={165} durationInFrames={145}>
        <Audio src={staticFile('audio/ep7_voiceover/scene2.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.25} />
        <Scene2_MythVsReality />
        {/* Dynamic Chunk 1 (0.00s - 1.53s / frames 0 - 46) */}
        <Sequence from={0} durationInFrames={46}>
          <ViralCaptions
            text="Bukan mau dapat rezeki..."
            highlightWord="dapat rezeki"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.53s - 3.00s / frames 46 - 90) */}
        <Sequence from={46} durationInFrames={44}>
          <ViralCaptions
            text="...atau sial..."
            highlightWord="atau sial"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (3.00s - 4.83s / frames 90 - 145) */}
        <Sequence from={90} durationInFrames={55}>
          <ViralCaptions
            text="...itu mitos zaman dulu!"
            highlightWord="mitos zaman dulu!"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 2→3: Centered at frame 310 */}
      <Sequence from={304} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#0284c7" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 3: 10.33s - 16.33s (180 frames, from 310 to 490, VO: 163f, Safety: +17f)
          Naskah: "Secara medis, ini namanya Eyelid Myokymia, kedutan mikro otot mata."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={310} durationInFrames={180}>
        <Audio src={staticFile('audio/ep7_voiceover/scene3.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.25} />
        <Scene3_MedicalIdentity />
        {/* Dynamic Chunk 1 (0.00s - 1.83s / frames 0 - 55) */}
        <Sequence from={0} durationInFrames={55}>
          <ViralCaptions
            text="Secara medis, ini namanya..."
            highlightWord="Secara medis"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.83s - 3.67s / frames 55 - 110) */}
        <Sequence from={55} durationInFrames={55}>
          <ViralCaptions
            text="...Eyelid Myokymia..."
            highlightWord="Eyelid Myokymia"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (3.67s - 6.00s / frames 110 - 180) */}
        <Sequence from={110} durationInFrames={70}>
          <ViralCaptions
            text="...kedutan mikro otot mata."
            highlightWord="otot mata"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 3→4: Centered at frame 490 */}
      <Sequence from={484} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#f59e0b" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 4: 16.33s - 22.67s (190 frames, from 490 to 680, VO: 174f, Safety: +16f)
          Naskah: "Pemicunya simpel: mata lelah, kurang tidur, stres, atau kebanyakan kopi!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={490} durationInFrames={190}>
        <Audio src={staticFile('audio/ep7_voiceover/scene4.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.25} />
        <Scene4_TheCulprits />
        {/* Dynamic Chunk 1 (0.00s - 1.40s / frames 0 - 42) */}
        <Sequence from={0} durationInFrames={42}>
          <ViralCaptions
            text="Pemicunya simpel:"
            highlightWord="Pemicunya simpel"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.40s - 3.00s / frames 42 - 90) */}
        <Sequence from={42} durationInFrames={48}>
          <ViralCaptions
            text="...mata lelah, kurang tidur..."
            highlightWord="kurang tidur"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (3.00s - 4.47s / frames 90 - 134) */}
        <Sequence from={90} durationInFrames={44}>
          <ViralCaptions
            text="...stres..."
            highlightWord="stres"
          />
        </Sequence>
        {/* Dynamic Chunk 4 (4.47s - 6.33s / frames 134 - 190) */}
        <Sequence from={134} durationInFrames={56}>
          <ViralCaptions
            text="...atau kebanyakan kopi!"
            highlightWord="kebanyakan kopi!"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 4→5: Centered at frame 680 */}
      <Sequence from={674} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#ef4444" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 5: 22.67s - 28.00s (160 frames, from 680 to 840, VO: 145f, Safety: +15f)
          Naskah: "Karena diforsir, saraf kelopak mata mengalami kejang mikro dan konsleting!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={680} durationInFrames={160}>
        <Audio src={staticFile('audio/ep7_voiceover/scene5.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/glitch.wav')} volume={0.15} />
        <Scene5_NerveMisfire />
        {/* Dynamic Chunk 1 (0.00s - 1.47s / frames 0 - 44) */}
        <Sequence from={0} durationInFrames={44}>
          <ViralCaptions
            text="Karena diforsir..."
            highlightWord="diforsir"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.47s - 2.93s / frames 44 - 88) */}
        <Sequence from={44} durationInFrames={44}>
          <ViralCaptions
            text="...saraf kelopak mata..."
            highlightWord="kelopak mata"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (2.93s - 4.13s / frames 88 - 124) */}
        <Sequence from={88} durationInFrames={36}>
          <ViralCaptions
            text="...mengalami kejang mikro..."
            highlightWord="kejang mikro"
          />
        </Sequence>
        {/* Dynamic Chunk 4 (4.13s - 5.33s / frames 124 - 160) */}
        <Sequence from={124} durationInFrames={36}>
          <ViralCaptions
            text="...dan konsleting!"
            highlightWord="konsleting!"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 5→6: Centered at frame 840 */}
      <Sequence from={834} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#14b8a6" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 6: 28.00s - 33.17s (155 frames, from 840 to 995, VO: 138f, Safety: +17f)
          Naskah: "Bisa juga tanda tubuhmu kekurangan Magnesium buat merelaksasikan otot."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={840} durationInFrames={155}>
        <Audio src={staticFile('audio/ep7_voiceover/scene6.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.25} />
        <Scene6_MagnesiumDeficiency />
        {/* Dynamic Chunk 1 (0.00s - 1.60s / frames 0 - 48) */}
        <Sequence from={0} durationInFrames={48}>
          <ViralCaptions
            text="Bisa juga tanda tubuhmu..."
            highlightWord="tubuhmu"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.60s - 3.20s / frames 48 - 96) */}
        <Sequence from={48} durationInFrames={48}>
          <ViralCaptions
            text="...kekurangan Magnesium..."
            highlightWord="Magnesium"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (3.20s - 5.17s / frames 96 - 155) */}
        <Sequence from={96} durationInFrames={59}>
          <ViralCaptions
            text="...buat merelaksasikan otot."
            highlightWord="merelaksasikan otot"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 6→7: Centered at frame 995 */}
      <Sequence from={989} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#10b981" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 7: 33.17s - 38.67s (165 frames, from 995 to 1160, VO: 150f, Safety: +15f)
          Naskah: "Solusinya: istirahatkan mata, kompres air hangat, dan tidur cukup!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={995} durationInFrames={165}>
        <Audio src={staticFile('audio/ep7_voiceover/scene7.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.25} />
        <Scene7_RecoveryHacks />
        {/* Dynamic Chunk 1 (0.00s - 1.60s / frames 0 - 48) */}
        <Sequence from={0} durationInFrames={48}>
          <ViralCaptions
            text="Solusinya: istirahatkan mata..."
            highlightWord="istirahatkan mata"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.60s - 3.40s / frames 48 - 102) */}
        <Sequence from={48} durationInFrames={54}>
          <ViralCaptions
            text="...kompres air hangat..."
            highlightWord="air hangat"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (3.40s - 5.50s / frames 102 - 165) */}
        <Sequence from={102} durationInFrames={63}>
          <ViralCaptions
            text="...dan tidur cukup!"
            highlightWord="tidur cukup!"
          />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 7→8: Centered at frame 1160 */}
      <Sequence from={1154} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#38bdf8" />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 8: 38.67s - 43.33s (140 frames, from 1160 to 1300, VO: 105f, Outro Buffer: +35f)
          Naskah: "Mata sebelah mana yang paling sering kedutan? Tulis di komentar!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1160} durationInFrames={140}>
        <Audio src={staticFile('audio/ep7_voiceover/scene8.mp3')} volume={1.0} />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.25} />
        <Scene8_OutroCTA />
        {/* Dynamic Chunk 1 (0.00s - 1.53s / frames 0 - 46) */}
        <Sequence from={0} durationInFrames={46}>
          <ViralCaptions
            text="Mata sebelah mana..."
            highlightWord="sebelah mana"
          />
        </Sequence>
        {/* Dynamic Chunk 2 (1.53s - 2.93s / frames 46 - 88) */}
        <Sequence from={46} durationInFrames={42}>
          <ViralCaptions
            text="...paling sering kedutan?"
            highlightWord="sering kedutan?"
          />
        </Sequence>
        {/* Dynamic Chunk 3 (2.93s - 4.67s / frames 88 - 140) */}
        <Sequence from={88} durationInFrames={52}>
          <ViralCaptions
            text="Tulis di komentar!"
            highlightWord="Tulis di komentar!"
          />
        </Sequence>
      </Sequence>

      {/* 🐱 INTERACTIVE WALKING CAT PROGRESS BAR (Full Video Overlay) */}
      <ProgressBar color="#38bdf8" />
    </AbsoluteFill>
  );
};
