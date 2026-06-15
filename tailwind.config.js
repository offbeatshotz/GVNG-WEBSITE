/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        'bebas': ['Bebas Neue', 'sans-serif'],
        'roboto-mono': ['Roboto Mono', 'monospace'],
      },
      colors: {
        'brand-dark': '#1a1a1a',
        'brand-light': '#f0f0f0',
        'brand-yellow': '#FFD700',
      }
    },
  },
  plugins: [],
};
