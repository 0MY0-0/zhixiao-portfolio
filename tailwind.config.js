/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F4F1E8',
        'cream-deep': '#EBE7DC',
        paper: '#FFFFFF',
        ink: '#111111',
        'ink-2': '#1C1C1C',
        'ink-soft': '#77776F',
        'ink-mute': '#A0A096',
        accent: '#FF4A2B',
        'accent-soft': '#FFF0EC',
        success: '#1E9E6A',
        line: '#E6E2D8',
        'line-dark': '#2E2E2E',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans SC', 'system-ui', 'sans-serif'],
        display: ['Archivo Black', 'Noto Sans SC', 'sans-serif'],
        cn: ['Noto Sans SC', 'Inter', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.06em',
        tighter2: '-0.04em',
      },
      boxShadow: {
        card: '0 1px 2px rgba(17,17,17,0.04)',
        'card-hover': '0 18px 40px -16px rgba(17,17,17,0.18)',
        glow: '0 0 0 1px rgba(255,74,43,0.35), 0 0 30px -6px rgba(255,74,43,0.45)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out both',
        'rise': 'rise 0.6s cubic-bezier(0.16,1,0.3,1) both',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        rise: { '0%': { opacity: '0', transform: 'translateY(18px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
