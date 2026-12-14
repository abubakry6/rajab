import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          950: "#02261E",
          900: "#04392E",
          800: "#064E3B",
          700: "#096552",
          600: "#0D7D66",
          500: "#14997D",
        },
        gold: {
          50: "#FEFBF0",
          100: "#FCF3D1",
          200: "#F7E49E",
          300: "#F2D16B",
          400: "#E6BA45",
          500: "#D4AF37",
          600: "#B58D21",
          700: "#8F6B17",
        },
        ivory: {
          50: "#FFFFFF",
          100: "#FAF8F2",
          200: "#F3EFE4",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        arabic: ["var(--font-arabic)", "Georgia", "serif"],
      },
      boxShadow: {
        luxury: "0 20px 50px -15px rgba(2, 38, 30, 0.25)",
        goldGlow: "0 10px 30px -10px rgba(212, 175, 55, 0.4)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        floatSlow: "floatSlow 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
