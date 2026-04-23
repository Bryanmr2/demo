/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sm-gray': '#e3e3e7',
        'sm-grayl': '#f4f5f6',
        'sm-blue': '#005a99',
        'sm-bluec': '#7ec0e8',
      },
      fontFamily: {
        sm: ['Arimo', "sans-serif"],
      },
    },
  },
  plugins: [],
}

