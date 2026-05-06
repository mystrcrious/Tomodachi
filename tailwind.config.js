/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'coffee-black': '#0a0806',
        'coffee-dark': '#110d09',
        'coffee-brown': '#2c1a0e',
        'coffee-mid': '#4a2c16',
        'coffee-warm': '#8b5e3c',
        'coffee-cream': '#c8a882',
        'coffee-light': '#e8d5be',
        'coffee-white': '#f5ede0',
        'accent-gold': '#c9a96e',
        'accent-copper': '#b87333',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      letterSpacing: {
        'ultra': '0.3em',
        'extreme': '0.5em',
      },
    },
  },
  plugins: [],
}