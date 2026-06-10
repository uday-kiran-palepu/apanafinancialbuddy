/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class', // Enables dark mode
  theme: {
    extend: {
      colors: {
        // Dark Professional Palette
        navy: {
          50: '#f0f4ff',
          100: '#d9e2f5',
          200: '#b8c9eb',
          300: '#8fa9db',
          400: '#5f7fc7',
          500: '#3b5aa8',
          600: '#2c478f',
          700: '#1e366f',
          800: '#13244a',
          900: '#0a172e',
          950: '#050d1f',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
        },
        emerald: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-right': 'slideRight 0.6s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%': { textShadow: '0 0 10px rgba(251, 191, 36, 0.5)' },
          '100%': { textShadow: '0 0 25px rgba(251, 191, 36, 0.8)' },
        },
      },
      boxShadow: {
        card: '0 10px 30px -10px rgb(0 0 0 / 0.3)',
        'card-hover': '0 20px 40px -15px rgb(0 0 0 / 0.4)',
        gold: '0 0 25px rgba(251, 191, 36, 0.3)',
      },
    },
  },
  plugins: [],
};