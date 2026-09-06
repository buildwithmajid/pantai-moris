/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ==== Design tokens Pantai Moris (diambil dari mockup PDF) ====
        navy: {
          DEFAULT: '#101B31',   // footer & kotak gelap "Visi Kami"
          light: '#16233d'
        },
        sand: '#F5F7FB',        // background utama, terang kebiruan
        mist: '#EEF1F9',        // background section terang kedua
        accent: {
          DEFAULT: '#E36F2C',   // orange CTA / eyebrow / link
          dark: '#C85A1E'
        },
        ink: '#16202E'          // warna teks gelap utama
      },
            fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
           keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' }
        },
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' }
        }
      },
      animation: {
        kenburns: 'kenburns 18s ease-in-out infinite alternate'
      }
    }
  },
  plugins: []
}
