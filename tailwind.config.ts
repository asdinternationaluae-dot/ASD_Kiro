import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Brand-derived light palette.
        // Source colors sampled from the official ASD International logo:
        //   primary blue  #0054A8   (~75% of the mark)
        //   primary green #24783C   (~25% of the mark)
        // Light, clinical surfaces — pharmaceutical, trustworthy, modern.
        brand: {
          // Blue family (primary)
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#B6D5FB',
          300: '#7FB1F2',
          400: '#3F87E0',
          500: '#1565CC',
          600: '#0054A8', // exact logo blue
          700: '#0A4485',
          800: '#0B3768',
          900: '#0A2748',
        },
        leaf: {
          // Green family (secondary)
          50: '#EEF8F1',
          100: '#D7EFDD',
          200: '#A8DDB6',
          300: '#6FC487',
          400: '#3DA45E',
          500: '#24783C', // exact logo green
          600: '#1E6231',
          700: '#1A5028',
          800: '#143E1F',
          900: '#0E2C16',
        },
        ink: {
          // Neutral surfaces
          50: '#F7FAFD',
          100: '#EEF3F8',
          200: '#DDE5EE',
          300: '#C2CDD9',
          500: '#7A8AA0',
          700: '#3A4A60',
          800: '#1F2A3D',
          900: '#0E1626',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular'],
      },
      backgroundImage: {
        // Soft, clinical aurora — brand blue + green wash on near-white
        'aurora-light':
          'radial-gradient(60% 80% at 15% 10%, rgba(0,84,168,0.12) 0%, transparent 60%), radial-gradient(50% 70% at 85% 25%, rgba(36,120,60,0.10) 0%, transparent 60%), radial-gradient(40% 60% at 50% 100%, rgba(0,84,168,0.10) 0%, transparent 60%)',
        'grid-faint':
          'linear-gradient(rgba(11,55,104,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(11,55,104,0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-32': '32px 32px',
      },
      boxShadow: {
        'glow-brand':
          '0 0 0 1px rgba(0,84,168,0.18), 0 12px 36px -10px rgba(0,84,168,0.30)',
        'glow-leaf':
          '0 0 0 1px rgba(36,120,60,0.18), 0 12px 36px -10px rgba(36,120,60,0.28)',
        soft:
          '0 1px 0 rgba(255,255,255,0.6) inset, 0 18px 48px -22px rgba(11,55,104,0.18)',
        card:
          '0 1px 0 rgba(255,255,255,0.6) inset, 0 1px 2px rgba(11,55,104,0.05), 0 12px 32px -16px rgba(11,55,104,0.18)',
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
        shimmer: 'shimmer 4s linear infinite',
        pulseRing: 'pulseRing 2.4s cubic-bezier(0.22,1,0.36,1) infinite',
        marquee: 'marquee 40s linear infinite',
        gridDrift: 'gridDrift 22s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
