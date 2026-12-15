import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        "hero-eyebrow": "hsl(var(--hero-eyebrow))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        /* ------------------------------------------------------------------
           THEME-AWARE TOKENS (Dec 2026 light rebuild).

           The site is light by default, with navy "bands" for emphasis: any
           element with class `dark` re-scopes every variable below (see
           app/globals.css), so a component renders correctly on white or on
           navy without knowing which it is on. Never hard-code `white/…` or
           a navy hex for a border or fill - use these:

             ink      the overlay colour: navy on light, white in a band.
                      `border-ink/[0.08]` is a hairline on either.
             surface  card fills: near-white tints on light, the old navy
                      tints in a band (`bg-surface-100/40` etc).
             electric violet accent: #7C3AED on light (#A855F7 fails
                      contrast on white), #A855F7 in a band.
             sky      lavender partner for electric gradients.
             navy     the FIXED brand navy, for the few places that must be
                      navy whatever the theme (bands, share cards).
           ------------------------------------------------------------------ */
        ink: "rgb(var(--ink) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--surface) / <alpha-value>)",
          50: "rgb(var(--surface-50) / <alpha-value>)",
          100: "rgb(var(--surface-100) / <alpha-value>)",
          200: "rgb(var(--surface-200) / <alpha-value>)",
          300: "rgb(var(--surface-300) / <alpha-value>)",
          400: "rgb(var(--surface-400) / <alpha-value>)",
        },
        navy: {
          DEFAULT: "#070A1A",
          50: "#0C1428",
          100: "#121C36",
          200: "#1A2544",
          300: "#243054",
          400: "#324166",
        },
        electric: {
          DEFAULT: "rgb(var(--electric) / <alpha-value>)",
          dim: "rgb(var(--electric-dim) / <alpha-value>)",
          glow: "rgb(var(--electric-glow) / <alpha-value>)",
          hover: "rgb(var(--electric-hover) / <alpha-value>)",
        },
        sky: {
          DEFAULT: "rgb(var(--sky) / <alpha-value>)",
          soft: "rgb(var(--sky-soft) / <alpha-value>)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans:    ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono:    ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-archivo-black)", "Impact", "Arial Black", "ui-sans-serif", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(ellipse at top, rgb(var(--electric) / .10), transparent 60%)",
        "scan":
          "linear-gradient(180deg, rgb(var(--electric) / 0) 0%, rgb(var(--electric) / .04) 50%, rgb(var(--electric) / 0) 100%)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
export default config;
