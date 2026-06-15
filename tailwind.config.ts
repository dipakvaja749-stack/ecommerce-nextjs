// tailwind.config.js — add to your existing config
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
        },
      },
      boxShadow: {
        "brand-glow": "0 0 20px rgba(249,115,22,0.4)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
      },
    },
  },
};
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require("tailwind-scrollbar-hide"), // npm install tailwind-scrollbar-hide
  ],
};
export default config;