# 📋 Aturan Produksi Video — Tiba-Tiba Paham (@tibatibapaham)

Dokumen ini adalah pedoman wajib (*hard rules*) untuk agen dan tim produksi video pendek (TikTok, Instagram Reels, YouTube Shorts) saluran **Tiba-Tiba Paham**. Setiap episode baru WAJIB mematuhi seluruh aturan di bawah ini.

---

## 1. 🏷️ Identitas Brand & Kebijakan Layar Bersih (Clean Screen Standard)
- **Nama Channel:** Tiba-Tiba Paham (`@tibatibapaham`)
- **Tone Visual:** Pop-science modern bergaya *Kurzgesagt* dan *Vox* (vektor cerah, ramah, dinamis, cerdas).
- **Bebas Watermark Sudut Layar (Clean Corners):**
  - **DILARANG** menambahkan watermark badge topik di pojok kiri atas dan tagar `#TibaTibaPaham` di pojok kanan atas.
  - Sudut atas layar wajib bersih dari polusi teks statis agar visual utama leluasa dan tidak terasa penuh sesak.

---

## 2. 🔤 Tipografi & Skala Teks (Mobile-First Legibility)
- **Font Resmi (100% Offline Lokal):**
  - Judul, badge, stamp, dan tombol: **Fredoka Bold** (`public/fonts/Fredoka.ttf`).
  - Subtitle, caption, dan penjelasan: **Plus Jakarta Sans** (`public/fonts/PlusJakartaSans.ttf`).
- **Ukuran Teks di Dalam Scene (In-Scene Graphic Text):**
  - **DILARANG menggunakan font terlalu kecil.** Di layar HP (layar kecil), font kecil sulit dibaca.
  - Tag/Pill/Label komponen: Minimal **22px – 28px** tebal.
  - Stamp komik / Header aksi: **34px – 56px** tebal.
  - Balon kata / seruan: Minimal **24px – 26px**.
- **Aturan Kotak / Kapsul Pembungkus Teks:**
  - **Kotak pembungkus TIDAK BOLEH terlalu sempit.**
  - Wajib memberikan *padding* horizontal minimal **40px – 70px** dan vertikal **12px – 18px** agar teks bernapas lega dan tidak menabrak batas kotak (seperti pada kotak *Reseptor Tertutup*).
- **Ukuran Caption Subtitle Utama (`ViralCaptions`):**
  - Main kinetic subtitle text: **38px** (sudah pas & jangan diubah).
  - **Category Badge Ditiadakan:** DILARANG memasang category badge mengambang di atas subtitle agar tidak menambah penumpukan teks vertikal dan tidak menabrak diagram/elemen visual tengah.
  - Posisi: `bottom: 380px` (aman dari UI overlay TikTok/Reels/Shorts).
  - **Panjang Frasa Kinetik (Maksimal 3–4 Kata per Chunk):**
    - Subtitle kinetik WAJIB dipecah menjadi frasa-frasa pendek lincah yang hanya memuat maksimal **3 hingga 4 kata** pada setiap pergantian timing audio voiceover.
    - Format frasa pendek ini meningkatkan ritme baca kinetik yang cepat, fokus, tidak membebani layar dengan kalimat panjang, dan terbukti memaksimalkan retensi video pendek (*Shorts/Reels/TikTok*).

---

## 3. 📐 Kerapatan Tata Letak & Komposisi ("Anti-Ruang Kosong & Anti-PPT")
- **Aspek Rasio:** 9:16 Vertikal (1080 x 1920 piksel).
- **Desain Scene Organik & Anti-PPT Base (No Generic Slide Cards):**
  - **DILARANG** menggunakan layout kaku berupa kotak besar tunggal (*single giant showcase box/card*) yang membungkus semua elemen layaknya slide presentasi PowerPoint.
  - Gunakan komposisi vektor dinamis bergaya *Kurzgesagt* dan *Vox*: siluet anatomi berlekuk tegas (lekukan dahi, hidung, bibir, dagu, cranium yang akurat), ilustrasi menyatu langsung ke latar belakang kanvas gelap, pembagian zona visual (kiri-kanan / atas-bawah), dan capsule ribbon mandiri dengan depth/glow yang kaya.
- **Skala Karakter & Maskot:**
  - Karakter manusia utama (`MainCharacter`): Skala **1.15x – 1.30x** (saat berdampingan dengan diagram/analogi) atau **1.55x – 1.65x** (saat berdiri solo dominan).
  - Maskot Otak (`BrainMascot`): Skala **1.25x – 1.45x**.
  - Karakter harus tampil hidup dan mengisi ruang komposisi secara proporsional.
- **Kerapatan Antar-Elemen (Spatial Cohesion):**
  - Jangan menaruh elemen terpisah terlalu jauh (hindari jurang kosong 300px+ antara header dan karakter).
  - Dekatkan properti (meja, alarm, teko kopi, widget jam/baterai, scanner hologram) ke tubuh/bahu karakter sehingga membentuk satu kesatuan visual yang padat.
- **Diagram & Fasilitas Sains:**
  - Dermaga/kotak diagram (seperti slot parkir reseptor, antrean molekul) harus melebar **680px – 860px**.
  - Lengkapi dengan detail marka jalan, garis hazard, rambu stop, kerucut peringatan, dan partikel suasana agar layar terasa kaya dan imersif.

---

## 4. 🎙️ Sinkronisasi Voiceover & Aksesibilitas Teman Tuli
- **100% Verbatim (Kata demi Kata):**
  - Teks subtitle WAJIB 100% sama persis kata-per-kata dengan file audio voiceover. Jangan menambah, mengubah, atau memangkas kata.
  - Memastikan penonton teman tuli (*deaf/hard-of-hearing*) dan penonton tanpa suara (*sound-off*) memahami pesan secara akurat.
- **Pemisahan Berdasarkan Jeda Alami Suara (*Acoustic Pause Alignment*):**
  - Pemisahan frasa subtitle harus mengikuti jeda napas atau koma pengisi suara, BUKAN dibagi rata 50/50 secara matematis.
- **Zero Voiceover Clipping (Anti Terpotong):**
  - Setiap akhir scene WAJIB memiliki *safety breathing room* minimal **+12 s/d +17 frame** (+0.4 s/d +0.6 detik). Audio voiceover tidak boleh terpotong tiba-tiba oleh transisi.

---

## 5. 🎨 Konteks & Narasi Visual ("Show, Don't Write")
- **Pencahayaan & Waktu Scene:**
  - Jika naskah menyebut bangun tidur pagi hari, visual WAJIB bernuansa pagi hari cerah (matahari terbit, langit biru muda, jendela terang, jam weker 07:00 AM), BUKAN malam hari.
- **Minimal Teks Statis & Utamakan Komponen Visual Asli (*Show, Don't Write*):**
  - **DILARANG** memenuhi scene dengan teks penjelasan panjang, sub-label berulang, atau pill indikator langkah yang sudah dibacakan oleh `ViralCaptions`.
  - Utamakan **komponen visual asli yang menggambarkan scene** (ilustrasi anatomi, objek nyata, ekspresi karakter, atau properti antropomorfik). Teks di dalam scene cukup berupa **label singkat 1–3 kata** (atau *hook headline* 2–4 kata di Scene 1).
- **Latar Kondisi Real & Metafora Ruang Nyata di Seluruh Scene (*Full Environmental Storytelling*):**
  - Pada **Scene 1** (dan scene penutup jika memakai *Seamless Loop* 1:1), **DILARANG** menggunakan `ParticleBackground` atau partikel abstrak apabila setting cerita berada di keadaan nyata (misal di dalam kamar, kafe diskusi, gerbong KRL, atau tepi kolam). Wajib menampilkan latar kondisi real yang utuh.
  - Pada **Scene 2–4 (Penjelasan Sains)**, utamakan **metafora ruang nyata yang tematik dan bernuansa *moody dark*** (misal pegunungan berkabut untuk kurva *Mount Stupid*, perpustakaan raksasa gelap bersenter untuk *Blind Spot*, ruang belajar hangat untuk solusi, klinik/apotek untuk *Placebo*, atau lorong rak supermarket untuk *Paradoks Pilihan*) daripada sekadar ikon di atas latar partikel abstrak kosong. Jika memakai `ParticleBackground`, hanya sebagai pelapis tipis dan tidak boleh menggantikan latar lingkungan utama.

---

## 6. ⚙️ Prosedur Teknis Remotion di Windows
- **Perintah CLI:** Selalu jalankan rendering dan pengambilan gambar diam melalui `cmd.exe /c "npx remotion ..."` dengan mode sandboxing yang tepat (`BypassSandbox: true` untuk proses render komposit).
- **FFmpeg Binary:** Gunakan binary ffmpeg bawaan Remotion di:  
  `node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe`.

---

## 7. 📱 Aturan Penulisan Caption Media Sosial (Anti-Panjang & Anti-AI Slop)
- **DILARANG membuat caption terlalu panjang.** Penonton video pendek (TikTok, Instagram Reels, YouTube Shorts) hanya membaca sekilas dan enggan membaca paragraf panjang bertele-tele.
- **Panjang Maksimal:**
  - Maksimal **2 hingga 3 kalimat / paragraf pendek** (total **25 – 45 kata**).
  - Ringkas, santai, padat, dan *to the point*.
- **Struktur 3 Bagian Wajib:**
  1. **Hook Singkat (1 baris):** Pertanyaan atau seruan keresahan yang relatable.
  2. **Inti Sains (1–2 baris):** Jawaban sains secara gamblang tanpa penjelasan teori yang berbelit-belit.
  3. **CTA / Interaksi (1 baris):** Pertanyaan santai pemicu komentar atau ajakan share ke teman.
- **Penggunaan Emoji Hemat (Anti-AI Slop):**
  - Cukup gunakan **1 hingga 2 emoji** secara wajar di seluruh teks caption.
  - **DILARANG keras menumpuk deretan emoji** di setiap akhir kalimat yang memberi kesan teks hasil generate AI generik (*AI slop*).
- **Tagar / Hashtag Hemat & Relevan:**
  - Cukup cantumkan **3 hingga 4 tagar resmi** (misal: `#TibaTibaPaham #SainsTubuh #Otak`). Hindari spam belasan tagar.

---

## 8. 🛡️ Zona Bebas Tabrakan Vertikal (Anti-Overlap & Subtitle Safety Buffer)
- **Area Bebas Subtitle Kinetik (`ViralCaptions`):**
  - Subtitle kinetik menempati area `bottom: 380px` (titik atas kotak teks kinetik mulai di kisaran **Y ≈ 1380px – 1420px**).
- **Batas Bawah Komponen Tengah (Showcase Box / Card / Diagram):**
  - Seluruh kotak tengah/diagram berukuran tinggi 780px – 840px wajib berakhir di kisaran **Y = 1210px – 1240px**, dengan titik pusat vertikal (*center transform*) diposisikan ideal di **Y = 810px – 830px**.
  - **Jarak Bersih Ideal (*Sweet Spot*):** Berikan jarak aman terukur sebesar **150px – 180px** di atas kotak caption kinetik.
- **Posisi Karakter Manusia (`MainCharacter`):**
  - Sol sepatu/telapak kaki karakter WAJIB berada di atas kisaran **Y ≤ 1240px – 1260px** (posisi pusat `translate` karakter ideal di **Y = 920px – 1020px** saat berdiri solo).
  - **DILARANG** menempatkan karakter terlalu rendah (`Y ≥ 1060px`), yang menyebabkan kaki/sepatu tertutup atau terpotong oleh kotak caption.
  - **Bebas Tabrakan Pita Informasi Bawah (Bottom Ribbon Clearance):**
    - Jika scene memiliki pita informasi/banner horizontal bawah di $Y \approx 1090\text{px} - 1180\text{px}$, karakter WAJIB dinaikkan (misal pusat `translate` di **Y ≈ 710px – 780px**) agar sol sepatu dan bayangan lantai berakhir bersih di atas pita tersebut.
    - Wajib menyisakan **jarak aman minimal 60px – 120px** di atas pita informasi bawah. Sol sepatu dan bayangan lantai dilarang keras tertutup, terpotong, atau tenggelam di balik kotak pita informasi.
- **Bar Animasi / Equalizer / Grafik Dinamis:**
  - Puncak osilasi bar dinamis WAJIB memiliki jarak aman minimal **35px – 55px** di bawah teks header/label agar teks tidak tertutup bar animasi.

---

## 9. 🚫 Kebijakan Anti-AI Slop: Pembatasan Ketat Penggunaan Emoji (Strict Emoji Limits)
- **Prinsip Bebas "AI Slop":**
  - **DILARANG KERAS** menghujani scene, header, cover, atau caption dengan deretan emoji berlebihan (misal: `🧠⚡❄️🍦🔥`). Penumpukan emoji adalah ciri khas konten murahan / *AI slop* yang merusak kredibilitas sains dan estetika pop-science profesional (*Kurzgesagt/Vox style*).
  - Utamakan tipografi murni berbobot tegas (**Fredoka Bold** & **Plus Jakarta Sans**) serta ikon vektor SVG presisi untuk anatomi, organ, dan label teknis.
- **Batasan Penggunaan di Dalam Scene (In-Scene Visuals):**
  - Label, pill, badge, dan diagram sains: **0 emoji** (100% tipografi bersih & ikon vektor).
  - Header stamp & judul aksi: DILARANG menaruh emoji berjejer di judul.
  - Balon dialog sosial & outro polling: Maksimal **1 emoji kontekstual** per scene (misal: `👇` di outro polling atau reaksi emosi santai) hanya untuk mencairkan suasana.
- **Batasan pada Cover / Thumbnail:**
  - Maksimal **0 hingga 1 emoji** jika memang relevan dengan judul hook. Dilarang menghias cover dengan taburan emoji dekoratif agar terlihat editorial dan *human-crafted*.
- **Batasan pada Caption Media Sosial:**
  - Maksimal total **1 hingga 2 emoji** untuk seluruh teks caption. DILARANG menaruh deretan emoji di setiap akhir kalimat.

---

## 10. 🖼️ Aturan Pembuatan Cover / Thumbnail Episode
- **Format & Registrasi Remotion:**
  - Setiap episode wajib memiliki komponen cover khusus `Cover.tsx` (terdaftar di `src/Root.tsx` sebagai `Ep<N>-Cover`) berukuran **1080 × 1920 piksel (9:16)** dan dirender ke `out/Ep<N>_Cover.png`.
- **Zona Aman Grid Profil (1:1 / 3:4 Center-Crop Safe) & Padding Atas:**
  - Judul hook utama, sub-pill perbandingan, dan karakter hero harus terpusat di area **Y ≈ 235px – 1350px** agar tetap terbaca utuh baik pada tampilan penuh 9:16 maupun saat ter-*crop* di grid profil TikTok / Instagram Reels / YouTube Shorts.
  - **Padding Atas Lapang (*Breathing Room*):** Judul hook utama wajib memiliki padding atas yang lega (mulai di kisaran **Y ≈ 340px – 380px**), DILARANG terlalu mepet ke batas atas layar.
- **Tipografi Hook Besar & Skala Teks Thumbnail (Mobile-First Legibility):**
  - **DILARANG MENGGUNAKAN TEKS TERLALU KECIL DI COVER.** Cover akan tampil dalam ukuran thumbnail kecil di feed/grid profil smartphone penonton. Teks kecil tidak akan terbaca dan menurunkan CTR (*click-through rate*).
  - **Judul Hook Utama:** Gunakan **Fredoka Bold** ukuran raksasa (**76px – 104px**) dengan kontras tinggi (misal putih + kuning emas `#facc15` atau cyan cerah `#38bdf8` dengan *drop shadow* gelap tebal) dan hook singkat penuh rasa penasaran (*curiosity gap*).
  - **Sub-pill / Pita Penjelas Sains:** Minimal **24px – 28px** tebal (Plus Jakarta Sans tebal / Fredoka).
  - **Label Komponen & Ribbon Komparasi:** Minimal **22px – 28px** tebal (DILARANG menggunakan ukuran font < 20px seperti 14px–18px yang tidak terbaca pada thumbnail kecil).
  - **Tag Saluran `@tibatibapaham`:** **26px – 28px** rapi di area bawah panggung horizon (`Y ≈ 1500px`).
  - **DILARANG** memasang badge nomor episode atau tag kategori di atas judul (seperti `SAINS TUBUH • EPS 9`) agar cover terlihat bersih, fokus, dan tidak terasa seperti template.
- **Desain Organik & Anti-PPT Base (No Generic Slide Cards):**
  - **DILARANG** menggunakan layout kotak kartu presentasi kaku (*split comparison cards / PowerPoint boxes*) pada cover.
  - Terapkan estetika pop-science modern **Kurzgesagt** dan **Vox**: ilustrasi anatomi berlekuk dinamis atau objek metafora terintegrasi langsung ke kanvas gelap atmosferik, pencahayaan dramatis (*radial aura glow*), garis panggung horizon kokoh di $Y \approx 1350\text{px}$, dan floating ribbon minimalis.
- **Komposisi Visual Kontras, Variatif & Ekspresif:**
  - Tampilkan latar belakang tematik (*split-world* / atmosferik) dengan panggung horizon yang kokoh.
  - **Penggunaan Karakter Resmi (`MainCharacter`):** Jika cover menampilkan karakter manusia, WAJIB menggunakan komponen resmi `MainCharacter` (`src/shared/characters/MainCharacter.tsx`) dengan mood yang sesuai (misal: `confused`, `shocked`, `thinking`, `sleepy`). DILARANG menggambar siluet manusia baru secara manual agar identitas karakter saluran konsisten dan terstandarisasi.
  - **Hindari pola yang monoton:** Komposisi visual cover **tidak harus** selalu memaksakan `MainCharacter` + `BrainMascot` bersamaan. Sesuaikan dengan topik episode agar feed channel tetap segar dan tidak membosankan (bisa berupa visual anatomi/sains ikonik sebagai fokus utama, metafora objek dramatis, karakter solo berekspresi kuat, atau duo jika memang relevan).
  - Cantumkan tag `@tibatibapaham` secara rapi di area bawah panggung horizon (`Y ≈ 1500px`).

---

## 11. 🚀 Standar Retensi, Durasi & Hook Engagement Tinggi (Shorts Optimization)
Aturan berikut dirumuskan berdasarkan evaluasi analitik YouTube Shorts (Episode 1–4) untuk memaksimalkan metrik *Stayed to Watch* ($\ge 65\%$) dan *Average Percentage Viewed* ($\ge 85\% - 100\%$):

- **Batas Durasi Ideal (30 – 42 Detik):**
  - Target durasi total episode baru: **30 – 42 detik** (900 – 1.260 frame @ 30 FPS).
  - **DILARANG** memproduksi video berdurasi panjang **58 – 72 detik** untuk format Shorts. Video di kisaran 35–40 detik terbukti menjaga *Average Percentage Viewed (APV)* jauh lebih tinggi dibanding video ~60 detik yang rentan mengalami penurunan retensi di paruh kedua.
  - Padatkan struktur episode menjadi **5 – 6 scene** yang fokus dan tanpa pengulangan: Hook (3–4s) → Konflik/Mitos (5–6s) → Mekanisme Sains Inti (11–14s) → Solusi/Hack Praktis (5–7s) → Outro Cepat (2–3s). Gunakan **5 scene** (30–35s) untuk 1 mekanisme tunggal, atau **6 scene** (36–42s) jika topik memerlukan perbandingan dua jalur (*A vs B*).
- **Aturan Hook 3 Detik Pertama (*Anti-Swipe* & Frame-0 Action):**
  - **Frame-0 Langsung Beraksi (Zero Fade-In):** Frame ke-0 WAJIB sudah penuh warna, kontras tinggi, dan menampilkan karakter/objek utama dalam posisi aksi. **DILARANG** memakai *fade-in* dari layar gelap atau layar kosong di 0.5 detik pertama.
  - **Scene 1 WAJIB berdurasi singkat (2.5 – 4.0 detik)** dan langsung masuk ke inti konflik atau fakta kontradiktif pada **1.5 detik pertama**.
  - **DILARANG** memulai video dengan pembuka klise atau terlalu lambat seperti *"Pernah nggak..."*, *"Lagi asyik..."*, atau intro naratif panjang 6–9 detik sebelum konflik muncul.
  - **Visual Hook Headline (Frame 0–75):** Tampilkan judul/headline hook kontras tinggi di dalam Scene 1 pada 2.5 detik awal agar penonton yang *scroll* tanpa suara (*sound-off*) langsung tertahan.
  - Wajib ada **gerakan visual dinamis + SFX lembut** sejak frame 0–15 (tidak diam/statis) untuk memicu *pattern interrupt*.
- **Pacing Tengah Anti-Drop & Micro-Stimuli (Tiap 2–3 Detik):**
  - Pastikan penjelasan teori sains tidak bertele-tele; pada kisaran **detik 18 – 25**, video WAJIB sudah masuk ke **fakta kejutan (*plot twist*) atau solusi/hack praktis** agar penonton terus bertahan hingga selesai.
  - **Sub-Fase Animasi Scene Inti (Anti-Statis):** Pada scene inti yang berdurasi panjang (10–14 detik), animasi WAJIB dipecah menjadi **sub-fase visual bertahap setiap 2–3 detik** (misal tahap 1 muncul objek/reseptor → 3 detik kemudian muncul aliran sinyal → 3 detik kemudian zoom/sorot kesimpulan) agar layar tidak terasa diam meski tidak berganti scene penuh.
  - **Micro-Stimuli Visual/Audio:** Berikan perubahan visual ringan setiap **2–3 detik** (pergerakan zoom/kamera halus, kemunculan ikon/diagram baru, atau SFX tipis `pop`/`whoosh`) agar perhatian penonton tidak menurun.
  - **Variasi Mood BGM:** Hindari memakai satu BGM yang sama terus-menerus untuk semua episode; sesuaikan tempo/nuansa BGM dengan emosi topik (tegang, energik, atau misterius).
  - Tetap patuhi *safety breathing room* akhir scene (+12 s/d +17 frame sesuai Aturan #4) agar voiceover tidak terpotong; pemadatan durasi dilakukan pada **keringkasan naskah sejak awal**, bukan memotong ujung audio.
- **Anti-Outro Signal & Teknik *Seamless Loop* (Maksimal 2 – 3 Detik):**
  - **Hindari Sinyal Penutup Kaku:** Jangan memakai kalimat atau nada penutup klise seperti *"Jangan lupa like, subscribe, dan follow ya..."* yang memicu penonton langsung *swipe* sebelum video selesai.
  - Prioritaskan **Seamless Loop** (akhir kalimat menyambung mulus ke awal video) atau **Abrupt Plot-Twist Ending** yang langsung berhenti di puncak fakta/solusi.
  - **Pixel-Aligned Loop Continuity (Wajib Sejajar 1:1):** Jika memakai *Seamless Loop*, koordinat latar belakang, properti lingkungan, skala, dan posisi `MainCharacter` di scene terakhir WAJIB **100% identik** dengan Frame 0 Scene 1. DILARANG menggeser posisi karakter atau lantai/dek demi pita teks bawah; tempatkan teks ajakan *share* di zona kosong atas (menggantikan posisi headline hook Scene 1) agar transisi loop tidak melompat.
  - Jika menyertakan ajakan **Share / Polling Komentar** (*"Kirim ke temanmu yang..."*), tampilkan secara ringkas (maksimal **2–3 detik** atau lewat *on-screen text* singkat di akhir) agar tidak menurunkan persentase tonton akhir.
- **Keselarasan Fisik Latar & Properti (*Environmental & Spatial Logic*):**
  - **Anti-Latar Sepi:** Jangan hanya mengandalkan gradasi gelap + partikel; lengkapi setiap scene dengan latar lingkungan tematik yang kaya (misal kolam renang, meja lab, jalan basah, atau dapur).
  - **Logika Fisik Properti:** Pastikan setiap properti tersambung secara masuk akal terhadap karakter dan panggungnya (payung/furnitur menapak di teras atau lantai—bukan di dalam air atau udara; tangga kolam menempel di tepi dek dan turun masuk ke air; karakter berdiri di atas pijakan nyata).
- **Standar Pemilihan Topik & Judul Shorts:**
  - **Filter Topik (*Mass Appeal*):** Prioritaskan fenomena tubuh, sensasi fisik, atau mitos sehari-hari yang dialami mayoritas orang (>80% audiens) dan memiliki elemen kejut/penasaran tinggi.
  - **Judul Pendek & Berdaya Tarik Tinggi:** Panjang judul Shorts maksimal **45 – 55 karakter** agar tidak terpotong di layar HP, fokus pada *curiosity gap* + kata kunci pencarian alami.

---

## 12. 🎬 Standar Animasi Dinamis, Kamera & Gerak Organik (*Motion Polish*)
Untuk memastikan visual terasa hidup, ekspresif, dan setara animasi *Kurzgesagt/Vox*, seluruh episode baru WAJIB menerapkan standar gerak berikut:

- **Kamera Virtual (`CameraRig` — `src/shared/effects/CameraRig.tsx`):**
  - Bungkus setiap scene dengan `CameraRig` agar kamera tidak terasa statis: gunakan *smooth push-in* (`scale 1.0 → 1.05–1.07`) pada momen fokus/hook dan *camera pan* saat berpindah antar-objek kiri-kanan.
  - **Batasan Ketat *Camera Shake* (`shakeAtFrame`):** **DILARANG KERAS** memakai *camera shake* (efek getar/gempa) pada momen non-benturan seperti transisi biasa, munculnya statistik/teks, atau proses biologis halus. `shakeAtFrame` hanya boleh dipakai saat ada **benturan fisik/hentakan nyata** (misal stamp raksasa jatuh menghantam layar atau kejutan fisik ekstrem), dengan intensitas ringan (`4–6px`).
  - **Kompatibilitas *Seamless Loop*:** Pada scene terakhir sebelum kembali ke Frame 0, pastikan posisi kamera `CameraRig` kembali mulus ke `scale = 1.0, panX = 0, panY = 0` di frame akhir agar *loop* tidak melompat.
- **Gerak Organik Karakter & *Squash-and-Stretch*:**
  - **Pantulan Kenyal (*Kurzgesagt Feel*):** Gunakan `spring` dengan *overshoot* serta sedikit *squash & stretch* (`scaleX` & `scaleY` berlawanan) saat headline, kartu, atau ikon muncul.
  - **Kehidupan Karakter:** `BrainMascot` sudah dilengkapi *auto-blink* & *head-tilt* alami (`frame > 0` agar cover frame 0 tetap terbuka matanya); hindari karakter yang benar-benar diam kaku sepanjang scene.
- **Animasi Internal Progresif (*Line Drawing*, *Stagger*, & *Live UI*):**
  - **Staggered Entrance:** Blok/daftar elemen wajib masuk berurutan (jeda 8–12 frame antar-item), bukan muncul serentak sekaligus.
  - **Smooth Sub-Phase Transitions (Anti-Hard-Cut):** Perpindahan antar sub-fase di dalam satu scene yang sama (misal `3A → 3B → 3C`) WAJIB menggunakan *crossfade* + *scale/slide easing* selama **15–18 frame**. DILARANG memutus dan mengganti elemen secara mendadak dalam 1 frame.
- **Self-Drawing & Live Progress:** Garis orbit, panah, atau lingkaran timer wajib menganimasikan `strokeDashoffset` atau panjang bar secara nyata (`0% → 100%`).
- **Simulasi Layar Nyata:** Jika menampilkan layar HP/feed video, animasikan *swipe up* nyata atau pergantian kartu + kedipan pendaran cahaya ke wajah karakter.
- **Keseimbangan Gaya Channel (*80% Gaya Atmosferik Khas + 20% Motion Polish*):**
  - Pertahankan identitas visual gelap atmosferik khas *Tiba-Tiba Paham* pada scene penjelasan sains, dan terapkan *motion polish* halus (*squash-and-stretch*, *gravity drop-in* pada token penekanan, properti berkedip, dan *crossfade* 15–18 frame). **DILARANG** mengganti identitas visual channel dengan latar bergaris/kotak-kotak cerah atau tumpukan kartu UI 2.5D tebal yang terasa seperti template infografis umum.
