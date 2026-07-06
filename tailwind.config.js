/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#006D77',
        primaryDark: '#00555C',
        secondary: '#2F9ED9',
      }
    },
  },
  plugins: [],
}