"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  Home,
  Image as ImageIcon,
  MapPin,
  Menu,
  MessageCircle,
  Mic2,
  Timer,
  BookOpenText,
  X,
} from "lucide-react";

const PRIMARY_LINKS = [
  { href: "#beranda", label: "Beranda", icon: Home },
  { href: "#pengisi-acara", label: "Pengisi", icon: Mic2 },
  { href: "#detail-acara", label: "Acara", icon: CalendarDays },
  { href: "#rsvp", label: "RSVP", icon: MessageCircle },
];

const EXTRA_LINKS = [
  { href: "#countdown", label: "Hitung Mundur", icon: Timer },
  { href: "#tentang", label: "Tentang & Tema", icon: BookOpenText },
  { href: "#lokasi", label: "Peta Lokasi", icon: MapPin },
  { href: "#galeri", label: "Galeri Poster", icon: ImageIcon },
];

export function Navbar() {
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <>
      {/* Desktop Top Navigation */}
      <header className="hidden md:flex fixed top-4 inset-x-0 z-40 justify-center px-4 pointer-events-none">
        <nav
          aria-label="Navigasi utama"
          className="pointer-events-auto flex items-center gap-1 rounded-full border border-gold-400/35 bg-emerald-950/85 px-4 py-2 text-xs font-semibold text-ivory-50 shadow-luxury backdrop-blur-md"
        >
          {[...PRIMARY_LINKS, ...EXTRA_LINKS].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-ivory-100/90 transition-colors hover:bg-emerald-800/80 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Mobile Bottom Smart Navigation + Overflow "Lainnya" */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-40">
        <AnimatePresence>
          {moreOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="mb-2.5 rounded-2xl border border-gold-400/40 bg-emerald-950/95 p-2 shadow-luxury backdrop-blur-lg"
            >
              <div className="grid grid-cols-2 gap-1.5">
                {EXTRA_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-ivory-100 hover:bg-emerald-900 hover:text-gold-200 transition-colors"
                    >
                      <Icon className="w-4 h-4 text-gold-300 shrink-0" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <nav
          aria-label="Navigasi seluler"
          className="flex items-center justify-around rounded-2xl border border-gold-400/40 bg-emerald-950/95 px-2 py-2 shadow-luxury backdrop-blur-lg"
        >
          {PRIMARY_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMoreOpen(false)}
                className="flex flex-col items-center gap-1 rounded-xl px-3 py-1 text-[11px] font-medium text-ivory-100/90 transition-colors hover:text-gold-300"
              >
                <Icon className="w-4 h-4 text-gold-300" />
                <span>{item.label}</span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
            aria-label="Menu navigasi lainnya"
            className="flex flex-col items-center gap-1 rounded-xl px-3 py-1 text-[11px] font-medium text-gold-200 transition-colors hover:text-gold-100"
          >
            {moreOpen ? (
              <X className="w-4 h-4 text-gold-300" />
            ) : (
              <Menu className="w-4 h-4 text-gold-300" />
            )}
            <span>Lainnya</span>
          </button>
        </nav>
      </div>
    </>
  );
}
