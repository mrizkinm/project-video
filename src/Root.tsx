import React from 'react';
import { Composition, staticFile } from 'remotion';
import { IntroTibaTibaPahamVideo } from './videos/IntroTibaTibaPaham/Composition';
import { DoorwayEffectVideo } from './videos/DoorwayEffect/Composition';
import { DoorwayEffectCover } from './videos/DoorwayEffect/Cover';
import { CoffeeParadoxVideo } from './videos/CoffeeParadox/Composition';
import { CoffeeParadoxCover } from './videos/CoffeeParadox/Cover';
import { HypnicJerkVideo } from './videos/HypnicJerk/Composition';
import { HypnicJerkCover } from './videos/HypnicJerk/Cover';
import { VoiceConfrontationVideo } from './videos/VoiceConfrontation/Composition';
import { VoiceConfrontationCover } from './videos/VoiceConfrontation/Cover';
import { ContagiousYawningVideo } from './videos/ContagiousYawning/Composition';
import { ContagiousYawningCover } from './videos/ContagiousYawning/Cover';
import { SpicyFoodParadoxVideo } from './videos/SpicyFoodParadox/Composition';
import { SpicyFoodParadoxCover } from './videos/SpicyFoodParadox/Cover';
import { EyelidMyokymiaVideo } from './videos/EyelidMyokymia/Composition';
import { EyelidMyokymiaCover } from './videos/EyelidMyokymia/Cover';
import { BrainFreezeVideo } from './videos/BrainFreeze/Composition';
import { BrainFreezeCover } from './videos/BrainFreeze/Cover';
import { MerindingFrissonVideo } from './videos/MerindingFrisson/Composition';
import { MerindingFrissonCover } from './videos/MerindingFrisson/Cover';
import { PruneyFingersVideo } from './videos/PruneyFingers/Composition';
import { PruneyFingersCover } from './videos/PruneyFingers/Cover';
import { RevengeBedtimeVideo } from './videos/RevengeBedtime/Composition';
import { RevengeBedtimeCover } from './videos/RevengeBedtime/Cover';
import { ReadReceiptAnxietyVideo } from './videos/ReadReceiptAnxiety/Composition';
import { ReadReceiptAnxietyCover } from './videos/ReadReceiptAnxiety/Cover';
import { EarwormEffectVideo } from './videos/EarwormEffect/Composition';
import { EarwormEffectCover } from './videos/EarwormEffect/Cover';
import { FacebookCover } from './videos/IntroTibaTibaPaham/FacebookCover';
import { DunningKrugerVideo } from './videos/DunningKruger/Composition';
import { DunningKrugerCover } from './videos/DunningKruger/Cover';
import { PlaceboNoceboVideo } from './videos/PlaceboNocebo/Composition';
import { PlaceboNoceboCover } from './videos/PlaceboNocebo/Cover';
import { DejaVuEffectVideo } from './videos/DejaVuEffect/Composition';
import { DejaVuEffectCover } from './videos/DejaVuEffect/Cover';
import { Scene1_ColdGoosebumps } from './videos/MerindingFrisson/scenes/Scene1_ColdGoosebumps';
import { Scene2_TwoTypesParadox } from './videos/MerindingFrisson/scenes/Scene2_TwoTypesParadox';
import { Scene3_ArrectorPiliAnatomy } from './videos/MerindingFrisson/scenes/Scene3_ArrectorPiliAnatomy';
import { Scene4_EvolutionaryShield } from './videos/MerindingFrisson/scenes/Scene4_EvolutionaryShield';
import { Scene5_MusicalFrissonDopamine } from './videos/MerindingFrisson/scenes/Scene5_MusicalFrissonDopamine';
import { Scene6_EmotionalChills } from './videos/MerindingFrisson/scenes/Scene6_EmotionalChills';
import { Scene7_HalfPopulationStat } from './videos/MerindingFrisson/scenes/Scene7_HalfPopulationStat';
import { Scene8_OutroPoll } from './videos/MerindingFrisson/scenes/Scene8_OutroPoll';
import { Scene1_SleepyCoffee } from './videos/CoffeeParadox/scenes/Scene1_SleepyCoffee';
import { Scene2_CrashDilemma } from './videos/CoffeeParadox/scenes/Scene2_CrashDilemma';
import { Scene3_BrainParkingLot } from './videos/CoffeeParadox/scenes/Scene3_BrainParkingLot';
import { Scene4_AdenosineTraffic } from './videos/CoffeeParadox/scenes/Scene4_AdenosineTraffic';
import { Scene5_CaffeineCrash } from './videos/CoffeeParadox/scenes/Scene5_CaffeineCrash';
import { Scene6_NinetyMinuteHack } from './videos/CoffeeParadox/scenes/Scene6_NinetyMinuteHack';
import { Scene7_OutroCTA } from './videos/CoffeeParadox/scenes/Scene7_OutroCTA';
import {
  PFP_Concept1_Eureka,
  PFP_Concept2_Brain,
  PFP_Concept3_Monogram,
  PFP_Comparison,
} from './branding/ProfilePictures';
import {
  YouTubeBanner,
  Highlight_MulaiSini,
  Highlight_OtakKita,
  Highlight_Relatable,
  Highlight_TanyaSains,
  Highlight_BalikLayar,
  HighlightShowcase,
} from './branding/SocialAssets';

export const Root: React.FC = () => {
  return (
    <>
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
      {/* VIDEO 0: Intro Channel / Trailer (29.00 seconds / 870 frames @ 30 fps) */}
      <Composition
        id="IntroTibaTibaPaham"
        component={IntroTibaTibaPahamVideo}
        durationInFrames={870}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 1: The Doorway Effect (38 seconds / 1140 frames @ 30 fps) */}
      <Composition
        id="DoorwayEffect"
        component={DoorwayEffectVideo}
        durationInFrames={1140}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 1 COVER / THUMBNAIL */}
      <Composition
        id="Ep1-Cover"
        component={DoorwayEffectCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 2: Coffee Paradox - Kenapa Minum Kopi Malah Ngantuk (62.67 seconds / 1880 frames @ 30 fps) */}
      <Composition
        id="CoffeeParadox"
        component={CoffeeParadoxVideo}
        durationInFrames={1880}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 2 COVER / THUMBNAIL */}
      <Composition
        id="Ep2-Cover"
        component={CoffeeParadoxCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 3: Hypnic Jerk - Kenapa Pas Mau Tidur Kaki Berasa Jatuh dari Jurang (40.67 seconds / 1220 frames @ 30 fps) */}
      <Composition
        id="HypnicJerk"
        component={HypnicJerkVideo}
        durationInFrames={1220}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 3 COVER / THUMBNAIL */}
      <Composition
        id="Ep3-Cover"
        component={HypnicJerkCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 4: Voice Confrontation Effect - Kenapa Suara Rekaman Sendiri Kedengeran Asing & Geli (59.43 seconds / 1783 frames @ 30 fps) */}
      <Composition
        id="VoiceConfrontation"
        component={VoiceConfrontationVideo}
        durationInFrames={1783}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* COVER 4: Voice Confrontation Effect */}
      <Composition
        id="Ep4-Cover"
        component={VoiceConfrontationCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 5: Contagious Yawning - Kenapa Nguap Itu Bisa Nular (72.57 seconds / 2177 frames @ 30 fps) */}
      <Composition
        id="ContagiousYawning"
        component={ContagiousYawningVideo}
        durationInFrames={2177}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* COVER 5: Contagious Yawning */}
      <Composition
        id="Ep5-Cover"
        component={ContagiousYawningCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 6: Spicy Food Paradox - Kenapa Minum Air Putih Pas Kepedasan Malah Bikin Tambah Terbakar (68.00 seconds / 2040 frames @ 30 fps) */}
      <Composition
        id="SpicyFoodParadox"
        component={SpicyFoodParadoxVideo}
        durationInFrames={2040}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* COVER 6: Spicy Food Paradox */}
      <Composition
        id="Ep6-Cover"
        component={SpicyFoodParadoxCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 7: Eyelid Myokymia - Mata Tiba-Tiba Kedutan: Mitos Rezeki vs Glitch Otot Asli (43.33 seconds / 1300 frames @ 30 fps) */}
      <Composition
        id="EyelidMyokymia"
        component={EyelidMyokymiaVideo}
        durationInFrames={1300}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 7 COVER / THUMBNAIL */}
      <Composition
        id="Ep7-Cover"
        component={EyelidMyokymiaCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 8: Brain Freeze - Kenapa Makan Es Bikin Kepala Tertusuk? (44.27 seconds / 1328 frames @ 30 fps) */}
      <Composition
        id="BrainFreeze"
        component={BrainFreezeVideo}
        durationInFrames={1328}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 8 COVER / THUMBNAIL */}
      <Composition
        id="Ep8-Cover"
        component={BrainFreezeCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 9: Merinding: Kedinginan vs Terpukau Musik (Piloerection & Musical Frisson) (60.43 seconds / 1813 frames @ 30 fps) */}
      <Composition
        id="MerindingFrisson"
        component={MerindingFrissonVideo}
        durationInFrames={1813}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 9 COVER / THUMBNAIL */}
      <Composition
        id="Ep9-Cover"
        component={MerindingFrissonCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ── EPISODE 9 SCENE PREVIEWS (1080 x 1920) ── */}
      <Composition
        id="Ep9-Scene1-ColdGoosebumps"
        component={Scene1_ColdGoosebumps}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep9-Scene2-TwoTypesParadox"
        component={Scene2_TwoTypesParadox}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep9-Scene3-ArrectorPiliAnatomy"
        component={Scene3_ArrectorPiliAnatomy}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep9-Scene4-EvolutionaryShield"
        component={Scene4_EvolutionaryShield}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep9-Scene5-MusicalFrissonDopamine"
        component={Scene5_MusicalFrissonDopamine}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep9-Scene6-EmotionalChills"
        component={Scene6_EmotionalChills}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep9-Scene7-HalfPopulationStat"
        component={Scene7_HalfPopulationStat}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep9-Scene8-OutroPoll"
        component={Scene8_OutroPoll}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ── EPISODE 2 SCENE PREVIEWS (1080 x 1920) ── */}
      <Composition
        id="Ep2-Scene1-SleepyCoffee"
        component={Scene1_SleepyCoffee}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep2-Scene2-CrashDilemma"
        component={Scene2_CrashDilemma}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep2-Scene3-BrainParkingLot"
        component={Scene3_BrainParkingLot}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep2-Scene4-AdenosineTraffic"
        component={Scene4_AdenosineTraffic}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep2-Scene5-CaffeineCrash"
        component={Scene5_CaffeineCrash}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep2-Scene6-NinetyMinuteHack"
        component={Scene6_NinetyMinuteHack}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep2-Scene7-OutroCTA"
        component={Scene7_OutroCTA}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ── PROFILE PICTURE (PFP) ASSETS (1080x1080 Square Avatar) ── */}
      <Composition
        id="PFP-Concept1-Eureka"
        component={PFP_Concept1_Eureka}
        durationInFrames={30}
        fps={30}
        width={1080}
        height={1080}
      />

      <Composition
        id="PFP-Concept2-Brain"
        component={PFP_Concept2_Brain}
        durationInFrames={30}
        fps={30}
        width={1080}
        height={1080}
      />

      <Composition
        id="PFP-Concept3-Monogram"
        component={PFP_Concept3_Monogram}
        durationInFrames={30}
        fps={30}
        width={1080}
        height={1080}
      />

      <Composition
        id="PFP-Comparison"
        component={PFP_Comparison}
        durationInFrames={30}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ── YOUTUBE CHANNEL BANNER (2560x1440 TV / Mobile Safe Zone) ── */}
      <Composition
        id="YouTube-Banner"
        component={YouTubeBanner}
        durationInFrames={30}
        fps={30}
        width={2560}
        height={1440}
      />

      {/* ── INSTAGRAM HIGHLIGHT COVERS (1080x1080 Square Covers) ── */}
      <Composition
        id="Highlight-MulaiSini"
        component={Highlight_MulaiSini}
        durationInFrames={30}
        fps={30}
        width={1080}
        height={1080}
      />

      <Composition
        id="Highlight-OtakKita"
        component={Highlight_OtakKita}
        durationInFrames={30}
        fps={30}
        width={1080}
        height={1080}
      />

      <Composition
        id="Highlight-Relatable"
        component={Highlight_Relatable}
        durationInFrames={30}
        fps={30}
        width={1080}
        height={1080}
      />

      <Composition
        id="Highlight-TanyaSains"
        component={Highlight_TanyaSains}
        durationInFrames={30}
        fps={30}
        width={1080}
        height={1080}
      />

      <Composition
        id="Highlight-BalikLayar"
        component={Highlight_BalikLayar}
        durationInFrames={30}
        fps={30}
        width={1080}
        height={1080}
      />

      <Composition
        id="Highlight-Showcase"
        component={HighlightShowcase}
        durationInFrames={30}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* VIDEO 10: Pruney Fingers / Jari Keriput di Air (34.97 seconds / 1049 frames @ 30 fps) */}
      <Composition
        id="PruneyFingers"
        component={PruneyFingersVideo}
        durationInFrames={1049}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* COVER 10: Pruney Fingers */}
      <Composition
        id="Ep10-Cover"
        component={PruneyFingersCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 11: Revenge Bedtime Procrastination (34.07 seconds / 1022 frames @ 30 fps) */}
      <Composition
        id="RevengeBedtime"
        component={RevengeBedtimeVideo}
        durationInFrames={1022}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* COVER 11: Revenge Bedtime Procrastination */}
      <Composition
        id="Ep11-Cover"
        component={RevengeBedtimeCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 12: Read Receipt Anxiety / Chat Di-Read Doang (32.17 seconds / 965 frames @ 30 fps) */}
      <Composition
        id="ReadReceiptAnxiety"
        component={ReadReceiptAnxietyVideo}
        durationInFrames={965}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 12 COVER */}
      <Composition
        id="Ep12-Cover"
        component={ReadReceiptAnxietyCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 13: Earworm Effect / Lagu Nyangkut di Kepala (30.83 seconds / 925 frames @ 30 fps) */}
      <Composition
        id="EarwormEffect"
        component={EarwormEffectVideo}
        durationInFrames={925}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 13 COVER */}
      <Composition
        id="Ep13-Cover"
        component={EarwormEffectCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* FACEBOOK PAGE COVER (1640 x 924) */}
      <Composition
        id="Facebook-Cover"
        component={FacebookCover}
        durationInFrames={1}
        fps={30}
        width={1640}
        height={924}
      />

      {/* VIDEO 14: Dunning-Kruger Effect (30.13 seconds / 904 frames @ 30 fps) */}
      <Composition
        id="DunningKruger"
        component={DunningKrugerVideo}
        durationInFrames={904}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 14 COVER */}
      <Composition
        id="Ep14-Cover"
        component={DunningKrugerCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 15: Placebo vs Nocebo (35.00 seconds / 1050 frames @ 30 fps) */}
      <Composition
        id="PlaceboNocebo"
        component={PlaceboNoceboVideo}
        durationInFrames={1050}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 15 COVER */}
      <Composition
        id="Ep15-Cover"
        component={PlaceboNoceboCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* VIDEO 16: Deja Vu Effect (34.00 seconds / 1020 frames @ 30 fps) */}
      <Composition
        id="DejaVuEffect"
        component={DejaVuEffectVideo}
        durationInFrames={1020}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* EPISODE 16 COVER */}
      <Composition
        id="Ep16-Cover"
        component={DejaVuEffectCover}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
