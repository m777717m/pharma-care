/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eefbf6',
          100: '#d5f5e8',
          200: '#aeead4',
          300: '#7ad9bb',
          400: '#45bf9d',
          500: '#22a382',
          600: '#158268',
          700: '#126856',
          800: '#125345',
          900: '#11443a',
        },
        ink: '#0f2e2a',
      },
      fontFamily: {
        arabic: ['var(--font-tajawal)', 'Tahoma', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
