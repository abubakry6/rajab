"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, ChevronDown, MapPin } from "lucide-react";
import { EVENT_CONFIG } from "@/config/eventConfig";
import {
  ArabesqueDividerSvg,
  CrescentMoonSvg,
  HangingLanternSvg,
  IslamicMandalaSvg,
  MosqueSilhouetteSvg,
} from "@/components/ornaments/IslamicOrnaments";

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden islamic-pattern-emerald text-ivory-50 pt-24 pb-28 sm:pt-28 sm:pb-36 px-4"
    >
      {/* Background Mandala */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15 text-gold-400">
        <IslamicMandalaSvg className="w-[540px] h-[540px] md:w-[760px] md:h-[760px]" />
      </div>

      {/* Hanging Lanterns */}
      <div className="pointer-events-none absolute top-0 left-2 sm:left-10 flex gap-2 sm:gap-4">
        <HangingLanternSvg className="w-10 h-28 sm:w-14 sm:h-40" cordHeight={40} swayDuration={5} />
        <HangingLanternSvg
          className="w-8 h-24 sm:w-11 sm:h-32 hidden sm:block"
          cordHeight={28}
          swayDuration={5.6}
          swayDelay={0.8}
        />
      </div>
      <div className="pointer-events-none absolute top-0 right-2 sm:right-10 flex gap-2 sm:gap-4">
        <HangingLanternSvg
          className="w-8 h-24 sm:w-11 sm:h-32 hidden sm:block"
          cordHeight={28}
          swayDuration={5.2}
          swayDelay={0.5}
        />
        <HangingLanternSvg className="w-10 h-28 sm:w-14 sm:h-40" cordHeight={42} swayDuration={4.7} swayDelay={1.1} />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <div className="mx-auto mb-4 flex items-center justify-center gap-3">
          <CrescentMoonSvg className="w-9 h-9 sm:w-11 sm:h-11" />
          <span className="font-arabic text-base sm:text-xl tracking-wide text-gold-200">
            بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
          </span>
        </div>

        <p className="font-arabic text-lg sm:text-2xl text-gold-100 tracking-wide">
          {EVENT_CONFIG.subtitle}
        </p>

        <h1 className="mt-2 font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-tight gold-shimmer-text drop-shadow-sm">
          {EVENT_CONFIG.title}
        </h1>

        {/* Year Plaque */}
        <div className="mt-5 inline-flex items-center justify-center rounded-full border border-gold-400/60 bg-emerald-950/80 px-6 py-2 shadow-goldGlow">
          <span className="font-display text-base sm:text-xl font-bold tracking-[0.14em] text-gold-200">
            {EVENT_CONFIG.hijriYear}
          </span>
        </div>

        <div className="my-6 flex justify-center text-gold-400">
          <ArabesqueDividerSvg className="w-60 h-7" />
        </div>

        {/* Date & Short Location Pill */}
        <div className="mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 rounded-2xl border border-gold-400/25 bg-emerald-950/60 backdrop-blur-md px-5 py-4 max-w-2xl">
          <div className="flex items-center gap-2 text-sm sm:text-base text-ivory-50">
            <Calendar className="w-4 h-4 text-gold-300 shrink-0" />
            <span>
              {EVENT_CONFIG.dateDisplay} &bull; {EVENT_CONFIG.timeShort}
            </span>
          </div>
          <span className="hidden sm:inline text-gold-400/50">|</span>
          <div className="flex items-center gap-2 text-sm sm:text-base text-gold-100">
            <MapPin className="w-4 h-4 text-gold-300 shrink-0" />
            <span>{EVENT_CONFIG.location.shortTitle}</span>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#detail-acara"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 px-7 py-3.5 text-sm font-bold text-emerald-950 shadow-goldGlow transition-all duration-200 hover:scale-[1.02] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200"
          >
            Lihat Detail Acara
            <ChevronDown className="w-4 h-4" />
          </a>
          <a
            href="#rsvp"
            className="inline-flex items-center gap-2 rounded-full border border-gold-300/60 bg-emerald-950/50 px-6 py-3.5 text-sm font-semibold text-gold-100 backdrop-blur-sm transition-all duration-200 hover:bg-emerald-900/80 hover:border-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            Konfirmasi Kehadiran
          </a>
        </div>
      </motion.div>

      {/* Bottom Mosque Silhouette */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 text-ivory-100">
        <MosqueSilhouetteSvg className="w-full h-20 sm:h-28 md:h-36" />
      </div>
    </section>
  );
}
