import type { Config } from "tailwindcss";

// Every color, radius, shadow and duration below reads from CSS variables
// defined in src/styles/tokens.css. Tailwind classes (bg-surface, text-fg,
// rounded-md, shadow-card...) become the single vocabulary components use —
// no component ever hardcodes a hex value or a px number.
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        "bg-secondary": "var(--color-bg-secondary)",
        surface: "var(--color-surface)",
        "surface-raised": "var(--color-surface-raised)",
        border: "var(--color-border)",
        "border-strong": "var(--color-border-strong)",
        fg: "var(--color-fg)",
        "fg-secondary": "var(--color-fg-secondary)",
        "fg-muted": "var(--color-fg-muted)",
        signal: {
          DEFAULT: "var(--color-signal)",
          fg: "var(--color-signal-fg)",
          muted: "var(--color-signal-muted)",
        },
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        error: "var(--color-error)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        display: ["var(--text-display)", { lineHeight: "var(--leading-display)", letterSpacing: "-0.02em" }],
        h1: ["var(--text-h1)", { lineHeight: "var(--leading-tight)", letterSpacing: "-0.015em" }],
        h2: ["var(--text-h2)", { lineHeight: "var(--leading-tight)", letterSpacing: "-0.01em" }],
        h3: ["var(--text-h3)", { lineHeight: "var(--leading-snug)" }],
        body: ["var(--text-body)", { lineHeight: "var(--leading-relaxed)" }],
        "body-sm": ["var(--text-body-sm)", { lineHeight: "var(--leading-relaxed)" }],
        caption: ["var(--text-caption)", { lineHeight: "var(--leading-normal)" }],
      },
      spacing: {
        1: "var(--space-1)",
        2: "var(--space-2)",
        3: "var(--space-3)",
        4: "var(--space-4)",
        5: "var(--space-5)",
        6: "var(--space-6)",
        8: "var(--space-8)",
        12: "var(--space-12)",
        16: "var(--space-16)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        full: "var(--radius-full)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        panel: "var(--shadow-panel)",
        glow: "var(--shadow-glow)",
      },
      transitionDuration: {
        micro: "var(--duration-micro)",
        base: "var(--duration-base)",
        slow: "var(--duration-slow)",
        execution: "var(--duration-execution)",
      },
      zIndex: {
        base: "var(--z-base)",
        dropdown: "var(--z-dropdown)",
        nav: "var(--z-nav)",
        overlay: "var(--z-overlay)",
        modal: "var(--z-modal)",
        toast: "var(--z-toast)",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
    },
  },
  plugins: [],
} satisfies Config;
