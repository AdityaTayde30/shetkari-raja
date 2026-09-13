/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fci: {
          green: {
            DEFAULT: '#0F623D',
            dark: '#0A4A2D',
            light: '#1B7F51',
            active: '#278354',
            surface: '#EBF4F0',
            tableHeader: '#CFE6D8',
            tableHover: '#F2F8F4',
          },
          orange: {
            DEFAULT: '#E75B26',
            hover: '#D34D1A',
            light: '#FDF0EA',
          },
          gray: {
            bg: '#F5F7F6',
            border: '#D1D5DB',
            muted: '#6B7280',
          }
        }
      },
      fontFamily: {
        sans: ['Roboto', 'system-ui', '-apple-system', 'Segoe UI', 'Arial', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
