/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'black-bg': '#0B0B0B',
        'gold': '#D4AF37',
        'gold-light': '#E6C85A',
        'gold-dark': '#B8860B',
      },
      backgroundColor: {
        'black-bg': '#0B0B0B',
      },
      textColor: {
        'gold': '#D4AF37',
      },
      borderColor: {
        'gold': '#D4AF37',
      },
      boxShadow: {
        'gold': '0 0 10px rgba(212, 175, 55, 0.5)',
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.8)',
      },
    },
  },
  plugins: [],
}
