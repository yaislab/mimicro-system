/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta de colores personalizada para MiMicro
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#0066FF', // Azul eléctrico
          600: '#0052cc',
          700: '#003d99',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#32D74B', // Verde lima
          600: '#16a34a',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#FFCC00', // Amarillo ámbar
          600: '#d97706',
        },
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#FF3B30', // Rojo coral
          600: '#dc2626',
        },
        neutral: {
          50: '#F2F2F7', // Gris suave
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}
