import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#0a0a0b",
        ink: "#f4f1ea",
        "ink-dim": "rgba(244, 241, 234, 0.72)",
        "ink-faint": "rgba(244, 241, 234, 0.45)",
        line: "rgba(244, 241, 234, 0.16)",
        glass: "rgba(12, 12, 14, 0.55)",
        accent: "#d4ff4f",
        "accent-2": "#ff8a5b",
      },
      fontFamily: {
        display: ["var(--font-display)", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
