"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, CalendarPlus, Clock, Download, MapPin } from "lucide-react";
import { EVENT_CONFIG } from "@/config/eventConfig";
import { downloadIcsFile, getGoogleCalendarUrl } from "@/utils/calendar";
import { ArabesqueDividerSvg } from "@/components/ornaments/IslamicOrnaments";

export function EventDetailsSection() {
  const details = [
    {
      icon: CalendarDays,
      title: "Hari & Tanggal",
      primary: EVENT_CONFIG.dateDisplay,
      secondary: `Bertepatan Tahun ${EVENT_CONFIG.hijriYear}`,
    },
    {
      icon: Clock,
      title: "Waktu Pelaksanaan",
      primary: EVENT_CONFIG.timeDisplay,
      secondary: "Diawali dengan pembacaan sholawat & maulid",
    },
    {
      icon: MapPin,
      title: "Tempat Acara",
      primary: EVENT_CONFIG.location.addressLines[0],
      secondary: `${EVENT_CONFIG.location.addressLines[1]}, ${EVENT_CONFIG.location.addressLines[2]}`,
    },
  ];

  return (
    <section id="detail-acara" className="relative py-16 sm:py-20 px-4 islamic-pattern-ivory">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-800/15 bg-emerald-900/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
            <CalendarDays className="w-3.5 h-3.5 text-gold-600" />
            Waktu &amp; Tempat
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold text-emerald-950">
            Detail Pelaksanaan Acara
          </h2>
          <div className="mt-3 flex justify-center text-gold-600">
            <ArabesqueDividerSvg className="w-48 h-6" />
          </div>
        </motion.div>

        {/* 3-Column Responsive Grid */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-5">
          {details.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-3xl border border-gold-400/40 bg-ivory-50 p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-luxury"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-gold-300 shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-gold-700">
                  {item.title}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-emerald-950">
                  {item.primary}
                </h3>
                <p className="mt-1 text-sm text-emerald-800/80 leading-relaxed">
                  {item.secondary}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Add to Calendar Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href={getGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-emerald-900 px-7 py-3.5 text-sm font-bold text-gold-100 shadow-luxury transition-all duration-200 hover:bg-emerald-800 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            <CalendarPlus className="w-4 h-4 text-gold-300" />
            Tambahkan ke Kalender
          </a>

          <button
            type="button"
            onClick={downloadIcsFile}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-emerald-900/25 bg-ivory-50 px-6 py-3.5 text-sm font-semibold text-emerald-900 transition-all duration-200 hover:border-gold-500 hover:bg-gold-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <Download className="w-4 h-4 text-gold-600" />
            Simpan Pengingat (.ics)
          </button>
        </motion.div>
      </div>
    </section>
  );
}
