import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#34483D",
          deep: "#2A3A31",
          dark: "#1F2B25",
          darker: "#17211C",
          mist: "#4A5F53",
        },
        ink: { DEFAULT: "#171717", soft: "#3A3A3A", muted: "#6B6B6B" },
        ivory: { DEFAULT: "#F8F7F2", warm: "#F2EFE6", deep: "#EAE6D9", border: "#DDD8C9" },
        sage: { DEFAULT: "#89998A", light: "#B9C4BA", mist: "#DCE2DC" },
        sand: "#E5DFD2",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Segoe UI", "sans-serif"],
        arabic: ["var(--font-arabic)", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 24px 70px -18px rgba(23,23,23,0.35)",
        card: "0 12px 44px -14px rgba(23,23,23,0.22)",
        soft: "0 4px 24px rgba(23,23,23,0.08)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.06)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        shimmer: "shimmer 1.6s linear infinite",
        "float-slow": "float-slow 7s ease-in-out infinite",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        // Landscape tablets with short viewports (e.g. G-Table T13, 1280x800):
        // compact vertical rhythm so screens fit the available height.
        // Defined last so it wins over sm/lg/xl at equal specificity.
        "short-land": { raw: "(min-width: 1024px) and (max-height: 900px)" },
      },
    },
  },
  plugins: [],
};
export default config;
