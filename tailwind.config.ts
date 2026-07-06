import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        gold: { 300:"#fde68a", 400:"#fbbf24", 500:"#f59e0b", 600:"#d97706" },
        dark: { 900:"#080810", 800:"#0d0d1a", 700:"#111120", 600:"#16162a", 500:"#1e1e35" }
      },
      fontFamily: {
        inter: ["Inter","SF Pro Display","system-ui","sans-serif"],
        cairo: ["Cairo","system-ui","sans-serif"]
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite"
      },
      keyframes: {
        "glow-pulse": {
          "0%,100%": { boxShadow:"0 0 20px rgba(245,158,11,0.3)" },
          "50%": { boxShadow:"0 0 40px rgba(245,158,11,0.6)" }
        },
        float: {
          "0%,100%": { transform:"translateY(0px)" },
          "50%": { transform:"translateY(-10px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
