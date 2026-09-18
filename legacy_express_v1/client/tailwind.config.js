/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        farmer: {
          50: '#f2f9f0',
          100: '#e1f2dc',
          200: '#c5e6bd',
          300: '#9cd390',
          400: '#6eb960',
          500: '#489b3a',
          600: '#367d2c',
          700: '#2c6324',
          800: '#264f20',
          900: '#20421c',
          950: '#0d240a'
        },
        mandi: {
          50: '#fef8ee',
          100: '#fdefd6',
          200: '#fcdbac',
          300: '#f9c077',
          400: '#f69d3f',
          500: '#f3801a',
          600: '#e46510',
          700: '#bd4c10',
          800: '#963c14',
          900: '#7a3414',
          950: '#421706'
        }
      }
    },
  },
  plugins: [],
}
