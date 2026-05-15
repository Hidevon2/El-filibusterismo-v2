/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        sepia: '#704214',
        parchment: '#F5E6C8',
        'dark-academic': '#1a1a2e',
        'dark-accent': '#16213e',
        'gold-accent': '#C9A84C',
        'blood-red': '#8B0000',
        'faded-ink': '#2c2c3a',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        blink: { '50%': { borderColor: 'transparent' } },
      },
    },
  },
  plugins: [],
}
