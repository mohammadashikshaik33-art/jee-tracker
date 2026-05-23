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
        bg: {
          base: '#060B18',
          surface: '#0D1527',
          card: '#111E33',
          elevated: '#16243D',
          border: 'rgba(99,102,241,0.12)',
        },
        brand: {
          indigo: '#6366F1',
          'indigo-light': '#818CF8',
          violet: '#8B5CF6',
          cyan: '#06B6D4',
          emerald: '#10B981',
          amber: '#F59E0B',
          rose: '#F43F5E',
        },
        ink: {
          primary: '#EEF2FF',
          secondary: '#94A3B8',
          dim: '#475569',
          muted: '#1E2D4A',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        float: 'float 5s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'count-up': 'countUp 0.8s ease-out forwards',
        'ring-fill': 'ringFill 1s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        countUp: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        ringFill: {
          '0%': { strokeDashoffset: 283 },
          '100%': { strokeDashoffset: 'var(--dash)' },
        },
      },
      backdropBlur: { xs: '2px' },
      boxShadow: {
        card: '0 4px 24px rgba(6,11,24,0.6)',
        glow: '0 0 24px rgba(99,102,241,0.2)',
        'glow-emerald': '0 0 24px rgba(16,185,129,0.2)',
        'glow-amber': '0 0 24px rgba(245,158,11,0.2)',
        inner: 'inset 0 1px 0 rgba(255,255,255,0.05)',
      },
    },
  },
  plugins: [],
};
