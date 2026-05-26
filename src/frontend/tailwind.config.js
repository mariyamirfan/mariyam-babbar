import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.05)",
        "glass-sm": "0 4px 12px oklch(0 0 0 / 0.08)",
        "glass-md": "0 8px 24px oklch(0 0 0 / 0.12)",
        "glass-lg": "0 16px 48px oklch(0 0 0 / 0.16)",
        "glow-orange": "0 0 24px oklch(0.55 0.22 40 / 0.3)",
        "elevated": "0 20px 60px oklch(0 0 0 / 0.18)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { transform: "translateY(16px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "scrollBounce": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(4px)" },
        },
        "spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "float-magnetic": {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "25%": { transform: "translateY(-10px) translateX(4px)" },
          "50%": { transform: "translateY(-6px) translateX(-4px)" },
          "75%": { transform: "translateY(-12px) translateX(2px)" },
        },
        "orbit": {
          "0%": { transform: "rotate(0deg) translateX(60px) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(60px) rotate(-360deg)" },
        },
        "orbit-reverse": {
          "0%": { transform: "rotate(0deg) translateX(80px) rotate(0deg)" },
          "100%": { transform: "rotate(-360deg) translateX(80px) rotate(360deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px oklch(0.58 0.24 40 / 0.3), 0 0 40px oklch(0.58 0.24 40 / 0.15)" },
          "50%": { boxShadow: "0 0 40px oklch(0.58 0.24 40 / 0.6), 0 0 80px oklch(0.58 0.24 40 / 0.3)" },
        },
        "zoom-hover": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
        "gradient-shift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "text-shimmer": {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        "floating-orb": {
          "0%, 100%": { transform: "translateY(0px) scale(1)", opacity: "0.4" },
          "33%": { transform: "translateY(-20px) scale(1.05)", opacity: "0.6" },
          "66%": { transform: "translateY(-8px) scale(0.95)", opacity: "0.5" },
        },
        "ring-spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "ring-spin-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        "particle-float": {
          "0%": { transform: "translateY(0px) scale(1)", opacity: "0" },
          "20%": { opacity: "1" },
          "80%": { opacity: "1" },
          "100%": { transform: "translateY(-60px) scale(0.5)", opacity: "0" },
        },
        "gradient-border": {
          "0%, 100%": { borderColor: "oklch(0.62 0.25 42 / 0.5)" },
          "50%": { borderColor: "oklch(0.72 0.20 50 / 0.9)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.6s ease-out",
        "slide-up": "slide-up 0.7s ease-out",
        "float": "float 3s ease-in-out infinite",
        "shimmer": "shimmer 2s ease-in-out infinite",
        "scroll-bounce": "scrollBounce 1.8s ease-in-out infinite",
        "float-magnetic": "float-magnetic 6s ease-in-out infinite",
        "orbit": "orbit 8s linear infinite",
        "orbit-reverse": "orbit-reverse 12s linear infinite",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
        "zoom-hover": "zoom-hover 4s ease-in-out infinite",
        "gradient-shift": "gradient-shift 6s ease infinite",
        "text-shimmer": "text-shimmer 3s ease-in-out infinite",
        "floating-orb": "floating-orb 8s ease-in-out infinite",
        "ring-spin-slow": "ring-spin-slow 4s linear infinite",
        "ring-spin-reverse": "ring-spin-reverse 6s linear infinite",
        "particle-float": "particle-float 4s ease-out infinite",
        "gradient-border": "gradient-border 3s ease-in-out infinite",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
