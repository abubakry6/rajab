"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, MapPin, Navigation } from "lucide-react";
import { EVENT_CONFIG } from "@/config/eventConfig";
import { ArabesqueDividerSvg } from "@/components/ornaments/IslamicOrnaments";

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_CONFIG.location.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = EVENT_CONFIG.location.fullAddress;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="lokasi" className="relative py-16 sm:py-20 px-4 bg-ivory-50">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-800/15 bg-emerald-900/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
            <MapPin className="w-3.5 h-3.5 text-gold-600" />
            Lokasi Acara
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold text-emerald-950">
            Peta &amp; Petunjuk Arah
          </h2>
          <div className="mt-3 flex justify-center text-gold-600">
            <ArabesqueDividerSvg className="w-48 h-6" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mt-9 overflow-hidden rounded-3xl border border-gold-400/45 bg-ivory-100 shadow-luxury"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Map Embed */}
            <div className="lg:col-span-7 relative min-h-[290px] sm:min-h-[360px] bg-emerald-950/10">
              <iframe
                title="Peta Lokasi Acara Kp. Lembur Gede Desa Leuwi Limus Cikande"
                src={EVENT_CONFIG.location.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>

            {/* Address & Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-emerald-900 to-emerald-950 text-ivory-50">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
                  Alamat Lengkap
                </p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-gold-100">
                  {EVENT_CONFIG.location.addressLines[0]}
                </h3>
                <div className="mt-3 space-y-1 text-sm sm:text-base text-ivory-100/90 leading-relaxed">
                  <p>{EVENT_CONFIG.location.addressLines[1]}</p>
                  <p>{EVENT_CONFIG.location.addressLines[2]}</p>
                </div>
                <p className="mt-4 rounded-2xl border border-gold-400/25 bg-emerald-950/50 px-4 py-3 text-xs text-gold-100/85 leading-relaxed">
                  Area peta menampilkan wilayah Desa Leuwi Limus, Kec. Cikande. Silakan klik &ldquo;Petunjuk Arah&rdquo; untuk navigasi langsung ke lokasi.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={EVENT_CONFIG.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 px-6 py-3.5 text-sm font-bold text-emerald-950 shadow-goldGlow transition-all duration-200 hover:scale-[1.02] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200"
                >
                  <Navigation className="w-4 h-4" />
                  Petunjuk Arah
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-300/50 bg-emerald-950/60 px-6 py-3 text-sm font-semibold text-gold-100 transition-all duration-200 hover:bg-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Alamat Berhasil Disalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-gold-300" />
                      Salin Alamat
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
