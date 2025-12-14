/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-chocolate': '#4A3728',
        'warm-taupe': '#A68B77',
        'muted-gold': '#C9A961',
        'cream-sand': '#F5F2EE',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

