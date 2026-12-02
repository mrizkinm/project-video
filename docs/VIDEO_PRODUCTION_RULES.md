# 📋 Video Production Rules & Guidelines — Tiba-Tiba Paham (@tibatibapaham)

Dokumen ini adalah pedoman baku (*hard rules*) hasil iterasi dan penyempurnaan produksi video pendek saluran **Tiba-Tiba Paham**. Seluruh episode selanjutnya WAJIB mematuhi aturan ini secara konsisten.

---

## 1. 🏷️ Identitas Brand & Kebijakan Layar Bersih (Clean Screen Standard)
- **Nama Channel:** Tiba-Tiba Paham (`@tibatibapaham`)
- **Tone Visual:** Pop-science modern bergaya *Kurzgesagt* dan *Vox* (vektor cerah, organik, dinamis, ramah, cerdas).
- **Bebas Watermark Sudut Layar (Clean Corners):**
  - **DILARANG** memasang watermark badge topik di pojok kiri atas dan tagar `#TibaTibaPaham` di pojok kanan atas.
  - Sudut atas layar wajib bersih agar visual utama leluasa dan tidak terasa penuh sesak.

---

## 2. 🔤 Tipografi, Skala Teks & Pemuatan Font Global
- **Font Resmi (100% Offline Lokal):**
  - Judul, badge, stamp, dan tombol: **Fredoka Bold** (`public/fonts/Fredoka.ttf`).
  - Subtitle, caption, dan penjelasan: **Plus Jakarta Sans** (`public/fonts/PlusJakartaSans.ttf`).
- **Pemuatan Font Global (`src/Root.tsx`):**
  - Deklarasi `@font-face` untuk `Fredoka` (`font-weight: 400 900`) dan `Plus Jakarta Sans` (`font-weight: 400 800`) **WAJIB** dimuat secara global di `src/Root.tsx` (selain di `Composition.tsx`).
  - Tujuannya agar saat merender *still preview* scene satuan maupun video komposisi penuh, font tidak pernah jatuh (*fallback*) ke font serif bawaan sistem.
  - Gunakan sintaks `fontFamily: "'Fredoka', sans-serif"` dan `"'Plus Jakarta Sans', sans-serif"`.
- **Ukuran Teks di Dalam Scene (Mobile-First Legibility):**
  - **DILARANG font terlalu kecil.**
  - Tag/Pill/Label komponen: Minimal **22px – 28px** tebal.
  - Stamp Header atas: **36px – 42px** tebal.
- **Aturan Kotak / Kapsul Pembungkus Teks:**
  - **Kotak pembungkus TIDAK BOLEH terlalu sempit.**
  - Berikan *padding* horizontal minimal **40px – 70px** dan vertikal **12px – 18px** agar teks bernapas lega dan tidak menabrak batas kapsul.
- **Ukuran & Format Caption Subtitle Utama (`ViralCaptions`):**
  - Main kinetic subtitle text: **38px** (posisi `bottom: 380px`).
  - **Category Badge Ditiadakan:** Dilarang memasang category badge mengambang di atas subtitle.
  - **Panjang Frasa Kinetik:** Maksimal **3 hingga 4 kata** per chunk pergantian audio.

---

## 3. 🎨 Desain Organik "Anti-PPT Base" & Minimal Teks Statis (*Show, Don't Write*)
- **DILARANG Layout Gaya Slide Presentasi (No Generic Slide Cards):**
  - **DILARANG** membungkus elemen scene dengan kotak persegi besar tunggal (*giant showcase box*) atau menumpuk beberapa kotak penjelasan (*stacked text cards*) layaknya slide PowerPoint.
  - **DILARANG** menaruh pita/kotak ringkasan kalimat panjang di bagian bawah scene yang hanya mengulang apa yang sudah diucapkan oleh voiceover & subtitle kinetik.
- **Prinsip Komposisi Organik (*Kurzgesagt & Vox Style*):**
  - Ilustrasi anatomi, karakter, portal energi, grafik, dan siluet harus menyatu langsung ke latar belakang kanvas gelap (*full-bleed organic layout*) dengan pencahayaan radial/glow, garis vektor berlekuk tegas, dan animasi dinamis (denyut, aliran impuls saraf, gelombang suara, partikel bergerak).
  - **Teks Statis Minimal:** Maksimal hanya memuat **1 Header Stamp singkat** di atas (`2–4 kata`) serta **2 hingga 4 label penunjuk/pill ultra-ringkas** (`1–3 kata` per label) yang menunjuk langsung ke bagian ilustrasi.
- **Skala Karakter & Maskot:**
  - Karakter manusia utama (`MainCharacter`): Skala **1.15x – 1.35x** (saat berdiri dominan atau berdampingan).
  - Maskot Otak (`BrainMascot`): Skala **1.18x – 1.45x**.
- **Konteks Pencahayaan & Waktu:**
  - Pencahayaan scene wajib sesuai konteks naskah (misal pagi hari cerah vs malam hari).

---

## 4. 🎙️ Sinkronisasi Voiceover & Aksesibilitas Teman Tuli
- **100% Verbatim (Kata demi Kata):**
  - Teks subtitle WAJIB 100% sama persis kata-per-kata dengan file audio voiceover.
- **Pemisahan Berdasarkan Jeda Alami Suara (*Acoustic Pause Alignment*):**
  - Pemisahan frasa mengikuti jeda napas/koma pengisi suara.
- **Zero Voiceover Clipping (Anti Terpotong):**
  - Setiap akhir scene WAJIB memiliki *safety breathing room* minimal **+12 s/d +17 frame** (+0.4 s/d +0.6 detik).

---

## 5. 🛡️ Zona Bebas Tabrakan Vertikal (Anti-Overlap & Subtitle Safety Buffer)
- **Area Subtitle Kinetik (`ViralCaptions`):** `bottom: 380px` (area teks berada di kisaran **Y ≈ 1380px – 1540px**).
- **Batas Aman Konten Visual:**
  - Seluruh elemen visual utama, karakter, dan tombol/label bawah wajib berakhir di kisaran **Y ≤ 1200px – 1240px** agar menyisakan ruang bersih **150px – 180px** di atas subtitle kinetik.
  - Header stamp atas berada di `top: 175px` (berakhir di **Y ≈ 240px**). Kepala karakter/ilustrasi wajib berada di bawah Y = 270px agar tidak tertutup header stamp.

---

## 6. 🚫 Kebijakan Anti-AI Slop: Pembatasan Ketat Penggunaan Emoji (Strict Emoji Limits)
- **Prinsip Bebas "AI Slop":**
  - **DILARANG KERAS** menghujani scene, header, cover, atau caption dengan deretan emoji berlebihan (misal: `🧠⚡❄️🍦🔥`). Penumpukan emoji adalah ciri khas konten murahan / *AI slop* yang merusak kredibilitas sains dan estetika pop-science profesional (*Kurzgesagt/Vox style*).
  - Utamakan tipografi murni berbobot tegas (**Fredoka Bold** & **Plus Jakarta Sans**) serta ikon vektor SVG presisi untuk anatomi, organ, dan label teknis.
- **Batasan Penggunaan di Dalam Scene (In-Scene Visuals):**
  - Label, pill, badge, dan diagram sains: **0 emoji** (100% tipografi bersih & ikon vektor).
  - Header stamp & judul aksi: DILARANG menaruh emoji berjejer di judul.
  - Balon dialog sosial & outro polling: Maksimal **1 emoji kontekstual** per scene (misal: `👇` di outro polling atau ekspresi emosi santai) hanya untuk mencairkan suasana.
- **Batasan pada Cover / Thumbnail:**
  - Maksimal **0 hingga 1 emoji** jika memang relevan dengan judul hook. Dilarang menghias cover dengan taburan emoji dekoratif agar terlihat editorial dan *human-crafted*.
- **Batasan pada Caption Media Sosial:**
  - Maksimal total **1 hingga 2 emoji** untuk seluruh teks caption. DILARANG menaruh deretan emoji di setiap akhir kalimat.

---

## 7. ⚙️ Prosedur Teknis Remotion di Windows
- **Perintah CLI:** Selalu jalankan rendering video & *still preview* melalui `cmd.exe /c "npx remotion ..."` (`BypassSandbox: true` untuk proses render komposit).
- **FFmpeg Binary:** Gunakan binary ffmpeg bawaan Remotion di `node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe`.

---

## 8. 📱 Aturan Penulisan Caption Media Sosial (Anti-Panjang & Anti-AI Slop)
- **Panjang Ringkas:** Maksimal **2–3 kalimat pendek** (**25–45 kata**): Hook Singkat + Inti Sains + CTA Interaksi.
- **Emoji Hemat (Anti-AI Slop):** Maksimal total **1–2 emoji** secara wajar untuk keseluruhan teks. DILARANG keras menumpuk deretan emoji di setiap ujung kalimat yang menimbulkan kesan teks hasil generate AI generik.
- **Tagar Hemat & Relevan:** Cukup **3–4 tagar resmi** (misal: `#TibaTibaPaham #SainsTubuh #Otak`). Dilarang spam belasan tagar.

---

## 9. 🖼️ Aturan Pembuatan Cover / Thumbnail Episode
- **Format & Registrasi Remotion:**
  - Setiap episode wajib memiliki komponen cover khusus `Cover.tsx` (terdaftar di `src/Root.tsx` sebagai `Ep<N>-Cover`) berukuran **1080 × 1920 piksel (9:16)** dan dirender ke `out/Ep<N>_Cover.png`.
- **Zona Aman Grid Profil (1:1 / 3:4 Center-Crop Safe):**
  - Judul hook utama, sub-pill perbandingan, dan karakter hero harus terpusat di area **Y ≈ 235px – 1350px** agar tetap terbaca utuh baik pada tampilan penuh 9:16 maupun saat ter-*crop* di grid profil TikTok / Instagram Reels / YouTube Shorts.
- **Tipografi Hook Besar & Bersih:**
  - Gunakan **Fredoka Bold** ukuran raksasa (**76px – 104px**) dengan kontras tinggi (misal putih + kuning emas `#facc15` dengan *drop shadow* gelap tebal) dan judul hook singkat penuh rasa penasaran (*curiosity gap*, misal `KOK BISA MERINDING?!`).
  - **DILARANG** memasang badge nomor episode atau tag kategori di atas judul (seperti `SAINS TUBUH • EPS 9`) agar cover terlihat bersih, fokus, dan tidak terasa seperti template.
- **Komposisi Visual Kontras, Variatif & Ekspresif:**
  - Tampilkan latar belakang tematik (*split-world* / atmosferik) dengan panggung horizon yang kokoh.
  - **Hindari pola yang monoton:** Komposisi visual cover **tidak harus** selalu memaksakan `MainCharacter` + `BrainMascot` bersamaan. Sesuaikan dengan topik episode agar feed channel tetap segar dan tidak membosankan (bisa berupa visual anatomi/sains ikonik sebagai fokus utama, metafora objek dramatis, karakter solo berekspresi kuat, atau duo jika memang relevan).
  - Cantumkan tag `@tibatibapaham` secara rapi di area bawah panggung horizon (`Y ≈ 1500px`).

---

## 10. 🎬 Standar Animasi Dinamis, Kamera & Gerak Organik (*Motion Polish*)
- **Kamera Virtual (`CameraRig` — `src/shared/effects/CameraRig.tsx`):**
  - Gunakan `CameraRig` untuk *smooth push-in* (`scale 1.0 → 1.05–1.07`) dan *camera pan* antar-objek. **DILARANG** memakai *camera shake* (`shakeAtFrame`) pada momen non-benturan (hanya untuk benturan fisik nyata seperti stamp jatuh menghantam, intensitas `4–6px`). Untuk *Seamless Loop*, kembalikan `CameraRig` ke `scale = 1.0, pan = 0` di frame akhir scene terakhir.
- **Gerak Organik & *Squash-and-Stretch*:**
  - Terapkan *overshoot spring* + *squash & stretch* (`scaleX`/`scaleY`) saat headline, kartu, atau ikon muncul. Karakter menggunakan *auto-blink* dan gerak halus agar tidak kaku.
- **Animasi Internal Progresif:**
  - Gunakan *staggered entrance* (jeda 8–12 frame antar-item), *smooth crossfade* + *scale/slide easing* (15–18 frame) untuk setiap pergantian sub-fase di dalam satu scene (dilarang potong mendadak dalam 1 frame), *line drawing* (`strokeDashoffset`) untuk garis/orbit/timer, serta animasi *swipe up* nyata jika menampilkan feed HP.
  - **Latar Kondisi Real & Metafora Ruang Nyata di Seluruh Scene:** Pada Scene 1 (dan scene penutup *Seamless Loop* 1:1), DILARANG memakai `ParticleBackground` jika setting berada di dunia nyata (kamar, kafe, gerbong KRL, tepi kolam). Untuk Scene 2–4 (penjelasan sains), utamakan **latar metafora ruang nyata bernuansa *moody dark*** (misal pegunungan berkabut, perpustakaan gelap bersenter, ruang belajar hangat) daripada sekadar ikon di atas latar partikel kosong.
  - **Minim Tulisan & Utamakan Komponen Asli:** Hindari menumpuk teks/pill berulang yang sudah diucapkan di `ViralCaptions`. Gunakan komponen visual nyata/anatomi dengan label singkat 1–3 kata.
  - **Keseimbangan Gaya (80% Atmosferik Khas + 20% Motion Polish):** Pertahankan identitas visual gelap atmosferik *Tiba-Tiba Paham* dan hanya ambil *motion polish* halus (*squash-and-stretch*, *gravity drop-in*, properti berkedip) tanpa mengubah kanvas menjadi pola garis/grid cerah.
