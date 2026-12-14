# PRD — Website Undangan Digital Tasyakuran Masjid & Isra Mi'raj 1448 H

---
## ZONA ATAS: SPESIFIKASI KEBUTUHAN PRODUK (BLUEPRINT AWAL)
---

### 1. Nama Projek & Problem Statement
- **Nama Projek:** Undangan Digital Tasyakuran Masjid & Memperingati Isra Mi'raj Nabi Muhammad SAW 1448 Hijriah (Kp. Lembur Gede).
- **Latar Belakang / Masalah yang Diselesaikan:**
  Panitia acara keagamaan di Kp. Lembur Gede RT 014/004 membutuhkan media undangan digital resmi yang elegan, cepat diakses melalui tautan WhatsApp di ponsel warga/tamu undangan, akurat menampilkan seluruh informasi dan foto asli pengisi acara dari poster resmi, serta memudahkan tamu mengecek hitung mundur, arah lokasi Google Maps, kalender pengingat, dan konfirmasi kehadiran (RSVP) langsung ke WhatsApp panitia tanpa memerlukan database atau proses login yang rumit.

### 2. Peran Pengguna
1. **Tamu Undangan (Publik / Warga & Jamaah):**
   - Membuka sampul undangan digital (mendukung sapaan personal opsional melalui parameter URL `?to=Nama+Tamu`).
   - Melihat informasi acara, hitung mundur waktu, tema, profil pengisi acara, poster resmi, lokasi peta, serta menyimpan jadwal ke kalender atau mengirim RSVP ke WhatsApp.
   - Membagikan ulang tautan undangan ke kerabat melalui tombol Bagikan WhatsApp.
2. **Panitia Penyelenggara (Pengelola Konfigurasi):**
   - Mengatur nomor WhatsApp tujuan RSVP dan nama panitia pada satu berkas konfigurasi terpusat (`src/config/eventConfig.ts` atau variabel lingkungan `NEXT_PUBLIC_WHATSAPP_NUMBER`) sebelum atau sesudah deploy ke Vercel.

### 3. Arsitektur & Lingkungan Kerja
- **Framework & Bahasa:** Next.js (App Router) + React + TypeScript.
- **Styling & Animasi:** Tailwind CSS + Framer Motion (animasi masuk, ayunan lampion lembut, transisi buka undangan) + Lucide React (ikon vektor minimalis).
- **Tipografi & Visual:** Google Fonts (`Amiri` / `Cinzel Decorative` untuk nuansa Arabesque judul & `Plus Jakarta Sans` untuk keterbacaan teks modern), palet *Islamic Elegant Luxury* (Emerald `#04392E` / `#064E3B`, Gold `#D4AF37` / `#F3D578`, White/Ivory `#FAFAF5`).
- **Aset Gambar:**
  - Poster resmi acara disalin langsung dari unggahan pengguna ke `public/images/poster-isra-miraj.jpg`.
  - Foto profil masing-masing pengisi acara dipotong (*crop*) langsung dari poster asli ke folder `public/images/speakers/` sehingga 100% otentik tanpa foto stok luar atau perubahan wajah.
- **Audio Latar:** Pemutar musik instrumental Islami lembut bawaan menggunakan Web Audio API (ringan, tanpa ketergantungan file eksternal, bebas error) dengan opsi menaruh file `/public/audio/background.mp3` bila panitia ingin mengganti di kemudian hari.
- **Database & Backend:** Tidak menggunakan database untuk versi awal; RSVP langsung diarahkan ke WhatsApp (`https://wa.me/...`).
- **Target Deployment:** Vercel (statis/SSR ringan dengan Open Graph metadata untuk pratinjau tautan WhatsApp).

### 4. Alur Kerja Aplikasi (User Flow)
1. **Layar Pembuka (Opening Invitation):** Tamu membuka tautan → melihat animasi bulan sabit & lampion emas di latar emerald, judul *Isra Mi'raj 1448 H*, label *"Anda Diundang"* (serta nama tamu jika ada `?to=...`), lalu menekan tombol **"Buka Undangan"**.
2. **Transisi & Audio:** Layar pembuka terbuka halus, halaman utama tampil dari Hero Section, dan audio latar opsional aktif (dapat dijeda/diputar kapan saja melalui tombol melayang Play/Pause).
3. **Eksplorasi Informasi (Scroll / Navigasi Cepat):** Tamu menelusuri **Hero** → **Countdown** → **Tentang Acara & Tema** → **Pengisi Acara** → **Detail Acara (+ Kalender)** → **Lokasi Acara (Google Maps & Salin Alamat)** → **Konfirmasi Kehadiran (RSVP WhatsApp)** → **Galeri Poster & Sorotan** → **Footer (+ Bagikan Undangan)**.
4. **Aksi Interaktif Utama:**
   - Klik **"Tambahkan ke Kalender"** → membuka Google Calendar terisi otomatis atau mengunduh `.ics`.
   - Klik **"Salin Alamat"** → menyalin alamat lengkap ke clipboard dengan umpan balik visual.
   - Klik **"Petunjuk Arah"** → membuka Google Maps rute menuju Kp. Lembur Gede, Desa Leuwi Limus, Kec. Cikande, Kab. Serang.
   - Isi form RSVP & klik **"Konfirmasi via WhatsApp"** → membuka WhatsApp dengan pesan terformat rapi berisi nama, jumlah hadir, dan status kehadiran.

### 5. Struktur Data & Konfigurasi Terpusat (Tanpa Database)
Seluruh data acara terpusat di `src/config/eventConfig.ts` agar mudah dipelihara tanpa menyentuh komponen UI:
- **EventMeta:** Judul, subjudul, tahun Hijriah (`1448 Hijriah`), tanggal ISO (`2026-12-20T18:30:00+07:00`), teks hari/tanggal (`Minggu, 20 Desember 2026`), teks waktu (`18.30 WIB sampai selesai`), tema acara.
- **LocationInfo:** Nama tempat/kampung (`Kp. Lembur Gede RT 014/004`), desa/kecamatan/kabupaten (`Desa Leuwi Limus, Kecamatan Cikande, Kabupaten Serang, Banten`), query Google Maps, koordinat/embed URL area Desa Leuwi Limus Cikande.
- **SpeakersList (Array 4 Entri):**
  1. `KH. Asep Dimyati` — Peran: `Penceramah`, Asal: `Gajrug`, Foto: crop asli poster.
  2. `Zamzam Ardabili` — Peran: `Qori Internasional`, Asal: `Serang`, Foto: crop asli poster *(catatan: mengikuti ejaan pada poster resmi; dapat disesuaikan di config)*.
  3. `H. Hafidz Hawasyi` — Peran: `Qori Internasional`, Asal: `Tangerang`, Foto: crop asli poster.
  4. `Nida'ul Qolbi` — Peran: `Tim Hadroh`, Asal: `Kp. Lembur Gede / Undangan Resmi`, Foto: crop asli poster.
- **OrganizerConfig:**
  - `committeeName`: `"Panitia Peringatan Isra Mi'raj 1448 H Kp. Lembur Gede"`
  - `whatsappNumber`: Nilai dari `process.env.NEXT_PUBLIC_WHATSAPP_NUMBER` atau konfigurasi default (jika kosong/belum diisi, tombol WA membuka format pesan langsung `https://wa.me/?text=...` agar tetap berfungsi di perangkat pengguna sambil memudahkan panitia mengisi nomor WA resmi).

### 6. Aturan Validasi & Logika Khusus
1. **Countdown Real-Time (WIB / UTC+7):**
   - Menghitung selisih waktu menuju `2026-12-20T18:30:00+07:00`.
   - Jika selisih > 0: tampilkan Hari, Jam, Menit, Detik (2 digit dengan nol di depan).
   - Jika sedang hari-H setelah 18.30 WIB s.d. selesai: tampilkan status elegan *"Acara Sedang Berlangsung"*.
   - Jika acara telah lewat: tampilkan status *"Acara Telah Terlaksana — Terima Kasih atas Kehadiran Anda"*.
2. **Validasi Form RSVP WhatsApp:**
   - Nama tamu wajib diisi (minimal 2 karakter).
   - Status kehadiran wajib dipilih (`Hadir` atau `Tidak Hadir`).
   - Jumlah orang (1–20) otomatis aktif saat memilih `Hadir`, dan otomatis disembunyikan/di-set `0` saat memilih `Tidak Hadir`.
   - Pesan WhatsApp di-encode aman dengan `encodeURIComponent`.
3. **Integritas Foto & Tanpa Dummy:**
   - Dilarang menggunakan gambar placeholder/stok eksternal untuk profil pengisi acara maupun galeri; seluruh foto bersumber dari poster resmi acara.

### 7. Rencana Antarmuka (UI & Komponen)
- **Navigasi Pintar Mobile-First:** Bilah navigasi mengambang (*floating pill/bottom bar* di mobile, *top glass navbar* di desktop) menampilkan menu utama (*Beranda, Acara, Pengisi, Lokasi, RSVP*) + tombol **"Lainnya"** untuk akses cepat ke *Countdown, Galeri,* dan *Bagikan*.
- **A. OpeningOverlay:** Animasi lampion gantung & bulan sabit SVG, judul, badge "Anda Diundang", nama tamu opsional, tombol "Buka Undangan".
- **B. HeroSection:** Latar hijau emerald berpola mandala Islami + siluet masjid di kaki section, tipografi Arabesque emas, tanggal & lokasi singkat, tombol "Lihat Detail Acara".
- **C. CountdownSection:** Grid 4 kotak metrik (Hari, Jam, Menit, Detik) dengan bingkai emas halus.
- **D. AboutSection:** Kartu elegan penjelasan makna Isra Mi'raj & Tasyakuran Masjid + kotak khusus Tema Acara.
- **E. SpeakersSection:** Grid responsif (1 kolom mobile, 2–4 kolom tablet/desktop) kartu profil KH. Asep Dimyati, Zamzam Ardabili, H. Hafidz Hawasyi, dan Tim Hadroh Nida'ul Qolbi dengan foto asli poster.
- **F. EventDetailsSection:** Kartu Hari/Tanggal, Waktu, Alamat Lengkap + tombol Tambahkan ke Kalender (Google Calendar & `.ics`).
- **G. LocationSection:** Peta Google Maps tersemat area Desa Leuwi Limus, Cikande + alamat + tombol Salin Alamat + tombol Petunjuk Arah.
- **H. RsvpSection:** Form konfirmasi kehadiran bersih & interaktif + tombol Konfirmasi via WhatsApp.
- **I. GallerySection:** Tampilan poster resmi berkualitas penuh (bisa diperbesar/lightbox) + galeri sorotan pengisi acara dari poster resmi.
- **J. FooterSection:** Ucapan terima kasih, *"Kami Menantikan Kehadiran Anda"*, nama panitia penyelenggara, serta tombol *"Bagikan Undangan via WhatsApp"*.
- **K. AudioControl:** Tombol melayang Play/Pause musik latar Islami lembut.

### 8. Kriteria Pengujian
- [ ] Opening Invitation tampil menutupi layar awal, animasi bulan sabit & lampion berjalan mulus, tombol "Buka Undangan" membuka halaman utama dan dapat memicu audio.
- [ ] Parameter URL `?to=Bapak+Ahmad` tampil rapi pada halaman pembuka.
- [ ] Countdown berjalan setiap detik menuju 20 Desember 2026 pukul 18.30 WIB.
- [ ] Semua 4 profil pengisi acara menampilkan foto asli hasil potongan poster dengan jelas (tidak terpotong wajahnya).
- [ ] Tombol "Tambahkan ke Kalender", "Salin Alamat", "Petunjuk Arah", "Konfirmasi via WhatsApp", dan "Bagikan via WhatsApp" berfungsi normal.
- [ ] Tampilan responsif rapi di layar HP (360px–430px) maupun Desktop tanpa horizontal overflow atau teks terpotong.
- [ ] Build produksi (`npm run build`) lolos tanpa error TypeScript/ESLint dan siap deploy ke Vercel.

---
## ZONA BAWAH: MASTER CONTEXT & LOGIKA SISTEM TERKINI (LIVING CONTEXT)
---

- **Status Arsitektur & Lingkungan Aktif:**
  - Implementasi aplikasi selesai dibangun dengan Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, dan Lucide Icons, siap deploy ke Vercel.
  - Catatan lingkungan lokal: Node.js (`node.exe` / `npm`) belum terpasang di mesin Windows lokal saat pengerjaan, sehingga verifikasi dilakukan melalui tinjauan statis kode; build produksi dijalankan saat deploy ke Vercel atau setelah Node.js terpasang secara lokal.
- **Struktur Data / Konfigurasi Terkini:**
  - Pusat data statis terstruktur di `src/config/eventConfig.ts` (tanpa database).
  - Nomor WA panitia aktif: `6282117439305` (`082117439305`) sebagai default di `src/config/eventConfig.ts` (tetap dapat di-override melalui `NEXT_PUBLIC_WHATSAPP_NUMBER`).
  - Aset foto asli tersimpan di `public/images/poster-isra-miraj.jpg` (poster resmi), `public/images/speakers/kh-asep-dimyati.jpg` (foto unggahan terbaru 225×225), `zamzam-ardabili.jpg`, `h-hafidz-hawasyi.jpg` (dipotong dari poster resmi), serta `public/images/speakers/tim-hadroh-nidaul-qolbi.jpg` (foto asli grup beresolusi 1024×768 dengan mode tampilan `objectFit: "contain"` agar seluruh 13 anggota tampil utuh).
  - Nama penyelenggara: `Panitia Peringatan Isra Mi'raj 1448 H Kp. Lembur Gede`.
- **Logika Bisnis & Formula Hitung Aktif:**
  - Target waktu hitung mundur: `2026-12-20T18:30:00+07:00` (WIB) dengan status otomatis (`upcoming`, `ongoing`, `finished`).
  - Format RSVP WhatsApp otomatis merangkai Nama Tamu, Status Kehadiran, Jumlah Orang (khusus Hadir), dan Doa/Catatan opsional.
  - Personalisasi tamu melalui parameter URL `?to=Nama+Tamu` atau `?tamu=Nama+Tamu`.
  - Audio latar instrumental Islami lembut berbasis Web Audio API (`src/utils/audioEngine.ts`).
- **Log Pembaruan Resmi:**
  - `[v1.0.0 - Implementasi Penuh]` Pembangunan seluruh halaman undangan digital (Opening, Hero, Countdown, Tentang & Tema, 4 Kartu Pengisi Acara dengan foto asli poster, Detail Acara + Google Calendar/`.ics`, Google Maps + Salin Alamat, RSVP WhatsApp, Galeri + Lightbox, Footer + Bagikan WA, Navbar Pintar + Audio Player).
  - `[v1.0.1 - Pembaruan Foto Tim Hadroh]` Penggantian foto Tim Hadroh Nida'ul Qolbi dengan foto asli beresolusi 1024×768 serta penyesuaian tampilan `object-contain` di kartu Pengisi Acara dan Galeri agar seluruh 13 anggota terlihat utuh tanpa terpotong.
  - `[v1.0.2 - Perbaikan Build Vercel]` Perbaikan versi dependensi `postcss` pada `package.json` dari `^10.4.20` menjadi `^8.5.0` serta penambahan `.eslintrc.json` (`next/core-web-vitals`) agar `npm install` dan build di Vercel berjalan normal.
  - `[v1.0.3 - Pembaruan Foto Penceramah]` Penggantian `public/images/speakers/kh-asep-dimyati.jpg` dengan foto baru berpose utuh (225×225 px) tanpa sisa teks poster.
  - `[v1.0.4 - Nomor WhatsApp Panitia]` Penetapan nomor WhatsApp panitia default `6282117439305` (`082117439305`) pada `src/config/eventConfig.ts` untuk tujuan langsung RSVP WhatsApp.
