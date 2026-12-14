"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mic2, MapPin, Users } from "lucide-react";
import { EVENT_CONFIG } from "@/config/eventConfig";
import { ArabesqueDividerSvg } from "@/components/ornaments/IslamicOrnaments";

export function SpeakersSection() {
  return (
    <section
      id="pengisi-acara"
      className="relative py-16 sm:py-24 px-4 islamic-pattern-emerald text-ivory-50"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-emerald-950/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold-200">
            <Mic2 className="w-3.5 h-3.5 text-gold-300" />
            Pengisi Acara
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold gold-shimmer-text">
            Penceramah, Qori &amp; Hadroh
          </h2>
          <p className="mt-2 text-sm sm:text-base text-ivory-100/80 max-w-xl mx-auto">
            Insya Allah akan dihadiri serta diisi oleh para ulama, qori internasional, dan grup hadroh pilihan.
          </p>
          <div className="mt-3 flex justify-center text-gold-400">
            <ArabesqueDividerSvg className="w-52 h-6" />
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {EVENT_CONFIG.speakers.map((speaker, idx) => (
            <motion.article
              key={speaker.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-gold-400/35 bg-emerald-950/75 backdrop-blur-md shadow-luxury transition-all duration-300 hover:-translate-y-1 hover:border-gold-300/70"
            >
              {/* Photo Container */}
              <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-emerald-950">
                <Image
                  src={speaker.image}
                  alt={`${speaker.role} - ${speaker.name} (${speaker.origin})`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={
                    speaker.objectFit === "contain"
                      ? "object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                      : "object-cover transition-transform duration-500 group-hover:scale-105"
                  }
                  style={{ objectPosition: speaker.objectPosition ?? "center top" }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 left-3 rounded-full border border-gold-300/50 bg-emerald-950/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-200 backdrop-blur-sm">
                  {speaker.badge}
                </span>
              </div>

              {/* Details */}
              <div className="flex flex-1 flex-col justify-between p-5 text-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                    {speaker.role}
                  </p>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-ivory-50 leading-snug">
                    {speaker.name}
                  </h3>
                </div>

                <div className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-ivory-100/80">
                  {speaker.id === "nidaul-qolbi" ? (
                    <Users className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  ) : (
                    <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  )}
                  <span>{speaker.origin}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
