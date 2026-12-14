"use client";

import React, { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { EVENT_CONFIG } from "@/config/eventConfig";
import {
  ArabesqueDividerSvg,
  CrescentMoonSvg,
  MosqueSilhouetteSvg,
} from "@/components/ornaments/IslamicOrnaments";

export function FooterSection() {
  const [linkCopied, setLinkCopied] = useState(false);

  const handleShareWhatsApp = () => {
    const pageUrl = typeof window !== "undefined" ? window.location.href : "";
    const shareText = [
      `*UNDANGAN DIGITAL*`,
      `${EVENT_CONFIG.subtitle} *${EVENT_CONFIG.title}* (${EVENT_CONFIG.hijriYear})`,
      ``,
      `📅 ${EVENT_CONFIG.dateDisplay}`,
      `⏰ ${EVENT_CONFIG.timeDisplay}`,
      `📍 ${EVENT_CONFIG.location.fullAddress}`,
      ``,
      `Buka undangan lengkap di sini:`,
      pageUrl,
    ].join("\n");

    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareText)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyLink = async () => {
    const pageUrl = typeof window !== "undefined" ? window.location.href : "";
    if (!pageUrl) return;
    try {
      await navigator.clipboard.writeText(pageUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      setLinkCopied(false);
    }
  };

  return (
    <footer className="relative overflow-hidden islamic-pattern-emerald text-ivory-50 pt-16 pb-28 sm:pb-20 px-4">
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-3 flex justify-center">
          <CrescentMoonSvg className="w-11 h-11" />
        </div>

        <p className="font-arabic text-base sm:text-lg text-gold-200">
          جَزَاكُمُ اللّٰهُ خَيْرًا كَثِيْرًا
        </p>

        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold gold-shimmer-text">
          Kami Menantikan Kehadiran Anda
        </h2>

        <p className="mt-3 text-sm sm:text-base text-ivory-100/85 max-w-xl mx-auto leading-relaxed">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memakmurkan majelis ilmu dan tasyakuran ini.
        </p>

        <div className="my-5 flex justify-center text-gold-400">
          <ArabesqueDividerSvg className="w-48 h-6" />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 px-7 py-3.5 text-sm font-bold text-emerald-950 shadow-goldGlow transition-all duration-200 hover:scale-[1.02] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200"
          >
            <Share2 className="w-4 h-4" />
            Bagikan Undangan via WhatsApp
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-gold-300/50 bg-emerald-950/60 px-6 py-3.5 text-sm font-semibold text-gold-100 transition-all duration-200 hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            {linkCopied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                Tautan Tersalin
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4 text-gold-300" />
                Salin Tautan Undangan
              </>
            )}
          </button>
        </div>

        <div className="mt-10 border-t border-gold-400/20 pt-6">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-300">
            Hormat Kami, Penyelenggara
          </p>
          <p className="mt-1 text-sm sm:text-base font-semibold text-ivory-50">
            {EVENT_CONFIG.organizer.committeeName}
          </p>
          <p className="mt-1 text-xs text-ivory-100/65">
            {EVENT_CONFIG.location.fullAddress}
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 inset-x-0 text-emerald-950/60">
        <MosqueSilhouetteSvg className="w-full h-16 sm:h-24" />
      </div>
    </footer>
  );
}
