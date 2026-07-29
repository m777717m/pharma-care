/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eaf6fb', 100: '#d3ecf6', 200: '#a9daed', 300: '#72c1e0',
          400: '#34abda', 500: '#1590c0', 600: '#0d769f', 700: '#0b6081',
          800: '#0d4f6a', 900: '#0f425a', 950: '#0a2c3d',
        },
        sand: '#f6f3ec',
        ink: '#0a2c3d',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 16px -4px rgba(13, 79, 106, 0.10)',
        lift: '0 16px 40px -12px rgba(13, 79, 106, 0.20)',
      },
      backgroundImage: {
        'ocean': 'linear-gradient(135deg, #0d4f6a 0%, #0b6081 45%, #1590c0 100%)',
      },
    },
  },
  plugins: [],
};
