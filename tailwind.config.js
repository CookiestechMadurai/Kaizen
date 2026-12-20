/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        'light-blue': '#60A5FA',
        navy: '#0F172A',
        'soft-bg': '#F8FAFC',
        border: '#E2E8F0',
        muted: '#64748B',
        success: '#10B981',
        accent: '#38BDF8',
      },
      boxShadow: {
        premium: '0 30px 80px -35px rgba(15, 23, 42, 0.35)',
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '64px 64px',
      },
      letterSpacing: {
        luxe: '0.28em',
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
    },
  },
  plugins: [],
};
