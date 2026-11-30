/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FCF7F1',
        champagne: { DEFAULT: '#F6E6D8', deep: '#EBD3BF' },
        beige: '#E4CDB7',
        gold: { DEFAULT: '#C4976B', soft: '#D9B896', deep: '#A47649' },
        cocoa: { DEFAULT: '#4A2E22', soft: '#7A5A48', light: '#A68A78' },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"El Messiri"', 'serif'],
        body: ['"Jost"', '"Tajawal"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(74, 46, 34, 0.18)',
        card: '0 4px 24px -8px rgba(74, 46, 34, 0.14)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: { shimmer: 'shimmer 3s linear infinite' },
    },
  },
  plugins: [],
}
