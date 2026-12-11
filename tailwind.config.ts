import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50: "#ecfdf3", 100: "#d1fadf", 500: "#12a150", 600: "#0e8a43", 700: "#0b6e36", 900: "#073d1f" },
        sun: { 400: "#fbbf24", 500: "#f59e0b" },
        ink: "#10231a",
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
