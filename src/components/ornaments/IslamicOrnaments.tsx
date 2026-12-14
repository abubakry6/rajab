"use client";

import React from "react";
import { motion } from "framer-motion";

export function CrescentMoonSvg({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldMoon" x1="18" y1="12" x2="100" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDF3C4" />
          <stop offset="45%" stopColor="#E6BA45" />
          <stop offset="100%" stopColor="#B58D21" />
        </linearGradient>
      </defs>
      <path
        d="M66.5 16C42.2 18.8 24 39.4 24 64.2C24 91 45.8 112.8 72.6 112.8C86.6 112.8 99.2 106.8 108 97.2C97.8 101 86.2 101.4 75.4 96.4C56.8 87.8 48.6 65.8 57.2 47.2C61.6 37.6 69.8 30.8 79.4 27.6C75.2 21.8 71.1 17.8 66.5 16Z"
        fill="url(#goldMoon)"
      />
      <path
        d="M89 32L91.8 39.6L99.4 42.4L91.8 45.2L89 52.8L86.2 45.2L78.6 42.4L86.2 39.6L89 32Z"
        fill="#F7E49E"
      />
      <circle cx="96" cy="24" r="2.2" fill="#FDF3C4" opacity="0.85" />
    </svg>
  );
}

export function HangingLanternSvg({
  className = "w-12 h-32",
  cordHeight = 46,
  swayDuration = 4.6,
  swayDelay = 0,
}: {
  className?: string;
  cordHeight?: number;
  swayDuration?: number;
  swayDelay?: number;
}) {
  return (
    <motion.div
      initial={{ rotate: -2 }}
      animate={{ rotate: [2.2, -2.2, 2.2] }}
      transition={{
        duration: swayDuration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: swayDelay,
      }}
      style={{ transformOrigin: "top center" }}
      className={className}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="lanternGold" x1="20" y1="50" x2="60" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7E49E" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9A7418" />
          </linearGradient>
          <radialGradient id="lanternGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#FFF7D1" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#F2D16B" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Cord */}
        <line x1="40" y1="0" x2="40" y2={cordHeight} stroke="url(#lanternGold)" strokeWidth="1.6" />
        <circle cx="40" cy={cordHeight + 4} r="4" stroke="url(#lanternGold)" strokeWidth="1.6" />
        {/* Cap */}
        <path
          d={`M40 ${cordHeight + 8} C34 ${cordHeight + 16}, 24 ${cordHeight + 20}, 22 ${cordHeight + 28} H58 C56 ${cordHeight + 20}, 46 ${cordHeight + 16}, 40 ${cordHeight + 8} Z`}
          fill="url(#lanternGold)"
        />
        {/* Warm glow */}
        <circle cx="40" cy={cordHeight + 52} r="28" fill="url(#lanternGlow)" />
        {/* Lantern glass & frame */}
        <path
          d={`M22 ${cordHeight + 28} L16 ${cordHeight + 44} L22 ${cordHeight + 76} H58 L64 ${cordHeight + 44} L58 ${cordHeight + 28} Z`}
          fill="#FFF4C2"
          fillOpacity="0.28"
          stroke="url(#lanternGold)"
          strokeWidth="2"
        />
        {/* Inner lattice */}
        <path
          d={`M32 ${cordHeight + 28} V${cordHeight + 76} M48 ${cordHeight + 28} V${cordHeight + 76} M18 ${cordHeight + 46} H62`}
          stroke="url(#lanternGold)"
          strokeWidth="1.3"
        />
        {/* Inner flame */}
        <path
          d={`M40 ${cordHeight + 41} C43 ${cordHeight + 47}, 44 ${cordHeight + 53}, 40 ${cordHeight + 57} C36 ${cordHeight + 53}, 37 ${cordHeight + 47}, 40 ${cordHeight + 41} Z`}
          fill="#FFF8D6"
        />
        {/* Base */}
        <path
          d={`M24 ${cordHeight + 76} L32 ${cordHeight + 85} H48 L56 ${cordHeight + 76} Z`}
          fill="url(#lanternGold)"
        />
        <line
          x1="40"
          y1={cordHeight + 85}
          x2="40"
          y2={cordHeight + 96}
          stroke="url(#lanternGold)"
          strokeWidth="1.5"
        />
        <circle cx="40" cy={cordHeight + 98} r="2.5" fill="#F7E49E" />
      </svg>
    </motion.div>
  );
}

export function IslamicMandalaSvg({ className = "w-[480px] h-[480px]" }: { className?: string }) {
  const petals = Array.from({ length: 12 }, (_, idx) => idx * 30);
  const outerPetals = Array.from({ length: 24 }, (_, idx) => idx * 15);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="186" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="158" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="118" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="200" cy="200" r="78" stroke="currentColor" strokeWidth="0.8" />
      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 42 C214 74, 214 102, 200 132 C186 102, 186 74, 200 42 Z"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <rect
            x="170"
            y="170"
            width="60"
            height="60"
            transform="rotate(45 200 200)"
            stroke="currentColor"
            strokeWidth="0.7"
          />
        </g>
      ))}
      {outerPetals.map((angle) => (
        <g key={`o-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <circle cx="200" cy="24" r="4" stroke="currentColor" strokeWidth="0.8" />
        </g>
      ))}
    </svg>
  );
}

export function MosqueSilhouetteSvg({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 220V165H85V115L100 95L115 115V165H170V138C170 112 195 92 220 82C245 92 270 112 270 138V165H350V145H405V120C405 98 425 84 445 78C465 84 485 98 485 120V145H555V165H605V125C605 88 645 52 720 26C795 52 835 88 835 125V165H885V145H955V120C955 98 975 84 995 78C1015 84 1035 98 1035 120V145H1090V165H1170V138C1170 112 1195 92 1220 82C1245 92 1270 112 1270 138V165H1325V115L1340 95L1355 115V165H1440V220H0Z"
        fill="currentColor"
      />
      {/* Central dome finial */}
      <line x1="720" y1="8" x2="720" y2="28" stroke="currentColor" strokeWidth="3" />
      <circle cx="720" cy="14" r="4" fill="currentColor" />
      {/* Minaret spires */}
      <line x1="100" y1="76" x2="100" y2="96" stroke="currentColor" strokeWidth="2.5" />
      <line x1="1340" y1="76" x2="1340" y2="96" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function ArabesqueDividerSvg({ className = "w-56 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="8" y1="14" x2="94" y2="14" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
      <line x1="146" y1="14" x2="232" y2="14" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
      <path
        d="M120 3L126 11L134 14L126 17L120 25L114 17L106 14L114 11L120 3Z"
        fill="currentColor"
      />
      <circle cx="98" cy="14" r="2.5" fill="currentColor" opacity="0.8" />
      <circle cx="142" cy="14" r="2.5" fill="currentColor" opacity="0.8" />
    </svg>
  );
}
