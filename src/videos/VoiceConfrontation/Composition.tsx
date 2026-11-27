import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
} from 'remotion';

// Import 8 Dedicated Scenes
import { Scene1_VoiceNote } from './scenes/Scene1_VoiceNote';
import { Scene2_ExpectationVsReality } from './scenes/Scene2_ExpectationVsReality';
import { Scene3_TwoAudioPaths } from './scenes/Scene3_TwoAudioPaths';
import { Scene4_AirConduction } from './scenes/Scene4_AirConduction';
import { Scene5_BoneConduction } from './scenes/Scene5_BoneConduction';
import { Scene6_PhoneSpeakerDissonance } from './scenes/Scene6_PhoneSpeakerDissonance';
import { Scene7_Reassurance } from './scenes/Scene7_Reassurance';
import { Scene8_OutroCTA } from './scenes/Scene8_OutroCTA';

// Shared Components
import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 4: "Kenapa Suara Rekaman Sendiri Kedengeran Asing & Geli?" (Voice Confrontation Effect)
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS
 * Total Durasi: 1783 frame (59.43 detik)
 * Subtitle Kinetik: Maksimal 3-4 kata per chunk (Rule 2 GEMINI.md)
 */
export const VoiceConfrontationVideo: React.FC = () => {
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

      {/* 🎵 BACKGROUND MUSIC (Sneaky Mystery Theme - Ducked to 14% for crystal clear VO) */}
      <Audio
        src={staticFile('audio/bgm/bgm_mystery.mp3')}
        volume={(f) => {
          if (f > 1720) {
            return interpolate(f, [1720, 1783], [0.14, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }
          return 0.14;
        }}
        loop
      />

      {/* ══════════════════════════════════════════════════════════════
          SCENE 1: 0 - 8.60s (258 frames, VO: 242 frames)
          Naskah: "Pernah nggak, pas iseng muter balik voice note WhatsApp sendiri, kamu langsung geli dan mikir: 'Hah, suaraku beneran secempreng ini?!'"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={258}>
        <Audio src={staticFile('audio/ep4_voiceover/scene1.mp3')} volume={1.0} />
        <Scene1_VoiceNote />

        {/* Dynamic Chunk 1 (0 - 45) */}
        <Sequence from={0} durationInFrames={45}>
          <ViralCaptions text="Pernah nggak, pas iseng..." highlightWord="pas iseng..." />
        </Sequence>
        {/* Dynamic Chunk 2 (45 - 90) */}
        <Sequence from={45} durationInFrames={45}>
          <ViralCaptions text="...muter balik voice note..." highlightWord="voice note..." />
        </Sequence>
        {/* Dynamic Chunk 3 (90 - 130) */}
        <Sequence from={90} durationInFrames={40}>
          <ViralCaptions text="...WhatsApp sendiri..." highlightWord="WhatsApp sendiri" />
        </Sequence>
        {/* Dynamic Chunk 4 (130 - 170) */}
        <Sequence from={130} durationInFrames={40}>
          <ViralCaptions text="...kamu langsung geli..." highlightWord="langsung geli..." />
        </Sequence>
        {/* Dynamic Chunk 5 (170 - 210) */}
        <Sequence from={170} durationInFrames={40}>
          <ViralCaptions text='...dan mikir: "Hah...' highlightWord='"Hah...' />
        </Sequence>
        {/* Dynamic Chunk 6 (210 - 258) */}
        <Sequence from={210} durationInFrames={48}>
          <ViralCaptions text='...suaraku beneran secempreng ini?!"' highlightWord='secempreng ini?!"' />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 1→2: Centered at frame 258 (frames 252-264) */}
      <Sequence from={252} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#6366f1" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.16} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 2: 8.60s - 15.47s (206 frames, from 258 to 464, VO: 191 frames)
          Naskah: "Padahal di dalam kepala kita, suara kita kerasa berat, berwibawa, dan keren banget!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={258} durationInFrames={206}>
        <Audio src={staticFile('audio/ep4_voiceover/scene2.mp3')} volume={1.0} />
        <Scene2_ExpectationVsReality />

        {/* Dynamic Chunk 1 (0 - 45) */}
        <Sequence from={0} durationInFrames={45}>
          <ViralCaptions text="Padahal di dalam..." highlightWord="Padahal di dalam..." />
        </Sequence>
        {/* Dynamic Chunk 2 (45 - 90) */}
        <Sequence from={45} durationInFrames={45}>
          <ViralCaptions text="...kepala kita..." highlightWord="kepala kita..." />
        </Sequence>
        {/* Dynamic Chunk 3 (90 - 135) */}
        <Sequence from={90} durationInFrames={45}>
          <ViralCaptions text="...suara kita kerasa berat..." highlightWord="kerasa berat..." />
        </Sequence>
        {/* Dynamic Chunk 4 (135 - 170) */}
        <Sequence from={135} durationInFrames={35}>
          <ViralCaptions text="...berwibawa..." highlightWord="berwibawa..." />
        </Sequence>
        {/* Dynamic Chunk 5 (170 - 206) */}
        <Sequence from={170} durationInFrames={36}>
          <ViralCaptions text="...dan keren banget!" highlightWord="keren banget!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 2→3: Centered at frame 464 (frames 458-470) */}
      <Sequence from={458} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#0284c7" />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.20} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 3: 15.47s - 24.30s (265 frames, from 464 to 729, VO: 249 frames)
          Naskah: "Tenang, ini bukan salah mikrofon HP-mu. Saat kamu ngomong langsung, otakmu nerima suara lewat dua jalur sekaligus!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={464} durationInFrames={265}>
        <Audio src={staticFile('audio/ep4_voiceover/scene3.mp3')} volume={1.0} />
        <Scene3_TwoAudioPaths />

        {/* Dynamic Chunk 1 (0 - 50) */}
        <Sequence from={0} durationInFrames={50}>
          <ViralCaptions text="Tenang, ini bukan salah..." highlightWord="bukan salah..." />
        </Sequence>
        {/* Dynamic Chunk 2 (50 - 95) */}
        <Sequence from={50} durationInFrames={45}>
          <ViralCaptions text="...mikrofon HP-mu." highlightWord="mikrofon HP-mu." />
        </Sequence>
        {/* Dynamic Chunk 3 (95 - 145) */}
        <Sequence from={95} durationInFrames={50}>
          <ViralCaptions text="Saat kamu ngomong langsung..." highlightWord="ngomong langsung..." />
        </Sequence>
        {/* Dynamic Chunk 4 (145 - 195) */}
        <Sequence from={145} durationInFrames={50}>
          <ViralCaptions text="...otakmu nerima suara..." highlightWord="nerima suara..." />
        </Sequence>
        {/* Dynamic Chunk 5 (195 - 230) */}
        <Sequence from={195} durationInFrames={35}>
          <ViralCaptions text="...lewat dua jalur..." highlightWord="dua jalur..." />
        </Sequence>
        {/* Dynamic Chunk 6 (230 - 265) */}
        <Sequence from={230} durationInFrames={35}>
          <ViralCaptions text="...sekaligus!" highlightWord="sekaligus!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 3→4: Centered at frame 729 (frames 723-735) */}
      <Sequence from={723} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#0ea5e9" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.16} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 4: 24.30s - 30.37s (182 frames, from 729 to 911, VO: 167 frames)
          Naskah: "Pertama, gelombang suara merambat lewat udara dari mulut masuk ke lubang telinga."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={729} durationInFrames={182}>
        <Audio src={staticFile('audio/ep4_voiceover/scene4.mp3')} volume={1.0} />
        <Scene4_AirConduction />

        {/* Dynamic Chunk 1 (0 - 45) */}
        <Sequence from={0} durationInFrames={45}>
          <ViralCaptions text="Pertama, gelombang suara..." highlightWord="gelombang suara..." />
        </Sequence>
        {/* Dynamic Chunk 2 (45 - 90) */}
        <Sequence from={45} durationInFrames={45}>
          <ViralCaptions text="...merambat lewat udara..." highlightWord="lewat udara..." />
        </Sequence>
        {/* Dynamic Chunk 3 (90 - 135) */}
        <Sequence from={90} durationInFrames={45}>
          <ViralCaptions text="...dari mulut masuk..." highlightWord="dari mulut..." />
        </Sequence>
        {/* Dynamic Chunk 4 (135 - 182) */}
        <Sequence from={135} durationInFrames={47}>
          <ViralCaptions text="...ke lubang telinga." highlightWord="lubang telinga." />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 4→5: Centered at frame 911 (frames 905-917) */}
      <Sequence from={905} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#eab308" />
        <Audio src={staticFile('audio/sfx/glitch.wav')} volume={0.18} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 5: 30.37s - 36.60s (187 frames, from 911 to 1098, VO: 172 frames)
          Naskah: "Tapi yang kedua, getaran pita suaramu juga merambat langsung menembus tulang tengkorak!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={911} durationInFrames={187}>
        <Audio src={staticFile('audio/ep4_voiceover/scene5.mp3')} volume={1.0} />
        <Scene5_BoneConduction />

        {/* Dynamic Chunk 1 (0 - 45) */}
        <Sequence from={0} durationInFrames={45}>
          <ViralCaptions text="Tapi yang kedua..." highlightWord="yang kedua..." />
        </Sequence>
        {/* Dynamic Chunk 2 (45 - 90) */}
        <Sequence from={45} durationInFrames={45}>
          <ViralCaptions text="...getaran pita suaramu..." highlightWord="pita suaramu..." />
        </Sequence>
        {/* Dynamic Chunk 3 (90 - 135) */}
        <Sequence from={90} durationInFrames={45}>
          <ViralCaptions text="...juga merambat langsung..." highlightWord="merambat langsung..." />
        </Sequence>
        {/* Dynamic Chunk 4 (135 - 187) */}
        <Sequence from={135} durationInFrames={52}>
          <ViralCaptions text="...menembus tulang tengkorak!" highlightWord="tulang tengkorak!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 5→6: Centered at frame 1098 (frames 1092-1104) */}
      <Sequence from={1092} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#a855f7" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.16} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 6: 36.60s - 44.43s (235 frames, from 1098 to 1333, VO: 220 frames)
          Naskah: "Tulang tengkorak bikin suaramu lebih nge-bass dan hangat. Nah, speaker HP cuma muter getaran udara doang!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1098} durationInFrames={235}>
        <Audio src={staticFile('audio/ep4_voiceover/scene6.mp3')} volume={1.0} />
        <Scene6_PhoneSpeakerDissonance />

        {/* Dynamic Chunk 1 (0 - 45) */}
        <Sequence from={0} durationInFrames={45}>
          <ViralCaptions text="Tulang tengkorak bikin..." highlightWord="Tulang tengkorak..." />
        </Sequence>
        {/* Dynamic Chunk 2 (45 - 85) */}
        <Sequence from={45} durationInFrames={40}>
          <ViralCaptions text="...suaramu lebih nge-bass..." highlightWord="lebih nge-bass..." />
        </Sequence>
        {/* Dynamic Chunk 3 (85 - 120) */}
        <Sequence from={85} durationInFrames={35}>
          <ViralCaptions text="...dan hangat." highlightWord="dan hangat." />
        </Sequence>
        {/* Dynamic Chunk 4 (120 - 160) */}
        <Sequence from={120} durationInFrames={40}>
          <ViralCaptions text="Nah, speaker HP..." highlightWord="speaker HP..." />
        </Sequence>
        {/* Dynamic Chunk 5 (160 - 200) */}
        <Sequence from={160} durationInFrames={40}>
          <ViralCaptions text="...cuma muter getaran..." highlightWord="muter getaran..." />
        </Sequence>
        {/* Dynamic Chunk 6 (200 - 235) */}
        <Sequence from={200} durationInFrames={35}>
          <ViralCaptions text="...udara doang!" highlightWord="udara doang!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 6→7: Centered at frame 1333 (frames 1327-1339) */}
      <Sequence from={1327} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#10b981" />
        <Audio src={staticFile('audio/sfx/chime.wav')} volume={0.20} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 7: 44.43s - 52.27s (235 frames, from 1333 to 1568, VO: 220 frames)
          Naskah: "Kabar baiknya: semua temanmu udah terbiasa sama suaramu yang asli. Cuma kamu doang kok yang ngerasa suaramu aneh!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1333} durationInFrames={235}>
        <Audio src={staticFile('audio/ep4_voiceover/scene7.mp3')} volume={1.0} />
        <Scene7_Reassurance />

        {/* Dynamic Chunk 1 (0 - 40) */}
        <Sequence from={0} durationInFrames={40}>
          <ViralCaptions text="Kabar baiknya: semua temanmu..." highlightWord="semua temanmu..." />
        </Sequence>
        {/* Dynamic Chunk 2 (40 - 80) */}
        <Sequence from={40} durationInFrames={40}>
          <ViralCaptions text="...udah terbiasa sama..." highlightWord="udah terbiasa..." />
        </Sequence>
        {/* Dynamic Chunk 3 (80 - 120) */}
        <Sequence from={80} durationInFrames={40}>
          <ViralCaptions text="...suaramu yang asli." highlightWord="suaramu yang asli." />
        </Sequence>
        {/* Dynamic Chunk 4 (120 - 160) */}
        <Sequence from={120} durationInFrames={40}>
          <ViralCaptions text="Cuma kamu doang kok..." highlightWord="kamu doang kok..." />
        </Sequence>
        {/* Dynamic Chunk 5 (160 - 200) */}
        <Sequence from={160} durationInFrames={40}>
          <ViralCaptions text="...yang ngerasa..." highlightWord="yang ngerasa..." />
        </Sequence>
        {/* Dynamic Chunk 6 (200 - 235) */}
        <Sequence from={200} durationInFrames={35}>
          <ViralCaptions text='...suaramu aneh!' highlightWord='suaramu aneh!' />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 7→8: Centered at frame 1568 (frames 1562-1574) */}
      <Sequence from={1562} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#ef4444" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.20} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 8: 52.27s - 59.43s (215 frames, from 1568 to 1783, VO: 199 frames)
          Naskah: "Kirim video ini ke temanmu yang paling anti dengerin voice note-nya sendiri, dan follow biar Tiba-Tiba Paham!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1568} durationInFrames={215}>
        <Audio src={staticFile('audio/ep4_voiceover/scene8.mp3')} volume={1.0} />
        <Scene8_OutroCTA />

        {/* Dynamic Chunk 1 (0 - 40) */}
        <Sequence from={0} durationInFrames={40}>
          <ViralCaptions text="Kirim video ini..." highlightWord="Kirim video ini..." />
        </Sequence>
        {/* Dynamic Chunk 2 (40 - 80) */}
        <Sequence from={40} durationInFrames={40}>
          <ViralCaptions text="...ke temanmu yang..." highlightWord="ke temanmu yang..." />
        </Sequence>
        {/* Dynamic Chunk 3 (80 - 120) */}
        <Sequence from={80} durationInFrames={40}>
          <ViralCaptions text="...paling anti dengerin..." highlightWord="paling anti dengerin..." />
        </Sequence>
        {/* Dynamic Chunk 4 (120 - 165) */}
        <Sequence from={120} durationInFrames={45}>
          <ViralCaptions text="...voice note-nya sendiri..." highlightWord="voice note-nya..." />
        </Sequence>
        {/* Dynamic Chunk 5 (165 - 195) */}
        <Sequence from={165} durationInFrames={30}>
          <ViralCaptions text="...dan follow biar..." highlightWord="dan follow biar..." />
        </Sequence>
        {/* Dynamic Chunk 6 (195 - 215) */}
        <Sequence from={195} durationInFrames={20}>
          <ViralCaptions text="...Tiba-Tiba Paham!" highlightWord="Tiba-Tiba Paham!" />
        </Sequence>
      </Sequence>

      {/* 📊 BOTTOM PROGRESS BAR */}
      <ProgressBar />
    </AbsoluteFill>
  );
};
