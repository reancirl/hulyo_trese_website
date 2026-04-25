import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep forest-ebony — warm, faintly green, never pure black.
        ink: {
          DEFAULT: "#0d1612",
          soft: "#16221c",
          muted: "#1f2c25",
          deep: "#080f0c",
        },
        // Warm ivory cream — taken from the logo's background tone.
        bone: {
          DEFAULT: "#f5efe1",
          soft: "#ebe2c8",
          warm: "#fbf6e9",
        },
        // Signature leaf green from the logo — the primary brand color.
        verde: {
          DEFAULT: "#739b48",
          soft: "#9ec072",
          bright: "#b6d68c",
          deep: "#4f7129",
          dark: "#2a3e1a",
          ink: "#162213",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        wider2: "0.18em",
        wider3: "0.3em",
        wider4: "0.42em",
      },
      backgroundImage: {
        "verde-rule":
          "linear-gradient(90deg, transparent, rgba(115,155,72,0.0) 0%, rgba(115,155,72,0.85) 50%, rgba(115,155,72,0.0) 100%)",
        "ink-vignette":
          "radial-gradient(ellipse at center, transparent 40%, rgba(8,15,12,0.6) 100%)",
      },
      boxShadow: {
        // Champagne renamed to verde — same "luxurious lift" silhouette,
        // tinted with the brand color so primary CTAs glow leaf-green.
        gilded: "0 18px 50px -22px rgba(115,155,72,0.55)",
        "gilded-sm": "0 10px 30px -14px rgba(115,155,72,0.55)",
        forest: "0 24px 60px -28px rgba(8,15,12,0.7)",
      },
      animation: {
        "fade-up": "fadeUp 800ms cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fadeIn 1200ms ease-out both",
        "slow-zoom": "slowZoom 14s ease-out both",
        marquee: "marquee 40s linear infinite",
        shine: "shine 6s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slowZoom: {
          "0%": { transform: "scale(1.05)" },
          "100%": { transform: "scale(1.15)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shine: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
