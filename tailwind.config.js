/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Palette pulled from the logo's brush stroke. The navy/blue/green keys are
      // kept so existing classes keep working; their values are now ink, cream,
      // and sunshine. "paint" holds the accent colors.
      colors: {
        navy: {
          950: '#2A0F4F',
          900: '#3B1670',
        },
        blue: {
          200: '#FFB8A0',
          100: '#FFF4E6',
        },
        green: {
          400: '#FF7A3D',
          500: '#FFC93C',
        },
        paint: {
          coral: '#FF4D6D',
          tangerine: '#FF7A3D',
          sun: '#FFC93C',
          mint: '#2EC4B6',
          sky: '#3A86FF',
          violet: '#8338EC',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        paint: 'linear-gradient(90deg, #FF4D6D, #FF7A3D, #FFC93C, #2EC4B6, #3A86FF, #8338EC)',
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
