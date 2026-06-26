import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10141f",
        mint: "#8be0c2",
        coral: "#ff7a6b",
        saffron: "#ffc857",
        ocean: "#4f8cff"
      },
      boxShadow: {
        premium: "0 22px 60px rgba(16, 20, 31, 0.14)"
      }
    }
  },
  plugins: []
} satisfies Config;
