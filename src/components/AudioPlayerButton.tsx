"use client";

import React from "react";
import { Pause, Play, Volume2 } from "lucide-react";

interface AudioPlayerButtonProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function AudioPlayerButton({
  isPlaying,
  onToggle,
}: AudioPlayerButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
      title={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
      className="fixed bottom-20 right-3 md:bottom-6 md:right-6 z-40 inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-emerald-950/90 px-3.5 py-2.5 text-xs font-semibold text-gold-100 shadow-luxury backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-emerald-950 ${
          isPlaying ? "animate-pulse" : ""
        }`}
      >
        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
      </span>
      <span className="hidden sm:inline-flex items-center gap-1">
        <Volume2 className="w-3.5 h-3.5 text-gold-300" />
        {isPlaying ? "Musik Aktif" : "Putar Musik"}
      </span>
    </button>
  );
}
