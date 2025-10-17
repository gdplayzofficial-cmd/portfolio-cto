import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";
import typography from "@tailwindcss/typography";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        mono: ["var(--font-mono)", ...fontFamily.mono],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          soft: "hsla(var(--accent-soft))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        glass: "hsla(var(--glass))",
        brand: {
          violeta: "hsl(var(--brand-violeta))",
          teal: "hsl(var(--brand-teal))",
          amber: "hsl(var(--brand-amber))",
        },
      },
      boxShadow: {
        sm: "0 8px 24px -12px rgba(15, 23, 42, 0.15)",
        DEFAULT: "0 18px 42px -20px rgba(11, 15, 25, 0.32)",
        soft: "0 24px 45px -25px rgba(15, 23, 42, 0.4)",
        neo: "0 12px 24px rgba(12, 18, 32, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        glow: "0 0 26px rgba(108, 92, 231, 0.4)",
      },
      backdropBlur: {
        xs: "2px",
        md: "18px",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      backgroundImage: {
        "ambient-gradient": "radial-gradient(120% 120% at 15% 20%, rgba(108, 92, 231, 0.48), transparent 60%), radial-gradient(90% 100% at 85% 15%, rgba(0, 194, 168, 0.35), transparent 70%), radial-gradient(120% 80% at 50% 85%, rgba(255, 184, 107, 0.32), transparent 60%)",
      },
      keyframes: {
        float: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
          "100%": { transform: "translateY(0px)" },
        },
        pulse: {
          "0%": { opacity: 0.4 },
          "50%": { opacity: 1 },
          "100%": { opacity: 0.4 },
        },
        "aurora-move": {
          "0%": { transform: "translate3d(-10%, -5%, 0) scale(1)" },
          "50%": { transform: "translate3d(10%, 10%, 0) scale(1.05)" },
          "100%": { transform: "translate3d(-10%, -5%, 0) scale(1)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulse: "pulse 8s ease-in-out infinite",
        aurora: "aurora-move 14s ease-in-out infinite",
      },
      blur: {
        glass: "20px",
      },
      transitionDuration: {
        250: "250ms",
      },
    },
  },
  plugins: [typography, tailwindcssAnimate],
};

export default config;
