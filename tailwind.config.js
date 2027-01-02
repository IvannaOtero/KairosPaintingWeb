/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Brand palette: navy, light blue, and lime green, plus shade variations.
      colors: {
        navy: {
          950: '#071629',
          900: '#0B2038',
          800: '#12304F',
          700: '#1C4470',
        },
        blue: {
          300: '#CFE2F5',
          200: '#A9C8E8',
          100: '#EAF4FF',
          50: '#F6FAFF',
        },
        green: {
          400: '#A9C49A',
          500: '#8FAE7A',
          600: '#6E8F5A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'brush-reveal': 'brushReveal 1.2s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        brushReveal: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
}
