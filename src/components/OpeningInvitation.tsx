"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen, Sparkles } from "lucide-react";
import { EVENT_CONFIG } from "@/config/eventConfig";
import {
  ArabesqueDividerSvg,
  CrescentMoonSvg,
  HangingLanternSvg,
  IslamicMandalaSvg,
  MosqueSilhouetteSvg,
} from "@/components/ornaments/IslamicOrnaments";

interface OpeningInvitationProps {
  isOpen: boolean;
  guestName: string | null;
  onOpen: () => void;
}

export function OpeningInvitation({
  isOpen,
  guestName,
  onOpen,
}: OpeningInvitationProps) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -32, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden islamic-pattern-emerald text-ivory-50 px-5"
        >
          {/* Ambient Mandala */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15 text-gold-400">
            <IslamicMandalaSvg className="w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] animate-[spin_90s_linear_infinite]" />
          </div>

          {/* Hanging Lanterns Left & Right */}
          <div className="pointer-events-none absolute top-0 left-3 sm:left-12 flex gap-2 sm:gap-5">
            <HangingLanternSvg className="w-11 h-28 sm:w-14 sm:h-36" cordHeight={34} swayDuration={4.8} />
            <HangingLanternSvg
              className="w-9 h-24 sm:w-12 sm:h-28 hidden sm:block"
              cordHeight={24}
              swayDuration={5.4}
              swayDelay={0.6}
            />
          </div>
          <div className="pointer-events-none absolute top-0 right-3 sm:right-12 flex gap-2 sm:gap-5">
            <HangingLanternSvg
              className="w-9 h-24 sm:w-12 sm:h-28 hidden sm:block"
              cordHeight={24}
              swayDuration={5.2}
              swayDelay={0.4}
            />
            <HangingLanternSvg className="w-11 h-28 sm:w-14 sm:h-36" cordHeight={36} swayDuration={4.5} swayDelay={0.9} />
          </div>

          {/* Mosque Silhouette Footer */}
          <div className="pointer-events-none absolute bottom-0 inset-x-0 text-emerald-950/65">
            <MosqueSilhouetteSvg className="w-full h-24 sm:h-36 object-cover" />
          </div>

          {/* Center Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-gold-400/35 bg-emerald-950/65 backdrop-blur-md px-6 py-8 sm:px-9 sm:py-10 text-center shadow-luxury"
          >
            {/* Crescent Moon */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mb-3 flex justify-center"
            >
              <CrescentMoonSvg className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-[0_0_16px_rgba(212,175,55,0.45)]" />
            </motion.div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-emerald-900/70 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-200">
              <Sparkles className="w-3 h-3 text-gold-300" />
              Anda Diundang
            </span>

            <p className="mt-4 font-arabic text-base sm:text-lg tracking-wide text-gold-200/90">
              {EVENT_CONFIG.subtitle}
            </p>

            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold leading-tight gold-shimmer-text">
              Isra Mi&apos;raj
              <span className="block text-xl sm:text-2xl mt-1 text-gold-100">
                {EVENT_CONFIG.hijriShort}
              </span>
            </h1>

            <div className="my-4 flex justify-center text-gold-400">
              <ArabesqueDividerSvg className="w-48 h-6" />
            </div>

            {guestName ? (
              <div className="mb-6 rounded-2xl border border-gold-400/25 bg-emerald-900/50 px-4 py-3">
                <p className="text-xs uppercase tracking-widest text-gold-200/80">
                  Kepada Yth. Bapak/Ibu/Saudara/i
                </p>
                <p className="mt-1 text-lg font-semibold text-ivory-50">
                  {guestName}
                </p>
              </div>
            ) : (
              <p className="mb-6 text-sm text-ivory-100/85 leading-relaxed">
                {EVENT_CONFIG.dateDisplay} &bull; {EVENT_CONFIG.timeShort}
                <span className="block text-gold-200/90 mt-0.5">
                  {EVENT_CONFIG.location.shortTitle}
                </span>
              </p>
            )}

            <button
              type="button"
              onClick={onOpen}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 px-8 py-3.5 text-sm font-bold tracking-wide text-emerald-950 shadow-goldGlow transition-all duration-200 hover:scale-[1.02] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-200 active:scale-[0.98]"
            >
              <MailOpen className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
              Buka Undangan
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
