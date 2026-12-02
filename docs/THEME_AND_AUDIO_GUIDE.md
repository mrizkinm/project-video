# 🎨🎵 Panduan Tema Visual & Audio BGM — Tiba-Tiba Paham
> **Brand:** Tiba-Tiba Paham (`@tibatibapaham`)  
> **Format:** Short-form vertical video (9:16, `1080 × 1920`, `30 FPS`, durasi ideal `30–42 detik`) untuk TikTok, Instagram Reels, & YouTube Shorts.  
> **Fokus Konten:** Pop-science, psikologi keseharian, biologi manusia, dan fenomena unik.

---

## 🎨 Standar Tema Visual (80% Gaya Atmosferik + 20% Motion Polish)

Agar seluruh episode memiliki identitas visual yang konsisten, modern, dan tidak terasa seperti template presentasi (*anti-PPT*):

1. **Identitas Visual Channel:**
   - **Tone:** Pop-science modern ala *Kurzgesagt* & *Vox* dengan palet kanvas gelap atmosferik (`#0f172a` / `#0b1120`) dipadukan aksen kontras tinggi (`#facc15`, `#38bdf8`, `#10b981`, `#f59e0b`, `#f8fafc`).
   - **Keseimbangan Gaya (80/20):** Pertahankan 80% latar gelap atmosferik khas *Tiba-Tiba Paham* pada scene penjelasan sains, dan tambahkan 20% *motion polish* halus (`CameraRig`, *squash-and-stretch*, *staggered entrance* 8–12 frame, serta *crossfade* 15–18 frame antar sub-fase).
2. **Full Environmental Storytelling (Anti-Latar Sepi):**
   - **Scene 1 & Scene Penutup (*Seamless Loop*):** Wajib menampilkan latar kondisi nyata yang utuh (seperti ruang kamar, kafe/warung makan, ruang tamu, atau ruang kerja) sesuai konteks cerita — **dilarang** memakai `ParticleBackground` abstrak untuk setting dunia nyata.
   - **Scene 2–4 (Penjelasan Sains):** Utamakan metafora ruang nyata yang tematik dan bernuansa *moody dark* (misal pegunungan berkabut, perpustakaan raksasa bersenter, ruang belajar hangat, apotek/klinik). Jika `ParticleBackground` dipakai, hanya sebagai pelapis atmosfer tipis, bukan pengganti lingkungan utama.
3. **Tipografi Resmi (100% Lokal) & Clean Screen:**
   - **Headline / Stamp / Hook:** `Fredoka` (`public/fonts/Fredoka.ttf`).
   - **Subtitle / Penjelasan:** `Plus Jakarta Sans` (`public/fonts/PlusJakartaSans.ttf`).
   - **Clean Corners & Anti-AI Slop:** Tanpa watermark di sudut atas layar, tanpa *category badge* di atas subtitle, dan **0 emoji** di dalam label/diagram sains (utamakan ikon vektor SVG presisi).

---

## 🎛️ Standar Audio Mixing & Timing (Wajib Dipatuhi)

Agar suara vokal narator selalu jernih, tegas, dan tidak tertutup musik/efek suara:

| Elemen Audio | Target Volume | Deskripsi & Aturan |
| :--- | :---: | :--- |
| **Voiceover (VO)** | `1.0` (0 dB ref) | Vokal utama yang harus selalu terdengar paling depan, jernih, dan 100% verbatim dengan `ViralCaptions`. |
| **Background Music (BGM)** | `0.14 – 0.16` | Musik latar halus yang memberi atmosfer tanpa menabrak frekuensi suara manusia. |
| **Transition SFX (`whoosh.wav`)** | `0.14` | Desiran angin transisi layar yang halus (*subtle texture*) saat pergantian scene. |
| **Glitch / Static SFX (`glitch.wav`)** | `0.12` | Efek noise digital untuk momen error/jebakan otak; dijaga rendah agar tidak menusuk. |
| **Accent SFX (`pop.wav`, `ding.wav`, `chime.wav`, `bell.wav`)** | `0.14 – 0.16` | Aksen penekanan hook Frame-0, kemunculan poin, solusi/hack praktis, dan eureka. |

> [!IMPORTANT]
> **Aturan Emas Audio, Pacing & Seamless Loop:**
> 1. **Pure Instrumental:** Dilarang menggunakan BGM yang memiliki vokal manusia (termasuk *choir* atau *vocal chops*) karena frekuensinya menabrak pita vokal narator.
> 2. **Tempo Ideal (BPM) & Variasi Mood:** Gunakan tempo **95 – 115 BPM** yang seirama dengan ritme bicara edukasi modern. Variasikan mood BGM antar-episode sesuai emosi topik (tegang, energik, santai, atau misterius)—hindari memakai satu trek BGM yang sama terus-menerus.
> 3. **Instrumen Ramah Vokal:** Sangat direkomendasikan *pizzicato strings*, marimba, piano rhodes, dan arpeggio synth berulang (*loopable*).
> 4. **Zero Voiceover Clipping:** Setiap akhir scene wajib menyisakan *safety breathing room* **+12 s/d +17 frame** (+0.4 s/d +0.6 detik) agar akhir ucapan VO tidak terpotong transisi.
> 5. **BGM Steady Loop (Untuk Seamless Loop):** Pada episode yang memakai penutup *Seamless Loop* (kembali mulus ke Frame 0), pasang BGM dengan `loop` steady tanpa *fade-out* di akhir video agar transisi audio berulang tanpa jeda.
> 6. **Frame-0 & Micro-Stimuli (Tiap 2–3 Detik):** Berikan SFX aksen ringan (misal `pop.wav`) di Frame 0–15 untuk *pattern interrupt*, serta aksen audio/visual ringan tiap 2–3 detik untuk menjaga retensi.

---

## 📚 4 Kategori Tema Video & Referensi Musik

Gunakan panduan matriks tema di bawah ini saat memproduksi episode baru:

### 1. 🔍 Misteri Otak & Kebiasaan Unik (Quirky & Curious Science)
* **Karakter Topik:** Fenomena aneh yang sering dialami sehari-hari (*Doorway Effect*, nguap menular, *Dunning-Kruger*, *Earworm*, *Brain Freeze*).
* **Nuansa Audio:** Playful, rasa ingin tahu tinggi, seperti detektif yang memecahkan misteri lucu di tubuhnya sendiri.
* **Instrumen Utama:** *Pizzicato strings*, marimba, tik-tok jam dinding halus, ketukan mengendap-endap.
* **Referensi Lagu Populer:**
  * *Sneaky Snitch* – Kevin MacLeod
  * *Scheming Weasel* – Kevin MacLeod
  * *Investigations* – Kevin MacLeod
* **Kata Kunci Pencarian (Audio Library):**  
  `"Pizzicato"`, `"Curious Orchestral"`, `"Sneaky"`, `"Whimsical Comedy"`, `"Mystery Clock"`

---

### 2. 🌌 Sains Mendalam & Fenomena Tubuh (Epic & Mind-Blowing)
* **Karakter Topik:** Biologi seluler, sistem saraf, *Hypnic Jerk*, *Frisson* (merinding dengar musik), mekanisme otak & reseptor.
* **Nuansa Audio:** Megah, futuristik, estetik, cerdas ala tayangan **Kurzgesagt** atau **Veritasium**.
* **Instrumen Utama:** *Ambient synthwave*, arpeggio elektronik, sub-bass hangat, downtempo modern.
* **Referensi Lagu Populer:**
  * *Epic Mountain Music* (OST Kurzgesagt: track *Immune*, *The Egg*)
  * *HOME - Resonance* style
  * *C418* Ambient electronic
* **Kata Kunci Pencarian (Audio Library):**  
  `"Science Synth"`, `"Futuristic Downtempo"`, `"Electronic Ambient Arp"`, `"Space Tech"`

---

### 3. ☕ Psikologi Kasual & Kebiasaan Sehari-hari (Relatable & Cozy)
* **Karakter Topik:** *Revenge Bedtime Procrastination*, kopi bikin ngantuk, *Read Receipt Anxiety*, kebiasaan malam/pagi hari.
* **Nuansa Audio:** Santai, akrab, seperti mengobrol hangat di kamar atau kafe bersama teman yang cerdas.
* **Instrumen Utama:** *Upbeat Lo-Fi Hip Hop*, piano rhodes hangat, petikan gitar akustik kasual, *swing boom-bap drum*.
* **Referensi Lagu Populer:**
  * Koleksi *Lofi Girl / ChilledCow* (BPM ~90–105)
  * Track karya Kupla, Jinsang, atau Idealism
* **Kata Kunci Pencarian (Audio Library):**  
  `"Lo-Fi Study Beats"`, `"Chill Hop Jazzy"`, `"Coffee Shop Hip Hop"`, `"Warm Bedroom Beat"`

---

### 4. ⚖️ Mitos vs Fakta & Debunking Sains (Investigative & Fast-Paced)
* **Karakter Topik:** Menguji kebenaran mitos umum (paradox makanan pedas, aturan 5 detik, efek kafein, suara rekaman terdengar aneh).
* **Nuansa Audio:** Menegangkan, ritme cepat, investigatif ala jurnalisme visual **Vox** atau **Johnny Harris**.
* **Instrumen Utama:** Minimalist pulse bass, detak jam mekanik konstan, perkusi ritmis bertekanan.
* **Referensi Lagu Populer:**
  * Hans Zimmer minimalist clock pulse style (*Dunkirk / Interstellar tick-tock*)
* **Kata Kunci Pencarian (Audio Library):**  
  `"Ticking Clock Tension"`, `"Minimalist Bass Pulse"`, `"News Explainer Beat"`, `"Investigative Tech"`

---

## 🔎 Sumber Musik Bebas Royalti & Aman Monetisasi

1. **YouTube Audio Library (Gratis 100%):**
   * Lokasi: *YouTube Studio ➔ Koleksi Audio (Audio Library)*.
   * Pilih filter: **Genre: Cinematic / Ambient / Jazz / Hip Hop**, lalu filter lisensi **"Attribution Not Required"** agar tidak wajib mencantumkan kredit.
2. **Incompetech (Kevin MacLeod):**
   * Sumber terbaik untuk musik *quirky/comedy/pizzicato*. Lisensi gratis CC-BY 4.0 (cantumkan teks lisensi di deskripsi video).
3. **Platform Berbayar (Opsional untuk Skala Besar):**
   * **Epidemic Sound:** Standar kreator global dengan integrasi *clearance* akun TikTok/Instagram/YouTube otomatis.
   * **Artlist.io:** Lisensi universal tanpa batas waktu.

---

## 📦 Inventaris Aset Audio Saat Ini (`public/audio/`)

* **BGM (`public/audio/bgm/`):**
  * `public/audio/bgm/bgm_mystery.mp3` (Nuansa misteri/investigasi sains, `volume=0.14–0.16`).
  * `public/audio/bgm/lofi_mystery.wav` (Nuansa santai/kasual malam atau psikologi harian).
  * `public/audio/bgm/sneaky_snitch.mp3` (Nuansa *playful/quirky* untuk kebiasaan unik & jebakan psikologi seperti Ep 12 & Ep 14 pada `volume=0.14`).
* **SFX Standar (`public/audio/sfx/`):**
  * `whoosh.wav` — Transisi antar scene (`volume=0.14`)
  * `glitch.wav` — Momen amnesia/error/jebakan otak (`volume=0.12`)
  * `pop.wav` — Hook Frame-0 / kemunculan kartu/elemen (`volume=0.14–0.15`)
  * `chime.wav` — Reveal judul/fakta penting (`volume=0.15`)
  * `ding.wav` — Solusi/trik kilat (`volume=0.14–0.15`)
  * `bell.wav` — Momen kemenangan/eureka/CTA (`volume=0.16`)
* **Voiceover (`public/audio/`):**
  * `intro_voiceover/` (Intro channel)
  * `voiceover/` (Episode 1) & `ep2_voiceover/` s/d `ep14_voiceover/` (Episode 2–14)
