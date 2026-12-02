# 🧠 PRD — Tiba-Tiba Paham (`@tibatibapaham`)
> **Proyek:** Serial video pop-science & psikologi pendek format TikTok / Instagram Reels / YouTube Shorts  
> **Tech Stack:** Remotion (TypeScript + React)  
> **Workspace:** `c:\more\project-video`  
> **Last Updated:** 2026-11-30

---

## 1. Visi Produk

Membuat serial video pop-science dan psikologi keseharian yang **retensi tinggi**, informatif, dan ekspresif menggunakan kode (Remotion), bergaya visual modern *Kurzgesagt* dan *Vox* tanpa bergantung pada generator video AI eksternal.

- **Target Platform:** TikTok · Instagram Reels · YouTube Shorts · Facebook Reels
- **Target Audience:** Remaja & dewasa muda (17–30 tahun) yang penasaran dengan fenomena otak dan tubuh sehari-hari.

---

## 2. Spesifikasi Teknis (Wajib Dipatuhi)

| Parameter | Nilai |
|-----------|-------|
| Format | Vertikal 9:16 (Video & Cover) · 1640×924 (Facebook Cover) |
| Resolusi native & render | **1080 × 1920 px** (Full HD, tanpa downscale) |
| Frame rate | **30 fps** |
| Durasi ideal Shorts | **30 – 42 detik** (900 – 1.260 frame, 5–6 scene padat) |
| Codec | H.264 (MP4) |
| Tipografi lokal offline | **Fredoka Bold** (`public/fonts/Fredoka.ttf`) & **Plus Jakarta Sans** (`public/fonts/PlusJakartaSans.ttf`) |

> [!IMPORTANT]
> Selalu jalankan rendering melalui `cmd.exe /c "npx remotion ..."` dengan `BypassSandbox: true` di Windows. Gunakan binary ffmpeg bawaan Remotion di `node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe`.

---

## 3. Struktur Direktori Utama

```text
c:\more\project-video\
├── GEMINI.md                         ← Hard rules produksi video
├── PRD.md                            ← Dokumen spesifikasi produk (ini)
├── README.md                         ← Dokumentasi katalog & CLI
├── docs/
│   ├── BRAND_IDENTITY_GUIDE.md
│   ├── CONTENT_AND_MONETIZATION_STRATEGY.md
│   ├── EPISODE_PRODUCTION_PACK.md    ← Katalog Ep 1–14 + Roadmap Ep 15–17
│   └── VIDEO_PRODUCTION_RULES.md
├── public/
│   ├── audio/
│   │   ├── ep2_voiceover/ ... ep14_voiceover/
│   │   ├── bgm/                      ← sneaky_snitch.mp3, dll.
│   │   └── sfx/                      ← pop.wav, whoosh.wav, ding.wav, glitch.wav
│   └── fonts/                        ← Fredoka.ttf & PlusJakartaSans.ttf
├── src/
│   ├── Root.tsx                      ← Pendaftaran seluruh Composition & Cover
│   ├── shared/
│   │   ├── characters/
│   │   │   ├── MainCharacter.tsx     ← Karakter utama (outfit, shirtColor, hairStyle, glasses)
│   │   │   └── BrainMascot.tsx       ← Maskot otak (auto-blink & head-tilt)
│   │   ├── effects/
│   │   │   ├── CameraRig.tsx         ← Virtual push-in, pan, & shake terbatas benturan
│   │   │   ├── ParticleBackground.tsx
│   │   │   └── SceneTransition.tsx
│   │   ├── environments/
│   │   └── ui/
│   │       └── ViralCaptions.tsx     ← Subtitle 3–4 kata verbatim (bottom: 380px)
│   └── videos/                       ← Folder per episode (Ep 0–14)
└── out/                              ← Output MP4 final & Cover PNG
```

---

## 4. Komponen Reusable & Fitur Terbaru

1. **`MainCharacter.tsx`:** Mendukung `mood` (`confused` | `eureka` | `happy` | `sleepy` | `shocked` | `thinking`), `outfit` (`default` | `shorts` untuk baju lengan pendek + celana pendek renang tanpa sepatu), `shirtColor` (`blue` | `emerald` | `purple`), `hairStyle` (`curtain` | `spiky`), `glasses`, `flipX`, `sweatDrop`, dan `holdingItem`.
2. **`BrainMascot.tsx`:** Dilengkapi *auto-blink* & *head-tilt* alami (`frame > 0` agar cover frame 0 tetap terbuka matanya).
3. **`CameraRig.tsx`:** *Smooth push-in* (`scale 1.0 → 1.05–1.07`) dan kembali ke `scale = 1.0` pada scene penutup *Seamless Loop*. `shakeAtFrame` **dilarang** untuk momen non-benturan.
4. **`ViralCaptions.tsx`:** Font `38px`, posisi `bottom: 380px`, **tanpa category badge**, maksimal **3–4 kata per chunk**, 100% verbatim mengikuti jeda napas audio (*acoustic pause*).

---

## 5. Standar Visual, Storytelling, & Retensi (Aturan Aktif)

- **Clean Screen Standard:** Dilarang memasang watermark sudut atas atau tagar statis di dalam video.
- **Latar Kondisi Real & Metafora Ruang Nyata:**
  - **Scene 1** (dan Scene 5 *Seamless Loop* 1:1) **dilarang** memakai `ParticleBackground` bila setting berada di dunia nyata (kamar, kafe diskusi, gerbong KRL, tepi kolam). Wajib menampilkan lingkungan nyata utuh sejak Frame 0 (*Zero Fade-In*).
  - **Scene 2–4 (Penjelasan Sains)** mengutamakan **metafora ruang nyata bernuansa *moody dark*** (pegunungan berkabut, perpustakaan gelap bersenter, ruang belajar hangat) dengan gaya **80% Dark Atmospheric + 20% Motion Polish** (*squash-and-stretch*, *gravity drop-in*, *crossfade* 15–18 frame antar sub-fase, dan *line drawing* `strokeDashoffset`).
- **Minim Tulisan Statis (*Show, Don't Write*):** Hindari pill/teks penjelasan panjang yang sudah dibacakan oleh `ViralCaptions`. Gunakan komponen visual nyata dengan label singkat 1–3 kata.
- **Zero Voiceover Clipping:** Setiap akhir scene wajib memiliki *safety breathing room* **+12 s/d +17 frame** (+0.4s–0.6s).
- **Anti-AI Slop:** 0 emoji di diagram/header sains; maksimal 1–2 emoji pada caption media sosial (panjang 25–45 kata, 3–4 tagar resmi).
- **Cover Episode (`Ep<N>_Cover.png`):** 1080×1920 *center-crop safe*, headline Fredoka Bold `76–104px`, tanpa badge nomor episode, dan komposisi variatif.

---

## 6. Perintah Render Cepat

```cmd
cmd.exe /c "npx remotion render DunningKruger out\Ep14_DunningKruger_final.mp4"
cmd.exe /c "npx remotion still Ep14-Cover out\Ep14_Cover.png --frame=0"
```
