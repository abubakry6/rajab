"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpenText, Quote } from "lucide-react";
import { EVENT_CONFIG } from "@/config/eventConfig";
import { ArabesqueDividerSvg } from "@/components/ornaments/IslamicOrnaments";

export function AboutSection() {
  return (
    <section id="tentang" className="relative py-14 sm:py-20 px-4 bg-ivory-50">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative rounded-3xl border border-gold-400/35 bg-ivory-100 p-6 sm:p-10 shadow-luxury"
        >
          {/* Decorative corner accents */}
          <div className="pointer-events-none absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-gold-500/60 rounded-tl-lg" />
          <div className="pointer-events-none absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-gold-500/60 rounded-tr-lg" />
          <div className="pointer-events-none absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-gold-500/60 rounded-bl-lg" />
          <div className="pointer-events-none absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-gold-500/60 rounded-br-lg" />

          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-800/15 bg-emerald-900/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
              <BookOpenText className="w-3.5 h-3.5 text-gold-600" />
              Tentang Acara
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-emerald-950">
              {EVENT_CONFIG.subtitle}
            </h2>
            <p className="font-arabic text-base sm:text-lg text-emerald-700 mt-1">
              {EVENT_CONFIG.title} &bull; {EVENT_CONFIG.hijriYear}
            </p>
            <div className="mt-3 flex justify-center text-gold-600">
              <ArabesqueDividerSvg className="w-48 h-6" />
            </div>
          </div>

          <div className="mt-5 space-y-4 text-center text-sm sm:text-base leading-relaxed text-emerald-900/90 max-w-2xl mx-auto">
            {EVENT_CONFIG.aboutParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Theme Card matching the poster's gold plaque */}
          <div className="mt-8 rounded-2xl border-2 border-gold-500/60 bg-gradient-to-br from-emerald-900 via-emerald-900 to-emerald-950 p-6 sm:p-8 text-center text-ivory-50 shadow-goldGlow">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-gold-400/20 text-gold-300">
              <Quote className="w-4 h-4" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-300">
              Tema Acara
            </p>
            <blockquote className="mt-3 font-arabic text-xl sm:text-2xl font-bold leading-snug text-gold-100">
              &ldquo;{EVENT_CONFIG.theme}&rdquo;
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
