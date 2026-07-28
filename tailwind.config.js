/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Instrument Serif'", "ui-serif", "Georgia", "serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      colors: {
        base: "rgb(var(--c-base) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        "surface-2": "rgb(var(--c-surface-2) / <alpha-value>)",
        "surface-3": "rgb(var(--c-surface-3) / <alpha-value>)",
        border: "rgb(var(--c-border) / <alpha-value>)",
        "border-soft": "rgb(var(--c-border-soft) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        "ink-soft": "rgb(var(--c-ink-soft) / <alpha-value>)",
        "ink-faint": "rgb(var(--c-ink-faint) / <alpha-value>)",
        iris: {
          DEFAULT: "rgb(var(--c-iris) / <alpha-value>)",
          soft: "rgb(var(--c-iris-soft) / <alpha-value>)",
          dim: "rgb(var(--c-iris-dim) / <alpha-value>)",
        },
        gold: {
          DEFAULT: "rgb(var(--c-gold) / <alpha-value>)",
          soft: "rgb(var(--c-gold-soft) / <alpha-value>)",
        },
        success: "rgb(var(--c-success) / <alpha-value>)",
        warning: "rgb(var(--c-warning) / <alpha-value>)",
        danger: "rgb(var(--c-danger) / <alpha-value>)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(0,0,0,0.24), 0 8px 24px -8px rgba(0,0,0,0.35)",
        "soft-lg": "0 4px 12px rgba(0,0,0,0.28), 0 24px 48px -16px rgba(0,0,0,0.45)",
        glow: "0 0 0 1px rgba(91,95,239,0.35), 0 0 32px -4px rgba(91,95,239,0.45)",
        "glow-gold": "0 0 0 1px rgba(232,176,75,0.35), 0 0 32px -4px rgba(232,176,75,0.4)",
      },
      keyframes: {
        "iris-open": {
          "0%": { clipPath: "circle(0% at 50% 50%)" },
          "100%": { clipPath: "circle(75% at 50% 50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(91,95,239,0.5)" },
          "100%": { boxShadow: "0 0 0 12px rgba(91,95,239,0)" },
        },
      },
      animation: {
        "iris-open": "iris-open 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        shimmer: "shimmer 2s infinite linear",
        "fade-up": "fade-up 0.45s cubic-bezier(0.16,1,0.3,1) forwards",
        "pulse-ring": "pulse-ring 1.6s cubic-bezier(0.4,0,0.6,1) infinite",
      },
    },
  },
  plugins: [],
};
