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
        night: "rgb(var(--rgb-night) / <alpha-value>)",
        ink: "rgb(var(--rgb-ink) / <alpha-value>)",
        "ink-dim": "var(--color-ink-dim)",
        "ink-faint": "var(--color-ink-faint)",
        line: "var(--color-line)",
        glass: "var(--color-glass)",
        accent: "rgb(var(--rgb-accent) / <alpha-value>)",
        "accent-2": "rgb(var(--rgb-accent-2) / <alpha-value>)",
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
