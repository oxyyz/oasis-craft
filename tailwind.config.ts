import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,ts,js}',
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#f5f0e8',
        'cream-dark': '#ede8de',
        terracotta: {
          DEFAULT: '#c8693a',
          dark: '#a85530',
          light: '#e8845a',
        },
        oasis: {
          teal: '#5d7a7a',
          border: '#e0d8cc',
          muted: '#9b8f84',
          card: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', 'sans-serif'],
        display: ['"Zen Maru Gothic"', '"Noto Sans JP"', 'sans-serif'],
      },
      backgroundImage: {
        'dots-pattern': 'radial-gradient(circle, #c8693a22 1px, transparent 1px)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
} satisfies Config
