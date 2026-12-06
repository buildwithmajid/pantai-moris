/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ==== Design tokens Pantai Moris ====
        navy: {
          DEFAULT: '#101B31',
          light: '#16233d'
        },
        sand: '#F5F7FB',
        mist: '#EEF1F9',
        accent: {
          DEFAULT: '#E36F2C',
          dark: '#C85A1E'
        },
        ink: '#16202E'
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' }
        },
        'gradient-move': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        filmstrip: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' }
        }
      },
      animation: {
        'gradient-move': 'gradient-move 4s ease infinite',
        filmstrip: 'filmstrip 36s linear infinite'
      }
    }
  },
  plugins: []
}
