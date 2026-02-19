/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#fd2601', // Keeping the vibrant orange as accent
        'brand-dark': '#0a0a0a',   // Deep black for background
        'brand-grey': '#1f1f1f',   // Dark grey for secondary backgrounds
        'brand-light': '#f5f5f5',  // Off-white for text/accents
        'brand-white': '#ffffff',  // Pure white
      },
      fontFamily: {
        'anton': ['Anton', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
