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
        brand: {
          orange: "#F59E0B", // Logo Primary
          charcoal: "#1F2937", // Logo Secondary
          teal: "#0D9488", // Virtual Accent
          cream: "#F9FAFB", // Background
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        heading: ['var(--font-sora)'],
      },
    },
  },
  plugins: [],
};
export default config;