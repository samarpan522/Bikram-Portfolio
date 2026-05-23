/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      colors: {
        /* =========================
           BRAND COLORS
        ========================= */
        brand: {
          DEFAULT: "#EF4444",

          50: "#FEF2F2",
          100: "#FEE2E2",
          200: "#FECACA",
          300: "#FCA5A5",
          400: "#F87171",
          500: "#EF4444",
          600: "#DC2626",
          700: "#B91C1C",
          800: "#991B1B",
          900: "#7F1D1D",

          dark: "#B91C1C",
          light: "#FEF2F2",
        },

        /* =========================
           WHITE PREMIUM SURFACE
        ========================= */
        surface: {
          DEFAULT: "#FFFFFF",
          raised: "#FAFAFA",
          muted: "#F5F5F5",
          glass: "rgba(255,255,255,0.72)",
        },

        /* =========================
           NEUTRAL COLORS
        ========================= */
        neutral: {
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#E5E5E5",
          300: "#D4D4D4",
          400: "#A3A3A3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },

        /* =========================
           TEXT COLORS
        ========================= */
        text: {
          primary: "#111111",
          secondary: "#404040",
          muted: "#737373",
          faint: "#A3A3A3",
        },
      },

      /* =========================
         TYPOGRAPHY
      ========================= */
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },

      /* =========================
         BORDER COLORS
      ========================= */
      borderColor: {
        DEFAULT: "rgba(0,0,0,0.08)",
        brand: "rgba(239,68,68,0.18)",
        glass: "rgba(0,0,0,0.06)",
      },

      /* =========================
         SHADOWS
      ========================= */
      boxShadow: {
        glass:
          "0 8px 30px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",

        "glass-hover":
          "0 16px 45px rgba(0,0,0,0.10), 0 0 25px rgba(239,68,68,0.08)",

        "brand-glow":
          "0 0 25px rgba(239,68,68,0.20)",

        soft:
          "0 10px 30px rgba(0,0,0,0.05)",

        premium:
          "0 20px 60px rgba(0,0,0,0.08)",
      },

      /* =========================
         BACKDROP BLUR
      ========================= */
      backdropBlur: {
        xs: "2px",
      },

      /* =========================
         BORDER RADIUS
      ========================= */
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },

      /* =========================
         ANIMATIONS
      ========================= */
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-in": "slideIn 0.5s ease forwards",
        "scale-in": "scaleIn 0.35s ease forwards",
        glow: "glow 2s ease-in-out infinite alternate",
        float: "float 6s ease-in-out infinite",
      },

      /* =========================
         KEYFRAMES
      ========================= */
      keyframes: {
        fadeUp: {
          "0%": {
            opacity: 0,
            transform: "translateY(20px)",
          },
          "100%": {
            opacity: 1,
            transform: "translateY(0)",
          },
        },

        fadeIn: {
          "0%": {
            opacity: 0,
          },
          "100%": {
            opacity: 1,
          },
        },

        slideIn: {
          "0%": {
            opacity: 0,
            transform: "translateX(-20px)",
          },
          "100%": {
            opacity: 1,
            transform: "translateX(0)",
          },
        },

        scaleIn: {
          "0%": {
            opacity: 0,
            transform: "scale(0.96)",
          },
          "100%": {
            opacity: 1,
            transform: "scale(1)",
          },
        },

        glow: {
          "0%": {
            boxShadow:
              "0 0 5px rgba(239,68,68,0.2)",
          },
          "100%": {
            boxShadow:
              "0 0 24px rgba(239,68,68,0.4)",
          },
        },

        float: {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-8px)",
          },
        },
      },
    },
  },

  plugins: [],
};