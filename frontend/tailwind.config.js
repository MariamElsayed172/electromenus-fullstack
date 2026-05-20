/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        arabic: ['"Cairo"', 'sans-serif'],
      },
      colors: {
        base: '#0f0e0d',
        card: '#1a1917',
        elevated: '#221f1c',
        accent: '#f59e0b',
        warm: '#fb923c',
        muted: '#9b8f7e',
        border: 'rgba(255,255,255,0.07)',
      },
      animation: {
        'fadeUp': 'fadeUp 0.5s ease both',
        'fadeIn': 'fadeIn 0.4s ease both',
        'shimmer': 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
