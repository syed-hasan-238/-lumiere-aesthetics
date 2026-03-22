import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "off-white": "#F5F0EB",
        "charcoal": "#1C1C1E",
        "rose-gold": "#C9956C",
        "rose-gold-light": "#E8C5A0",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "rose-glow": "radial-gradient(ellipse at center, rgba(201,149,108,0.15) 0%, transparent 70%)",
      },
    },
  },
  plugins: [],
};
export default config;
