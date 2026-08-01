/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        forest: {
          50: '#eef7f3',
          100: '#d5ece1',
          200: '#a9d9c3',
          300: '#78c1a3',
          400: '#48a480',
          500: '#2c8465',
          600: '#1e6a51',
          700: '#175442',
          800: '#0f4c3a',
          900: '#0a2f24',
          950: '#061d16',
        },
        clay: {
          50: '#fdf1ef',
          100: '#fbdedb',
          200: '#f6b8b1',
          300: '#ef8d81',
          400: '#e86657',
          500: '#e63946',
          600: '#c92535',
          700: '#a51c2b',
          800: '#7d1622',
          900: '#5a1119',
        },
        sand: {
          50: '#fbfaf6',
          100: '#f6f3ea',
          200: '#ece5d3',
          300: '#dcd0b3',
        },
        ink: '#132621',
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(15, 76, 58, 0.25)',
        card: '0 2px 10px -2px rgba(19, 38, 33, 0.08)',
      },
      backgroundImage: {
        'ledger-lines':
          'repeating-linear-gradient(to bottom, transparent, transparent 27px, rgba(15,76,58,0.08) 28px)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.4s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}
