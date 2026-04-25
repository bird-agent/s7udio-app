import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        surface: "#0E0E10",
        line: "rgba(255,255,255,0.08)",
        ink: "#FFFFFF",
        muted: "rgba(255,255,255,0.55)",
        accent: "#1F5BFF", // azul vibrante do botão ativo
      },
      fontFamily: {
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
