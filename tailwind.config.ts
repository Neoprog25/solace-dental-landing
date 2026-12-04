import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sea: { 50: "#effbf8", 100: "#d6f5ee", 200: "#ade9dc", 400: "#4fc4ad", 500: "#22a68f", 600: "#138a77", 700: "#0f6e60", 800: "#0d574d", 900: "#0b3f39" },
        sand: { 50: "#fbf8f3", 100: "#f5efe4", 200: "#e9dfcd" },
        night: "#0d1f1c",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
