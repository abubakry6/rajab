import type { Metadata, Viewport } from "next";
import { Amiri, Cinzel_Decorative, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { EVENT_CONFIG } from "@/config/eventConfig";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000")
  ),
  title: `${EVENT_CONFIG.subtitle} ${EVENT_CONFIG.title} ${EVENT_CONFIG.hijriYear}`,
  description: `Undangan digital resmi acara ${EVENT_CONFIG.subtitle} ${EVENT_CONFIG.title} ${EVENT_CONFIG.hijriYear} pada ${EVENT_CONFIG.dateDisplay}, pukul ${EVENT_CONFIG.timeDisplay} di ${EVENT_CONFIG.location.fullAddress}.`,
  openGraph: {
    title: `${EVENT_CONFIG.subtitle} ${EVENT_CONFIG.title} ${EVENT_CONFIG.hijriShort}`,
    description: `${EVENT_CONFIG.dateDisplay} | Pukul ${EVENT_CONFIG.timeShort} | ${EVENT_CONFIG.location.fullAddress}`,
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: EVENT_CONFIG.posterImage,
        width: 1024,
        height: 566,
        alt: `Poster ${EVENT_CONFIG.subtitle} ${EVENT_CONFIG.title} ${EVENT_CONFIG.hijriYear}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${EVENT_CONFIG.subtitle} ${EVENT_CONFIG.title} ${EVENT_CONFIG.hijriShort}`,
    description: `${EVENT_CONFIG.dateDisplay} | ${EVENT_CONFIG.location.shortTitle}`,
    images: [EVENT_CONFIG.posterImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#04392E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${cinzelDecorative.variable} ${amiri.variable}`}
    >
      <body className="font-sans antialiased selection:bg-gold-300 selection:text-emerald-950">
        {children}
      </body>
    </html>
  );
}
