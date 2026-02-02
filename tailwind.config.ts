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
        luxury: {
          // Updated theme: blue (#155d96), light blue (#c4f4ff),
          // aqua accent (#15c1d5, used sparingly), plus black/white.
          cream: "#ffffff",  // Main page background
          beige: "#c4f4ff",  // Soft section background
          brown: "#155d96",  // Primary text / headings (blue)
          olive: "#c4f4ff",  // Light blue tint for secondary areas
          gold: "#15c1d5",   // Accent (buttons/highlights) ~10% usage
          dark: "#000000",   // Strong contrast
        },
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        poppins: ['var(--font-poppins)', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'zoom-in': 'zoomIn 20s ease-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        zoomIn: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
