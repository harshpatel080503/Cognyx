/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          main: "#090D12",
          secondary: "#0D131B",
          panel: "#121B25",
          elevated: "#182331",
          card: "#111822",
        },
        border: {
          subtle: "#1B2633",
          DEFAULT: "#253242",
          active: "#00D5E8",
        },
        brand: {
          cyan: "#00D5E8",
          blue: "#648CFF",
        },
        trading: {
          buy: "#26C98A",
          sell: "#F05265",
          hold: "#E5B454",
        },
        accent: {
          cyan: "#00D5E8",
          blue: "#648CFF",
          purple: "#A855F7",
        }
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["IBM Plex Mono", "JetBrains Mono", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px -5px rgba(0, 213, 232, 0.35)',
        'glow-blue': '0 0 20px -5px rgba(100, 140, 255, 0.35)',
        'glow-buy': '0 0 20px -5px rgba(38, 201, 138, 0.35)',
        'glow-sell': '0 0 20px -5px rgba(240, 82, 101, 0.35)',
      }
    },
  },
  plugins: [],
}
