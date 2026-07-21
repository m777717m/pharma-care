/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // درجات الأزرق مستوحاة من شعار تجمع الجوف الصحي
        primary: {
          50: '#f0f9ff',
          100: '#dff2fc',
          200: '#b9e6f9',
          300: '#7dd2f4',
          400: '#38b6ea',
          500: '#189bd7',
          600: '#0d7db8',
          700: '#0d6494',
          800: '#10547b',
          900: '#134666',
          950: '#0d2d44',
        },
        accent: '#2ba8dd',
        ink: '#0d2d44',
      },
      fontFamily: {
        arabic: ['var(--font-tajawal)', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(13, 100, 148, 0.12)',
        lift: '0 12px 32px -8px rgba(13, 100, 148, 0.22)',
      },
    },
  },
  plugins: [],
};
