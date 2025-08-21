/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f9f6f2',
        card: '#fffdfa',
        beige: '#fcf8f2',
        gold: {
          DEFAULT: '#b49247',
          dark: '#91662f',
          border: '#ebd6ac',
        },
        'text-brown': '#28231e',
        'accent-light': '#a08563',
      },
    },
  },
  plugins: [],
};
