/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        royal: { DEFAULT: '#6D28D9', dark: '#5B21B6', tint: '#F3EEFD' },
        rose: { DEFAULT: '#F472B6', deep: '#BE185D' },
        gold: { DEFAULT: '#D4AF37', deep: '#8A6D0B' },
        paper: '#FAF9F6',
        ink: '#1F2937',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
