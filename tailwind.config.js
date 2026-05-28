/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary: {
            DEFAULT: '#4F46E5', // Indigo
            light: '#818CF8',
            dark: '#3730A3',
          },
          rose: {
            DEFAULT: '#EC4899', // Pink/Rose
            light: '#F472B6',
            dark: '#BE185D',
          },
          coral: {
            DEFAULT: '#F97316', // Orange/Coral from the logo
            light: '#FB923C',
            dark: '#C2410C',
          },
          darkBg: {
            DEFAULT: '#0B0F19', // Premium startup dark mode background
            card: '#161F30',
            border: '#243249',
          }
        }
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'blob-spin': 'blobSpin 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        blobSpin: {
          '0%': { transform: 'rotate(0deg) scale(1)' },
          '33%': { transform: 'rotate(120deg) scale(1.1)' },
          '66%': { transform: 'rotate(240deg) scale(0.95)' },
          '100%': { transform: 'rotate(360deg) scale(1)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
