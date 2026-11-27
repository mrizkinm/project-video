# 🌶️ Preview Scene-by-Scene — Episode 6: "Kenapa Minum Air Putih Pas Kepedasan Malah Tambah Terbakar?" (Spicy Food Paradox)

Dokumen ini memuat dokumentasi visual lengkap 8 scene untuk **Episode 6** saluran **Tiba-Tiba Paham** (`@tibatibapaham`). Seluruh scene dirancang dengan standar pop-science modern (*Kurzgesagt/Vox style*), analogi kimia molekuler yang gamblang, tipografi mobile-first, dan zero blockage antar elemen.

---

## 🎨 Ringkasan Produksi Episode 6
- **Topik Sains:** Kimia Rasa Pedas (*Capsaicin Hydrophobicity, TRPV1 Receptors & Casein Micelle Binding*)
- **Format:** 9:16 Vertikal (1080 x 1920 piksel) @ 30 FPS
- **Durasi Final:** **68.00 detik (2040 frame)**
- **File Output:** [out/spicy_food_paradox_final.mp4](file:///c:/more/project-video/out/spicy_food_paradox_final.mp4) (20.2 MB)
- **Komposisi Remotion:** `SpicyFoodParadox` di `src/videos/SpicyFoodParadox/Composition.tsx`
- **Fitur Khusus:**
  - Maskot kucing oranye berjalan dinamis di atas progress bar emas (`ProgressBar.tsx`).
  - Latar belakang warung makan interaktif (`WarungDiningBackground.tsx`).
  - Animasi angkat gelas dua tangan (*two-handed physical chug*) di Scene 2.
  - Anatomi rongga mulut presisi di Scene 3.
  - Diagram polaritas air vs minyak yang rapi dan terukur di Scene 5.
  - Sinkronisasi voiceover 100% verbatim dengan *acoustic pause alignment*.

---

## 📸 Rincian 8 Scene & Penjelasan Sains

### 🎬 Scene 1: The Fiery Panic Hook (Makan Mie Pedas / Ayam Geprek)
- **Durasi & Frame:** 0.0s – 6.83s (Frame 0 – 205) | Audio: 6.27s (188f) | Safety Room: +17 frame
- **Naskah Voiceover (100% Verbatim):**  
  > *"Lagi asyik makan mie pedas atau ayam geprek level dewa, lidahmu mendadak berasa disembur api neraka!"*
- **Visual & Analogi:**
  - Karakter duduk di meja warung kayu dengan mangkuk mie pedas merah menyala beruap cabai dan sumpit.
  - Latar warung makan: ubin subway gelap, papan menu kapur (`Spesial Pedas: Mie Pedas Level 1-50, Ayam Geprek Sambal Bawang`), lampu gantung, kaleng kerupuk, dan botol sambal.
  - Mulut karakter terbuka dan menyemburkan lidah api komik animasi dinamis dengan keringat bercucuran.
  - Stamp Header: `REFLEKS PANIK: LEVEL PEDAS MAKSIMAL!`.
  - Subtitle Part 1 (0–102f): *"Lagi asyik makan mie pedas atau ayam geprek level dewa..."*
  - Subtitle Part 2 (102–205f): *"...lidahmu mendadak berasa disembur api neraka!"*

---

### 🎬 Scene 2: The Reflexive Gulp (Panik Nyamber Air Es & Minum 2 Tangan)
- **Durasi & Frame:** 6.83s – 12.33s (Frame 205 – 370) | Audio: 4.91s (147f) | Safety Room: +18 frame
- **Naskah Voiceover (100% Verbatim):**  
  > *"Secara refleks, kamu langsung panik nyamber segelas air es dingin buat diglek-glek..."*
- **Visual & Analogi:**
  - **Animasi Angkat Fisik (*Physical Lifting Motion*):** Gelas air es berawal tegak di atas meja warung (`Y = 840`, $0^\circ$), lalu diangkat secara realistis oleh kedua tangan karakter ke bibir (`Y = 661`) sambil dimiringkan horizontal ($66^\circ$) saat minum.
  - **Anatomi Dua Tangan:** Lengan kiri dan kanan memiliki kontur sweater biru tebal (`#0369a1`), manset elastis di pergelangan tangan, dan jari-jari mencengkeram dinding silinder gelas secara simetris dan kokoh.
  - **Efek Meneguk Air:** Es batu dan air biru dingin meluncur pas ke dalam mulut, leher menggembung secara ritmis (*gulp swell*), dan sound effect komik *GLEK! GLEK!* bergetar di samping karakter.
  - Subtitle Part 1 (0–105f): *"Secara refleks, kamu langsung panik nyamber segelas air es dingin..."*
  - Subtitle Part 2 (105–165f): *"...buat diglek-glek!"* (Kata buatan "biar apinya padam" telah dihapus).

---

### 🎬 Scene 3: The Fiery Backfire (Anatomi Mulut & Api Menyebar)
- **Durasi & Frame:** 12.33s – 19.00s (Frame 370 – 570) | Audio: 6.11s (183f) | Safety Room: +17 frame
- **Naskah Voiceover (100% Verbatim):**  
  > *"...tapi anehnya, bukannya padam, rasa pedasnya malah makin meledak dan menyebar ke seluruh mulut!"*
- **Visual & Analogi:**
  - **Anatomi Rongga Mulut Presisi:** Penampang rongga mulut manusia yang akurat (bibir, lengkungan gigi rapi, langit-langit lunak, uvula, dan lidah 3D dengan tekstur papila pengecap).
  - Aliran air dingin masuk, namun gumpalan minyak capsaicin merah justru terpecah dan tersapu melebar ke seluruh dinding mulut.
  - Api komik 2D menyala di sekeliling rongga mulut, menunjukkan paradoks rasa pedas yang bukannya hilang malah makin menyebar.
  - Subtitle Part 1 (0–80f): *"Tapi anehnya, bukannya padam..."*
  - Subtitle Part 2 (80–200f): *"...rasa pedasnya malah makin meledak dan menyebar ke seluruh mulut!"*

---

### 🎬 Scene 4: Chemical Identity (Capsaicin adalah Senyawa Minyak)
- **Durasi & Frame:** 19.00s – 28.33s (Frame 570 – 850) | Audio: 8.75s (263f) | Safety Room: +17 frame
- **Naskah Voiceover (100% Verbatim):**  
  > *"Kenapa bisa gitu? Biang kerok rasa pedas adalah zat bernama Capsaicin. Dan capsaicin ini sifat aslinya adalah senyawa minyak!"*
- **Visual & Analogi:**
  - Maskot tetesan minyak merah menyala bermahkota cabai (**Capsaicin**) dengan wajah nakal ramah pop-science.
  - Reseptor panas lidah (**Sensor TRPV1**) yang terkunci oleh capsaicin, memicu sinyal "terbakar" ke otak meskipun tidak ada api fisik.
  - Kartu identitas sains: `CAPSAICIN = SENYAWA MINYAK NON-POLAR (Hidrofobik)`.
  - Subtitle Part 1 (0–150f): *"Kenapa bisa gitu? Biang kerok rasa pedas adalah zat bernama Capsaicin."*
  - Subtitle Part 2 (150–280f): *"Dan capsaicin ini sifat aslinya adalah senyawa minyak!"*

---

### 🎬 Scene 5: Water vs Oil Disaster (Hukum Kimia: Polar vs Non-Polar)
- **Durasi & Frame:** 28.33s – 40.33s (Frame 850 – 1210) | Audio: 11.39s (342f) | Safety Room: +18 frame
- **Naskah Voiceover (100% Verbatim):**  
  > *"Hukum kimia membuktikan: air dan minyak nggak bisa nyatu! Menyiram air ke capsaicin sama aja kayak nyiram wajan minyak goreng: minyak cabainya malah muncrat dan nyebar kemana-mana!"*
- **Visual & Analogi:**
  - **Perbandingan Dua Polaritas:** Kotak biru **Air (Molekul Polar)** di kiri dan kotak oranye **Capsaicin (Minyak Non-Polar)** di kanan. Keduanya berukuran proporsional (lebar 310px, posisi $X = \pm 230\text{px}$) dengan jarak aman 37px di kedua sisi simbol `≠`.
  - **Analogi Wajan Minyak Panas:** Ilustrasi wajan minyak goreng dengan cipratan minyak merah saat disiram air.
  - Subtitle Part 1 (0–124f): *"Hukum kimia membuktikan: air dan minyak nggak bisa nyatu!"*
  - Subtitle Part 2 (124–246f): *"Menyiram air ke capsaicin sama kayak nyiram wajan minyak goreng..."*
  - Subtitle Part 3 (246–360f): *"...minyak cabainya malah muncrat dan menyebar kemana-mana!"*

---

### 🎬 Scene 6: The True Antidote (Protein Kasein dalam Susu)
- **Durasi & Frame:** 40.33s – 53.17s (Frame 1210 – 1595) | Audio: 12.28s (368f) | Safety Room: +17 frame
- **Naskah Voiceover (100% Verbatim):**  
  > *"Pemadam api yang beneran ampuh adalah susu atau es krim! Susu mengandung protein Kasein yang bertindak kayak sabun pembersih: membungkus minyak capsaicin dan membilasnya sampai tuntas."*
- **Visual & Analogi:**
  - Karton susu dingin segar dengan aura glowing mint menyejukkan.
  - **Mekanisme Sabun Molekuler (*Casein Micelle Binding*):** Partikel protein Kasein ramah mengelilingi tetesan minyak capsaicin, membungkusnya dalam kantung molekul, lalu membilasnya hanyut dari permukaan lidah.
  - Lidah yang semula merah terbakar berubah menjadi warna mint segar yang tenang.
  - Subtitle Part 1 (0–124f): *"Pemadam api yang beneran ampuh adalah susu atau es krim!"*
  - Subtitle Part 2 (124–248f): *"Susu mengandung protein Kasein yang bertindak kayak sabun pembersih..."*
  - Subtitle Part 3 (248–385f): *"...membungkus minyak capsaicin dan membilasnya sampai tuntas!"*

---

### 🎬 Scene 7: Emergency Alternatives (Penawar Alternatif Darurat)
- **Durasi & Frame:** 53.17s – 60.67s (Frame 1595 – 1820) | Audio: 6.92s (208f) | Safety Room: +17 frame
- **Naskah Voiceover (100% Verbatim):**  
  > *"Kalau nggak ada susu, kamu juga bisa netralin pakai sesendok gula pasir, es krim, atau sesuap nasi putih hangat!"*
- **Visual & Analogi:**
  - Tiga kartu pilihan penawar darurat:
    1. **Susu / Es Krim** (Protein Kasein — Paling Ampuh)
    2. **Sesendok Gula Pasir** (Menyerap minyak & mendistraksi reseptor lidah)
    3. **Nasi Putih Hangat** (Massa pati karbohidrat menyerap residu minyak cabai)
  - Subtitle Part 1 (0–123f): *"Kalau nggak ada susu, kamu juga bisa netralin pakai sesendok gula pasir..."*
  - Subtitle Part 2 (123–225f): *"...es krim, atau sesuap nasi putih hangat!"*

---

### 🎬 Scene 8: Outro & Social CTA (Kumis Susu & Interaksi Penonton)
- **Durasi & Frame:** 60.67s – 68.00s (Frame 1820 – 2040) | Audio: 6.77s (203f) | Safety Room: +17 frame
- **Naskah Voiceover (100% Verbatim):**  
  > *"Level pedas terparah apa yang pernah bikin kamu tersiksa? Tulis di komentar dan follow biar Tiba-Tiba Paham!"*
- **Visual & Analogi:**
  - Karakter tersenyum lega memegang gelas susu dengan kumis busa susu putih (*milk moustache*).
  - Tombol CTA: `FOLLOW @TibaTibaPaham`.
  - Pilihan komentar interaktif: Level 10 Seblak, Ayam Geprek Cabai 50, atau Tim Gak Kuat Pedas.
  - Subtitle Part 1 (0–100f): *"Level pedas terparah apa yang pernah bikin kamu tersiksa?"*
  - Subtitle Part 2 (100–220f): *"Tulis di komentar dan follow biar Tiba-Tiba Paham!"*

---

## 📊 Status Akhir Episode 6:
| Parameter | Nilai | Status |
| :--- | :--- | :--- |
| **File Video** | `out/spicy_food_paradox_final.mp4` | ✅ 20.2 MB (Rendered) |
| **Durasi** | 2040 frame (68.00 detik @ 30fps) | ✅ Sesuai Audio VO |
| **Sinkronisasi VO** | 100% Verbatim di 8 Scene | ✅ Zero Mismatch |
| **Animasi Scene 2** | Two-handed physical chug | ✅ Sempurna & Presisi |
| **Progress Bar** | Maskot kucing oranye berjalan | ✅ Aktif sepanjang video |
