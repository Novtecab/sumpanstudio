/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#fd2601', // Vibrant orange accent
        'brand-dark': '#000000',   // True Black for maximum contrast
        'brand-grey': '#111111',   // Deep grey for secondary backgrounds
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
