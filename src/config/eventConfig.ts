export interface SpeakerProfile {
  id: string;
  name: string;
  role: string;
  origin: string;
  image: string;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
  badge: string;
}

export const EVENT_CONFIG = {
  title: "Isra Mi'raj Nabi Muhammad SAW",
  subtitle: "Tasyakuran Masjid & Memperingati",
  hijriYear: "1448 Hijriah",
  hijriShort: "1448 H",
  dayName: "Minggu",
  dateDisplay: "Minggu, 20 Desember 2026",
  dateShort: "20 Desember 2026",
  timeDisplay: "18.30 WIB sampai selesai",
  timeShort: "18.30 WIB",
  isoStartDate: "2026-12-20T18:30:00+07:00",
  isoEndDate: "2026-12-20T22:30:00+07:00",
  theme:
    "Meneladani Akhlak Rosulullah SAW sebagai Bekal Pribadi yang Unggul di Akhir Zaman",
  aboutParagraphs: [
    "Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i beserta seluruh jamaah untuk menghadiri acara Tasyakuran Masjid sekaligus Peringatan Isra Mi'raj Nabi Muhammad SAW 1448 Hijriah.",
    "Melalui momentum perjalanan agung Rasulullah SAW ini, mari kita pererat tali silaturahmi antarwarga, memakmurkan masjid, serta mengambil hikmah dalam meneladani akhlak mulia Nabi Muhammad SAW dalam kehidupan sehari-hari.",
  ],
  location: {
    shortTitle: "Kp. Lembur Gede, Cikande",
    addressLines: [
      "Kp. Lembur Gede RT 014/004",
      "Desa Leuwi Limus, Kecamatan Cikande",
      "Kabupaten Serang, Banten",
    ],
    fullAddress:
      "Kp. Lembur Gede RT 014/004, Desa Leuwi Limus, Kecamatan Cikande, Kabupaten Serang, Banten",
    mapsQuery: "Desa Leuwi Limus, Kecamatan Cikande, Kabupaten Serang, Banten",
    mapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kp.+Lembur+Gede+RT+014+004+Desa+Leuwi+Limus+Kecamatan+Cikande+Kabupaten+Serang+Banten",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Desa%20Leuwi%20Limus%20Kecamatan%20Cikande%20Kabupaten%20Serang%20Banten&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  posterImage: "/images/poster-isra-miraj.jpg",
  speakers: [
    {
      id: "kh-asep-dimyati",
      name: "KH. Asep Dimyati",
      role: "Penceramah",
      origin: "Gajrug",
      image: "/images/speakers/kh-asep-dimyati.jpg",
      objectPosition: "center top",
      badge: "Tausiyah Utama",
    },
    {
      id: "zamzam-ardabili",
      name: "Zamzam Ardabili",
      role: "Qori Internasional",
      origin: "Serang",
      image: "/images/speakers/zamzam-ardabili.jpg",
      objectPosition: "center top",
      badge: "Qori Internasional",
    },
    {
      id: "h-hafidz-hawasyi",
      name: "H. Hafidz Hawasyi",
      role: "Qori Internasional",
      origin: "Tangerang",
      image: "/images/speakers/h-hafidz-hawasyi.jpg",
      objectPosition: "center top",
      badge: "Qori Internasional",
    },
    {
      id: "nidaul-qolbi",
      name: "Nida'ul Qolbi",
      role: "Tim Hadroh",
      origin: "Pengiring Sholawat",
      image: "/images/speakers/tim-hadroh-nidaul-qolbi.jpg",
      objectPosition: "center center",
      objectFit: "contain",
      badge: "Tim Hadroh",
    },
  ] as SpeakerProfile[],
  organizer: {
    committeeName: "Panitia Peringatan Isra Mi'raj 1448 H Kp. Lembur Gede",
    // Isi nomor WhatsApp panitia format internasional tanpa +, misal "6281234567890",
    // atau atur lewat environment variable NEXT_PUBLIC_WHATSAPP_NUMBER di Vercel.
    whatsappNumber: (
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6282117439305"
    ).replace(/[^0-9]/g, ""),
  },
} as const;
