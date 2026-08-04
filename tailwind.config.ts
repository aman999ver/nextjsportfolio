import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0B0F19",
          surface: "#111827",
          raised: "#161D2E",
          light: "#F7F8FB",
          lightSurface: "#FFFFFF",
        },
        accent: {
          blue: "#3B82F6",
          violet: "#8B5CF6",
          success: "#10B981",
        },
        text: {
          primary: "#F9FAFB",
          secondary: "#9CA3AF",
          primaryLight: "#0B0F19",
          secondaryLight: "#4B5563",
        },
        line: {
          DEFAULT: "rgba(249, 250, 251, 0.08)",
          light: "rgba(11, 15, 25, 0.08)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(249,250,251,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,250,251,0.05) 1px, transparent 1px)",
        "grid-light": "linear-gradient(rgba(11,15,25,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(11,15,25,0.06) 1px, transparent 1px)",
        "radial-glow": "radial-gradient(circle at 50% 0%, rgba(59,130,246,0.15), transparent 60%)",
      },
      borderRadius: {
        card: "20px",
        pill: "999px",
      },
      keyframes: {
        "pulse-node": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-node": "pulse-node 2.4s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        "fade-up": "fade-up 0.6s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
