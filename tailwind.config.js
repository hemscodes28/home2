/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'int-red': '#7A0C0C',
        'int-glow': '#FF2E2E',
        'int-black': '#050505',
        'int-charcoal': '#1A1A1A',
        'int-navy': '#071233',
        'int-teal': '#0E5B5B',
        'int-mustard': '#C49A3B'
      },
      fontFamily: {
        'heading': ['Cinzel', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}




