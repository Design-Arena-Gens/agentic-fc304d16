import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f4f7ff",
          100: "#e6edff",
          200: "#c8d6ff",
          300: "#9eb5ff",
          400: "#6d8cff",
          500: "#4467ff",
          600: "#2d4cec",
          700: "#243dba",
          800: "#1f3391",
          900: "#1d2f73"
        }
      }
    }
  },
  plugins: []
};

export default config;
