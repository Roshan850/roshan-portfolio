/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#0a0e1a',
        surface: '#0f1629',
        card: '#131d35',
        border: '#1e2d4a',
        teal: { DEFAULT: '#00d4c8', dark: '#00a8a0', light: '#00f5e8' },
        muted: '#6b8caa',
        accent: '#ff6b6b',
      },
      fontFamily: {
        head: ['Syne', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};