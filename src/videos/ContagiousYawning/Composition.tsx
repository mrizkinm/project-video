import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
} from 'remotion';

// Import 8 Dedicated Scenes for Episode 5
import { Scene1_PsychologicalTrigger } from './scenes/Scene1_PsychologicalTrigger';
import { Scene2_PetContagion } from './scenes/Scene2_PetContagion';
import { Scene3_MirrorNeurons } from './scenes/Scene3_MirrorNeurons';
import { Scene4_EmpathyMechanism } from './scenes/Scene4_EmpathyMechanism';
import { Scene5_BrainRadiator } from './scenes/Scene5_BrainRadiator';
import { Scene6_EmpathyRadar } from './scenes/Scene6_EmpathyRadar';
import { Scene7_SocialValidation } from './scenes/Scene7_SocialValidation';
import { Scene8_OutroCTA } from './scenes/Scene8_OutroCTA';

// Shared Components
import { SceneTransition } from '../../shared/effects/SceneTransition';
import { ViralCaptions } from '../../shared/ui/ViralCaptions';
import { ProgressBar } from '../../components/ProgressBar';

/**
 * Episode 5: "Kenapa Nguap Itu Bisa Nular?" (Contagious Yawning & Mirror Neurons)
 * Saluran: Tiba-Tiba Paham (@tibatibapaham)
 * Format: 9:16 Vertical (1080 x 1920) @ 30 FPS
 * Total Durasi Final: 2177 frame (~72.57 detik)
 * Subtitle Kinetik: Maksimal 3-4 kata per chunk (Rule 2 GEMINI.md)
 */
export const ContagiousYawningVideo: React.FC = () => {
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

      {/* 🎵 BACKGROUND MUSIC (Sneaky / Mystery Theme - Ducked to 14% for crystal clear VO) */}
      <Audio
        src={staticFile('audio/bgm/bgm_mystery.mp3')}
        volume={(f) => {
          if (f > 2110) {
            return interpolate(f, [2110, 2177], [0.14, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }
          return 0.14;
        }}
        loop
      />

      {/* ══════════════════════════════════════════════════════════════
          SCENE 1: 0 - 9.27s (278 frames)
          Voiceover: 8.75s (263 frames) + 15 frames safety breathing room
          Naskah: "Lihat orang nguap, kamu ikutan nguap. Bahkan baru baca kata 'NGUAP' di layar ini aja... rahangmu udah mulai gatal mau kebuka, kan?"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={278}>
        <Scene1_PsychologicalTrigger />
        <Audio src={staticFile('audio/ep5_voiceover/scene1.mp3')} volume={1.0} />

        {/* Dynamic Chunk 1 (frames 0 - 55) */}
        <Sequence from={0} durationInFrames={55}>
          <ViralCaptions text="Lihat orang nguap..." highlightWord="orang nguap..." />
        </Sequence>
        {/* Dynamic Chunk 2 (frames 55 - 110) */}
        <Sequence from={55} durationInFrames={55}>
          <ViralCaptions text="...kamu ikutan nguap." highlightWord="ikutan nguap." />
        </Sequence>
        {/* Dynamic Chunk 3 (frames 110 - 165) */}
        <Sequence from={110} durationInFrames={55}>
          <ViralCaptions text="Bahkan baru baca kata 'NGUAP'..." highlightWord="'NGUAP'" />
        </Sequence>
        {/* Dynamic Chunk 4 (frames 165 - 215) */}
        <Sequence from={165} durationInFrames={50}>
          <ViralCaptions text="...di layar ini aja..." highlightWord="di layar" />
        </Sequence>
        {/* Dynamic Chunk 5 (frames 215 - 250) */}
        <Sequence from={215} durationInFrames={35}>
          <ViralCaptions text="...rahangmu udah mulai gatal..." highlightWord="mulai gatal" />
        </Sequence>
        {/* Dynamic Chunk 6 (frames 250 - 278) */}
        <Sequence from={250} durationInFrames={28}>
          <ViralCaptions text="...mau kebuka, kan?" highlightWord="kebuka, kan?" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 1→2: Centered at frame 278 (frames 272-284) */}
      <Sequence from={272} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#ec4899" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.16} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 2: 9.27s - 18.37s (273 frames, from 278 to 551)
          Voiceover: 8.59s (258 frames) + 15 frames safety breathing room
          Naskah: "Nguap menular itu salah satu fenomena paling aneh di bumi. Bahkan anjing atau kucing peliharaanmu bisa ikutan nguap pas ngeliat kamu nguap!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={278} durationInFrames={273}>
        <Scene2_PetContagion />
        <Audio src={staticFile('audio/ep5_voiceover/scene2.mp3')} volume={1.0} />

        {/* Dynamic Chunk 1 (frames 0 - 50) */}
        <Sequence from={0} durationInFrames={50}>
          <ViralCaptions text="Nguap menular itu..." highlightWord="Nguap menular" />
        </Sequence>
        {/* Dynamic Chunk 2 (frames 50 - 95) */}
        <Sequence from={50} durationInFrames={45}>
          <ViralCaptions text="...salah satu fenomena..." highlightWord="fenomena" />
        </Sequence>
        {/* Dynamic Chunk 3 (frames 95 - 140) */}
        <Sequence from={95} durationInFrames={45}>
          <ViralCaptions text="...paling aneh di bumi." highlightWord="paling aneh" />
        </Sequence>
        {/* Dynamic Chunk 4 (frames 140 - 185) */}
        <Sequence from={140} durationInFrames={45}>
          <ViralCaptions text="Bahkan anjing atau kucing..." highlightWord="anjing atau kucing" />
        </Sequence>
        {/* Dynamic Chunk 5 (frames 185 - 230) */}
        <Sequence from={185} durationInFrames={45}>
          <ViralCaptions text="...peliharaanmu bisa ikutan nguap..." highlightWord="ikutan nguap" />
        </Sequence>
        {/* Dynamic Chunk 6 (frames 230 - 273) */}
        <Sequence from={230} durationInFrames={43}>
          <ViralCaptions text="...pas ngeliat kamu nguap!" highlightWord="kamu nguap!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 2→3: Centered at frame 551 (frames 545-557) */}
      <Sequence from={545} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#38bdf8" />
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.20} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 3: 18.37s - 27.33s (269 frames, from 551 to 820)
          Voiceover: 8.44s (254 frames) + 15 frames safety breathing room
          Naskah: "Tapi tenang, kamu nguap bukan melulu karena kurang tidur. Di dalam otak kita, ada sistem saraf canggih bernama Mirror Neurons!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={551} durationInFrames={269}>
        <Scene3_MirrorNeurons />
        <Audio src={staticFile('audio/ep5_voiceover/scene3.mp3')} volume={1.0} />

        {/* Dynamic Chunk 1 (frames 0 - 55) */}
        <Sequence from={0} durationInFrames={55}>
          <ViralCaptions text="Tapi tenang, kamu nguap..." highlightWord="Tapi tenang," />
        </Sequence>
        {/* Dynamic Chunk 2 (frames 55 - 110) */}
        <Sequence from={55} durationInFrames={55}>
          <ViralCaptions text="...bukan melulu karena kurang tidur." highlightWord="kurang tidur." />
        </Sequence>
        {/* Dynamic Chunk 3 (frames 110 - 165) */}
        <Sequence from={110} durationInFrames={55}>
          <ViralCaptions text="Di dalam otak kita..." highlightWord="otak kita..." />
        </Sequence>
        {/* Dynamic Chunk 4 (frames 165 - 215) */}
        <Sequence from={165} durationInFrames={50}>
          <ViralCaptions text="...ada sistem saraf canggih..." highlightWord="saraf canggih" />
        </Sequence>
        {/* Dynamic Chunk 5 (frames 215 - 269) */}
        <Sequence from={215} durationInFrames={54}>
          <ViralCaptions text="...bernama Mirror Neurons!" highlightWord="Mirror Neurons!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 3→4: Centered at frame 820 (frames 814-826) */}
      <Sequence from={814} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#06b6d4" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.16} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 4: 27.33s - 36.03s (261 frames, from 820 to 1081)
          Voiceover: 8.20s (246 frames) + 15 frames safety breathing room
          Naskah: "Neuron cermin ini bertugas meniru tindakan orang lain secara otomatis, agar kita bisa merasakan apa yang orang lain rasakan."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={820} durationInFrames={261}>
        <Scene4_EmpathyMechanism />
        <Audio src={staticFile('audio/ep5_voiceover/scene4.mp3')} volume={1.0} />

        {/* Dynamic Chunk 1 (frames 0 - 60) */}
        <Sequence from={0} durationInFrames={60}>
          <ViralCaptions text="Neuron cermin ini bertugas..." highlightWord="Neuron cermin" />
        </Sequence>
        {/* Dynamic Chunk 2 (frames 60 - 115) */}
        <Sequence from={60} durationInFrames={55}>
          <ViralCaptions text="...meniru tindakan orang lain..." highlightWord="meniru tindakan" />
        </Sequence>
        {/* Dynamic Chunk 3 (frames 115 - 165) */}
        <Sequence from={115} durationInFrames={50}>
          <ViralCaptions text="...secara otomatis..." highlightWord="secara otomatis..." />
        </Sequence>
        {/* Dynamic Chunk 4 (frames 165 - 210) */}
        <Sequence from={165} durationInFrames={45}>
          <ViralCaptions text="...agar kita bisa merasakan..." highlightWord="bisa merasakan..." />
        </Sequence>
        {/* Dynamic Chunk 5 (frames 210 - 261) */}
        <Sequence from={210} durationInFrames={51}>
          <ViralCaptions text="...apa yang orang lain rasakan." highlightWord="orang lain rasakan." />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 4→5: Centered at frame 1081 (frames 1075-1087) */}
      <Sequence from={1075} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#0284c7" />
        <Audio src={staticFile('audio/sfx/glitch.wav')} volume={0.18} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 5: 36.03s - 45.47s (283 frames, from 1081 to 1364)
          Voiceover: 8.91s (268 frames) + 15 frames safety breathing room
          Naskah: "Zaman purba dulu, nguap barengan dipakai buat sinkronisasi kelompok: mendinginkan suhu otak dan memastikan semua anggota tetap waspada!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1081} durationInFrames={283}>
        <Scene5_BrainRadiator />
        <Audio src={staticFile('audio/ep5_voiceover/scene5.mp3')} volume={1.0} />

        {/* Dynamic Chunk 1 (frames 0 - 55) */}
        <Sequence from={0} durationInFrames={55}>
          <ViralCaptions text="Zaman purba dulu..." highlightWord="Zaman purba" />
        </Sequence>
        {/* Dynamic Chunk 2 (frames 55 - 105) */}
        <Sequence from={55} durationInFrames={50}>
          <ViralCaptions text="...nguap barengan dipakai..." highlightWord="nguap barengan" />
        </Sequence>
        {/* Dynamic Chunk 3 (frames 105 - 150) */}
        <Sequence from={105} durationInFrames={45}>
          <ViralCaptions text="...buat sinkronisasi kelompok..." highlightWord="sinkronisasi kelompok" />
        </Sequence>
        {/* Dynamic Chunk 4 (frames 150 - 195) */}
        <Sequence from={150} durationInFrames={45}>
          <ViralCaptions text="...mendinginkan suhu otak..." highlightWord="mendinginkan suhu" />
        </Sequence>
        {/* Dynamic Chunk 5 (frames 195 - 240) */}
        <Sequence from={195} durationInFrames={45}>
          <ViralCaptions text="...dan memastikan semua anggota..." highlightWord="semua anggota" />
        </Sequence>
        {/* Dynamic Chunk 6 (frames 240 - 283) */}
        <Sequence from={240} durationInFrames={43}>
          <ViralCaptions text="...tetap waspada!" highlightWord="tetap waspada!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 5→6: Centered at frame 1364 (frames 1358-1370) */}
      <Sequence from={1358} durationInFrames={12}>
        <SceneTransition type="wipe-diagonal" durationFrames={12} color="#10b981" />
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.16} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 6: 45.47s - 56.10s (319 frames, from 1364 to 1683)
          Voiceover: 10.11s (304 frames) + 15 frames safety breathing room
          Naskah: "Makanya, makin tinggi rasa empatimu, makin gampang kamu ketularan nguap. Penelitian membuktikan orang yang manipulatif dan minim empati justru kebal!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1364} durationInFrames={319}>
        <Scene6_EmpathyRadar />
        <Audio src={staticFile('audio/ep5_voiceover/scene6.mp3')} volume={1.0} />

        {/* Dynamic Chunk 1 (frames 0 - 50) */}
        <Sequence from={0} durationInFrames={50}>
          <ViralCaptions text="Makanya, makin tinggi..." highlightWord="makin tinggi" />
        </Sequence>
        {/* Dynamic Chunk 2 (frames 50 - 100) */}
        <Sequence from={50} durationInFrames={50}>
          <ViralCaptions text="...rasa empatimu..." highlightWord="rasa empatimu..." />
        </Sequence>
        {/* Dynamic Chunk 3 (frames 100 - 150) */}
        <Sequence from={100} durationInFrames={50}>
          <ViralCaptions text="...makin gampang ketularan nguap." highlightWord="ketularan nguap." />
        </Sequence>
        {/* Dynamic Chunk 4 (frames 150 - 200) */}
        <Sequence from={150} durationInFrames={50}>
          <ViralCaptions text="Penelitian membuktikan..." highlightWord="Penelitian" />
        </Sequence>
        {/* Dynamic Chunk 5 (frames 200 - 245) */}
        <Sequence from={200} durationInFrames={45}>
          <ViralCaptions text="...orang yang manipulatif..." highlightWord="manipulatif" />
        </Sequence>
        {/* Dynamic Chunk 6 (frames 245 - 280) */}
        <Sequence from={245} durationInFrames={35}>
          <ViralCaptions text="...dan minim empati..." highlightWord="minim empati" />
        </Sequence>
        {/* Dynamic Chunk 7 (frames 280 - 319) */}
        <Sequence from={280} durationInFrames={39}>
          <ViralCaptions text="...justru kebal!" highlightWord="justru kebal!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 6→7: Centered at frame 1683 (frames 1677-1689) */}
      <Sequence from={1677} durationInFrames={12}>
        <SceneTransition type="circle-reveal" durationFrames={12} color="#34d399" />
        <Audio src={staticFile('audio/sfx/chime.wav')} volume={0.20} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 7: 56.10s - 65.07s (269 frames, from 1683 to 1952)
          Voiceover: 8.44s (254 frames) + 15 frames safety breathing room
          Naskah: "Jadi kalau dari tadi kamu udah nguap berkali-kali, selamat! Itu bukti ilmiah kalau otakmu punya rasa empati sosial yang sehat."
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1683} durationInFrames={269}>
        <Scene7_SocialValidation />
        <Audio src={staticFile('audio/ep5_voiceover/scene7.mp3')} volume={1.0} />

        {/* Dynamic Chunk 1 (frames 0 - 55) */}
        <Sequence from={0} durationInFrames={55}>
          <ViralCaptions text="Jadi kalau dari tadi..." highlightWord="dari tadi" />
        </Sequence>
        {/* Dynamic Chunk 2 (frames 55 - 105) */}
        <Sequence from={55} durationInFrames={50}>
          <ViralCaptions text="...kamu udah nguap berkali-kali..." highlightWord="berkali-kali..." />
        </Sequence>
        {/* Dynamic Chunk 3 (frames 105 - 145) */}
        <Sequence from={105} durationInFrames={40}>
          <ViralCaptions text="...selamat!" highlightWord="selamat!" />
        </Sequence>
        {/* Dynamic Chunk 4 (frames 145 - 185) */}
        <Sequence from={145} durationInFrames={40}>
          <ViralCaptions text="Itu bukti ilmiah..." highlightWord="bukti ilmiah" />
        </Sequence>
        {/* Dynamic Chunk 5 (frames 185 - 225) */}
        <Sequence from={185} durationInFrames={40}>
          <ViralCaptions text="...kalau otakmu punya..." highlightWord="otakmu punya" />
        </Sequence>
        {/* Dynamic Chunk 6 (frames 225 - 269) */}
        <Sequence from={225} durationInFrames={44}>
          <ViralCaptions text="...rasa empati sosial sehat!" highlightWord="empati sosial sehat!" />
        </Sequence>
      </Sequence>

      {/* ✨ TRANSITION 7→8: Centered at frame 1952 (frames 1946-1958) */}
      <Sequence from={1946} durationInFrames={12}>
        <SceneTransition type="flash-cut" durationFrames={12} color="#ef4444" />
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.20} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════════
          SCENE 8: 65.07s - 72.57s (225 frames, from 1952 to 2177)
          Voiceover: 7.00s (210 frames) + 15 frames safety breathing room
          Naskah: "Jujur, selama nonton video ini kamu udah nguap berapa kali? Tulis di komentar dan follow biar Tiba-Tiba Paham!"
          ══════════════════════════════════════════════════════════════ */}
      <Sequence from={1952} durationInFrames={225}>
        <Scene8_OutroCTA />
        <Audio src={staticFile('audio/ep5_voiceover/scene8.mp3')} volume={1.0} />

        {/* Dynamic Chunk 1 (frames 0 - 50) */}
        <Sequence from={0} durationInFrames={50}>
          <ViralCaptions text="Jujur, selama nonton video ini..." highlightWord="nonton video ini" />
        </Sequence>
        {/* Dynamic Chunk 2 (frames 50 - 105) */}
        <Sequence from={50} durationInFrames={55}>
          <ViralCaptions text="...kamu udah nguap berapa kali?" highlightWord="berapa kali?" />
        </Sequence>
        {/* Dynamic Chunk 3 (frames 105 - 155) */}
        <Sequence from={105} durationInFrames={50}>
          <ViralCaptions text="Tulis di komentar..." highlightWord="Tulis di komentar" />
        </Sequence>
        {/* Dynamic Chunk 4 (frames 155 - 225) */}
        <Sequence from={155} durationInFrames={70}>
          <ViralCaptions text="...dan follow biar Tiba-Tiba Paham!" highlightWord="Tiba-Tiba Paham!" />
        </Sequence>
      </Sequence>

      {/* 📊 BOTTOM PROGRESS BAR */}
      <ProgressBar />
    </AbsoluteFill>
  );
};
