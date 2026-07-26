/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base surfaces
        "bg-0": "#060818",
        "bg-1": "#0B0F2B",
        "bg-2": "#141A3D",
        "bg-3": "#1A2154",
        "surface": "#0F1330",
        "surface-hi": "#161B3E",
        "surface-app": "#F7F8FC",
        "border-soft": "rgba(150,175,255,0.14)",

        // Brand accents
        "brand-blue": "#4F7CFF",
        "brand-cyan": "#5CE1FF",
        "brand-violet": "#9B5CFF",

        // Text
        "text-hi": "#F5F7FF",
        "text-lo": "#8A93B8",
        "text-faint": "rgba(138,147,184,0.55)",

        // Status
        "risk-low": "#3DDC97",
        "risk-medium": "#F5B942",
        "risk-high": "#FF5C7A",
      },
      fontFamily: {
        display: ["'Manrope'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(79,124,255,0.35)",
        "glow-cyan": "0 0 24px rgba(92,225,255,0.45)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
}
