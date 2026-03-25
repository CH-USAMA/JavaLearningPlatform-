/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0D0E15',
          surface: '#1A1C28',
          border: '#2C2F40',
        },
        primary: {
          light: '#8B5CF6',
          DEFAULT: '#6D28D9',
          dark: '#5B21B6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"Fira Code"', 'Consolas', 'monospace'],
      }
    },
  },
  plugins: [],
}
