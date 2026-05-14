import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Pharma-grade futuristic palette (UI-UX-Pro-Max compliant)
        // Avoiding "AI purple/pink" anti-patterns for healthcare
        ink: {
          900: '#030712',
          800: '#06080F',
          700: '#0B1020',
          600: '#0F1A33',
          500: '#152544',
        },
        mint: {
          50: '#E6FFF7',
          100: '#B7FBE5',
          200: '#7EF4CE',
          300: '#3DE6B0',
          400: '#15CC92',
          500: '#08A876',
          600: '#06825B',
        },
        cyan: {
          50: '#E6FBFF',
          100: '#B3F0FF',
          200: '#66E0FF',
          300: '#1FCFFF',
          400: '#00B8E6',
          500: '#0096BF',
        },
        navy: {
          400: '#3B6EE0',
          500: '#1E4FCF',
          600: '#173FA8',
          700: '#0F2E80',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular'],
      },
      backgroundImage: {
        'aurora-medical':
          'radial-gradient(60% 80% at 20% 10%, rgba(31,207,255,0.18) 0%, transparent 60%), radial-gradient(50% 70% at 85% 30%, rgba(61,230,176,0.16) 0%, transparent 60%), radial-gradient(40% 60% at 50% 100%, rgba(30,79,207,0.18) 0%, transparent 60%)',
        'grid-faint':
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-32': '32px 32px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(31,207,255,0.25), 0 10px 40px -10px rgba(31,207,255,0.35)',
        'glow-mint':
          '0 0 0 1px rgba(61,230,176,0.25), 0 10px 40px -10px rgba(61,230,176,0.35)',
        soft: '0 1px 0 rgba(255,255,255,0.06) inset, 0 20px 60px -20px rgba(2,6,23,0.6)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.8)', opacity: '0.6' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        gridDrift: {
          '0%': { backgroundPosition: '0 0, 0 0' },
          '100%': { backgroundPosition: '32px 32px, 32px 32px' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        pulseRing: 'pulseRing 2.4s cubic-bezier(0.22,1,0.36,1) infinite',
        marquee: 'marquee 40s linear infinite',
        gridDrift: 'gridDrift 18s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
