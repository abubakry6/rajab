# Undangan Digital Tasyakuran Masjid & Isra Mi'raj 1448 H

Website undangan digital resmi acara **Tasyakuran Masjid & Memperingati Isra Mi'raj Nabi Muhammad SAW 1448 Hijriah** — Kp. Lembur Gede RT 014/004, Desa Leuwi Limus, Kecamatan Cikande, Kabupaten Serang, Banten.

## Fitur Utama
- **Opening Invitation:** Animasi bulan sabit, lampion gantung, dukungan nama tamu personal (`?to=Nama+Tamu`), dan tombol Buka Undangan.
- **Hero & Tema Acara:** Nuansa *Islamic Elegant Luxury* (hijau emerald, emas, putih) dengan ornamen geometris Islami & siluet masjid.
- **Countdown Real-Time:** Hitung mundur menuju **Minggu, 20 Desember 2026 pukul 18.30 WIB**.
- **Pengisi Acara (Foto Asli Poster):** KH. Asep Dimyati (Gajrug), Zamzam Ardabili (Serang), H. Hafidz Hawasyi (Tangerang), dan Tim Hadroh Nida'ul Qolbi.
- **Detail & Kalender:** Tombol *Tambahkan ke Kalender* (Google Calendar & file `.ics`).
- **Lokasi Google Maps:** Peta area Desa Leuwi Limus Cikande, tombol *Petunjuk Arah*, dan tombol *Salin Alamat*.
- **RSVP WhatsApp & Bagikan:** Form konfirmasi kehadiran otomatis ke WhatsApp serta tombol *Bagikan Undangan via WhatsApp*.
- **Galeri & Audio:** Poster resmi dengan tampilan perbesar (*lightbox*) dan musik latar instrumental Islami opsional (*Play/Pause*).

## Pengaturan Nomor WhatsApp Panitia
Edit berkas `src/config/eventConfig.ts` atau atur *Environment Variable* di Vercel:
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=6281234567890
```

## Menjalankan Secara Lokal
Pastikan **Node.js 18+** sudah terpasang, lalu jalankan:
```bash
npm install
npm run dev
```

## Deploy ke Vercel
1. Unggah folder proyek ini ke repositori GitHub (atau gunakan `npx vercel`).
2. Hubungkan repositori ke dashboard [Vercel](https://vercel.com).
3. Tambahkan *Environment Variable* `NEXT_PUBLIC_WHATSAPP_NUMBER` (opsional, format `628xxx`).
4. Klik **Deploy** — Vercel akan otomatis menjalankan `npm run build` dan menerbitkan undangan Anda.
