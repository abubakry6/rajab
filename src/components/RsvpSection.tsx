"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Users, XCircle } from "lucide-react";
import { EVENT_CONFIG } from "@/config/eventConfig";
import { ArabesqueDividerSvg } from "@/components/ornaments/IslamicOrnaments";

interface RsvpSectionProps {
  defaultGuestName?: string | null;
}

export function RsvpSection({ defaultGuestName }: RsvpSectionProps) {
  const [name, setName] = useState(defaultGuestName ?? "");
  const [attendance, setAttendance] = useState<"Hadir" | "Tidak Hadir">("Hadir");
  const [guestCount, setGuestCount] = useState<number>(1);
  const [note, setNote] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const hasPrefilled = useRef(false);

  useEffect(() => {
    if (defaultGuestName && !hasPrefilled.current) {
      hasPrefilled.current = true;
      setName(defaultGuestName);
    }
  }, [defaultGuestName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setErrorMsg("Mohon tuliskan nama lengkap Anda terlebih dahulu.");
      return;
    }
    setErrorMsg(null);

    const lines = [
      `Assalamu'alaikum Wr. Wb.`,
      `Saya ingin mengonfirmasi kehadiran untuk acara *${EVENT_CONFIG.subtitle} ${EVENT_CONFIG.title} ${EVENT_CONFIG.hijriShort}* (${EVENT_CONFIG.dateDisplay}):`,
      ``,
      `• Nama: *${trimmedName}*`,
      `• Konfirmasi: *${attendance}*`,
    ];

    if (attendance === "Hadir") {
      lines.push(`• Jumlah Hadir: *${guestCount} orang*`);
    }
    if (note.trim()) {
      lines.push(`• Doa / Catatan: ${note.trim()}`);
    }

    lines.push(``, `Terima kasih. Wassalamu'alaikum Wr. Wb.`);

    const encodedText = encodeURIComponent(lines.join("\n"));
    const targetNumber = EVENT_CONFIG.organizer.whatsappNumber;
    const whatsappUrl = targetNumber
      ? `https://wa.me/${targetNumber}?text=${encodedText}`
      : `https://wa.me/?text=${encodedText}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="rsvp"
      className="relative py-16 sm:py-20 px-4 islamic-pattern-emerald text-ivory-50"
    >
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 bg-emerald-950/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold-200">
            <MessageCircle className="w-3.5 h-3.5 text-gold-300" />
            Konfirmasi Kehadiran
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold gold-shimmer-text">
            Buku Tamu &amp; RSVP
          </h2>
          <p className="mt-2 text-sm sm:text-base text-ivory-100/80">
            Mohon kesediaan Bapak/Ibu/Saudara/i untuk mengonfirmasi kehadiran melalui WhatsApp panitia.
          </p>
          <div className="mt-3 flex justify-center text-gold-400">
            <ArabesqueDividerSvg className="w-48 h-6" />
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mt-8 rounded-3xl border border-gold-400/40 bg-emerald-950/80 backdrop-blur-md p-6 sm:p-8 shadow-luxury space-y-5"
        >
          {/* Guest Name */}
          <div>
            <label
              htmlFor="rsvp-name"
              className="block text-xs font-bold uppercase tracking-wider text-gold-200 mb-2"
            >
              Nama Lengkap Tamu
            </label>
            <input
              id="rsvp-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Bapak Ahmad Fauzi"
              className="w-full rounded-2xl border border-gold-400/35 bg-emerald-900/60 px-4 py-3 text-sm sm:text-base text-ivory-50 placeholder:text-ivory-100/40 focus:border-gold-300 focus:outline-none focus:ring-2 focus:ring-gold-400/40 transition-all"
            />
          </div>

          {/* Attendance Toggle */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-gold-200 mb-2">
              Status Kehadiran
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAttendance("Hadir")}
                className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  attendance === "Hadir"
                    ? "border-gold-300 bg-gradient-to-r from-gold-500 to-gold-400 text-emerald-950 shadow-goldGlow"
                    : "border-gold-400/25 bg-emerald-900/40 text-ivory-100/80 hover:border-gold-300/50"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                Insya Allah Hadir
              </button>

              <button
                type="button"
                onClick={() => setAttendance("Tidak Hadir")}
                className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  attendance === "Tidak Hadir"
                    ? "border-gold-300 bg-ivory-100 text-emerald-950 shadow-sm"
                    : "border-gold-400/25 bg-emerald-900/40 text-ivory-100/80 hover:border-gold-300/50"
                }`}
              >
                <XCircle className="w-4 h-4" />
                Berhalangan Hadir
              </button>
            </div>
          </div>

          {/* Guest Count */}
          {attendance === "Hadir" && (
            <div>
              <label
                htmlFor="rsvp-count"
                className="block text-xs font-bold uppercase tracking-wider text-gold-200 mb-2"
              >
                Jumlah Orang yang Hadir
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-gold-300 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="rsvp-count"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full rounded-2xl border border-gold-400/35 bg-emerald-900/60 pl-11 pr-4 py-3 text-sm sm:text-base text-ivory-50 focus:border-gold-300 focus:outline-none focus:ring-2 focus:ring-gold-400/40 transition-all"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num} className="bg-emerald-950 text-ivory-50">
                      {num} Orang
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Optional Note */}
          <div>
            <label
              htmlFor="rsvp-note"
              className="block text-xs font-bold uppercase tracking-wider text-gold-200 mb-2"
            >
              Doa atau Pesan Singkat (Opsional)
            </label>
            <textarea
              id="rsvp-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Semoga acara berjalan lancar dan penuh keberkahan..."
              className="w-full rounded-2xl border border-gold-400/35 bg-emerald-900/60 px-4 py-3 text-sm sm:text-base text-ivory-50 placeholder:text-ivory-100/40 focus:border-gold-300 focus:outline-none focus:ring-2 focus:ring-gold-400/40 transition-all resize-none"
            />
          </div>

          {errorMsg && (
            <p className="rounded-xl border border-red-400/40 bg-red-950/60 px-4 py-2.5 text-xs text-red-200">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 px-8 py-4 text-sm sm:text-base font-bold text-emerald-950 shadow-goldGlow transition-all duration-200 hover:scale-[1.01] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200 active:scale-[0.99]"
          >
            <MessageCircle className="w-5 h-5" />
            Konfirmasi Kehadiran via WhatsApp
          </button>

          {!EVENT_CONFIG.organizer.whatsappNumber && (
            <p className="text-center text-xs text-gold-200/75">
              Pesan WhatsApp akan terbuka otomatis dan dapat langsung Anda kirimkan ke kontak panitia.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
