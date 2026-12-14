"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Image as ImageIcon, Maximize2, X } from "lucide-react";
import { EVENT_CONFIG } from "@/config/eventConfig";
import { ArabesqueDividerSvg } from "@/components/ornaments/IslamicOrnaments";

export function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section id="galeri" className="relative py-16 sm:py-20 px-4 islamic-pattern-ivory">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-800/15 bg-emerald-900/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
            <ImageIcon className="w-3.5 h-3.5 text-gold-600" />
            Galeri &amp; Poster Resmi
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold text-emerald-950">
            Poster Resmi &amp; Sorotan Acara
          </h2>
          <p className="mt-2 text-sm sm:text-base text-emerald-800/80 max-w-xl mx-auto">
            Dokumentasi poster resmi acara Tasyakuran Masjid &amp; Isra Mi&apos;raj 1448 H Kp. Lembur Gede serta para pengisi acara.
          </p>
          <div className="mt-3 flex justify-center text-gold-600">
            <ArabesqueDividerSvg className="w-48 h-6" />
          </div>
        </motion.div>

        {/* Official Poster Featured Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mt-9 overflow-hidden rounded-3xl border-2 border-gold-400/55 bg-emerald-950 p-3 sm:p-4 shadow-luxury"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="group relative block w-full overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            aria-label="Perbesar poster resmi acara"
          >
            <div className="relative aspect-[1024/566] w-full">
              <Image
                src={EVENT_CONFIG.posterImage}
                alt={`Poster Resmi ${EVENT_CONFIG.subtitle} ${EVENT_CONFIG.title} ${EVENT_CONFIG.hijriYear}`}
                fill
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-gold-300/60 bg-emerald-950/85 px-3.5 py-1.5 text-xs font-semibold text-gold-100 backdrop-blur-sm transition-transform group-hover:scale-105">
              <Maximize2 className="w-3.5 h-3.5 text-gold-300" />
              Perbesar Poster
            </div>
          </button>
        </motion.div>

        {/* Authentic Highlights Grid (from official poster) */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {EVENT_CONFIG.speakers.map((item) => (
            <div
              key={`gallery-${item.id}`}
              className="group relative overflow-hidden rounded-2xl border border-gold-400/35 bg-emerald-950 shadow-sm"
            >
              <div className="relative aspect-square w-full">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className={
                    item.objectFit === "contain"
                      ? "object-contain p-2 pb-12 transition-transform duration-500 group-hover:scale-[1.03]"
                      : "object-cover transition-transform duration-500 group-hover:scale-105"
                  }
                  style={{ objectPosition: item.objectPosition ?? "center top" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 inset-x-2.5 text-center">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                    {item.role}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-ivory-50 leading-tight">
                    {item.name}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/95 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 rounded-full border border-gold-400/40 bg-emerald-900/80 p-2.5 text-gold-100 hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
              aria-label="Tutup tampilan penuh poster"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-[1024/566] overflow-hidden rounded-2xl border border-gold-400/50 shadow-2xl"
            >
              <Image
                src={EVENT_CONFIG.posterImage}
                alt="Poster Resmi Isra Mi'raj 1448 H"
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
