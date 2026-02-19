/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dance: {
          primary: '#FF6B9D',
          secondary: '#6B9DFF',
          accent: '#FFD93D',
          dark: '#1a1a2e',
        }
      }
    },
  },
  plugins: [],
};