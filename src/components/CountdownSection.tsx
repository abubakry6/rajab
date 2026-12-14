"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { EVENT_CONFIG } from "@/config/eventConfig";
import { ArabesqueDividerSvg } from "@/components/ornaments/IslamicOrnaments";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  status: "upcoming" | "ongoing" | "finished";
}

function calculateTimeLeft(): TimeLeft {
  const start = new Date(EVENT_CONFIG.isoStartDate).getTime();
  const end = new Date(EVENT_CONFIG.isoEndDate).getTime();
  const now = Date.now();

  if (now >= start && now <= end) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: "ongoing" };
  }
  if (now > end) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: "finished" };
  }

  const diff = start - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, status: "upcoming" };
}

function padTwo(val: number): string {
  return String(val).padStart(2, "0");
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft());
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: "Hari", value: mounted ? padTwo(timeLeft.days) : "--" },
    { label: "Jam", value: mounted ? padTwo(timeLeft.hours) : "--" },
    { label: "Menit", value: mounted ? padTwo(timeLeft.minutes) : "--" },
    { label: "Detik", value: mounted ? padTwo(timeLeft.seconds) : "--" },
  ];

  return (
    <section id="countdown" className="relative py-14 sm:py-20 px-4 islamic-pattern-ivory">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-800/15 bg-emerald-900/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
            <Clock className="w-3.5 h-3.5 text-gold-600" />
            Menuju Hari Mulia
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-emerald-950">
            Hitung Mundur Acara
          </h2>
          <p className="mt-1.5 text-sm text-emerald-800/80">
            {EVENT_CONFIG.dateDisplay} &bull; Pukul {EVENT_CONFIG.timeDisplay}
          </p>
          <div className="mt-3 flex justify-center text-gold-600">
            <ArabesqueDividerSvg className="w-48 h-6" />
          </div>
        </motion.div>

        {mounted && timeLeft.status !== "upcoming" ? (
          <div className="mt-8 rounded-3xl border border-gold-400/50 bg-emerald-900 px-6 py-8 text-center text-ivory-50 shadow-luxury">
            <p className="font-display text-xl sm:text-2xl font-bold text-gold-200">
              {timeLeft.status === "ongoing"
                ? "Acara Sedang Berlangsung"
                : "Acara Telah Terlaksana"}
            </p>
            <p className="mt-2 text-sm text-ivory-100/85">
              {timeLeft.status === "ongoing"
                ? "Mari bergabung bersama jamaah di Kp. Lembur Gede RT 014/004, Desa Leuwi Limus, Cikande."
                : "Terima kasih atas doa dan kehadiran seluruh jamaah dalam acara Tasyakuran Masjid & Isra Mi'raj 1448 H."}
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-4 gap-2.5 sm:gap-5">
            {units.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-gold-400/45 bg-gradient-to-b from-emerald-900 to-emerald-950 p-3 sm:p-6 text-center shadow-luxury"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-70" />
                <div className="font-display text-2xl sm:text-5xl font-bold tabular-nums text-gold-200">
                  {item.value}
                </div>
                <div className="mt-1 sm:mt-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-ivory-100/80">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
