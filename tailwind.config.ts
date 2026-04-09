import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#030308',
        surface: '#0A0A1A',
        'neon-cyan': '#00F0FF',
        'neon-magenta': '#FF00E5',
        'neon-purple': '#8B00FF',
        'neon-amber': '#FFB800',
        'neon-green': '#00FF41',
        'text-primary': '#E0E0FF',
        'text-muted': '#6B7194',
      },
      fontFamily: {
        orbitron: ['var(--font-orbitron)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
        exo: ['var(--font-exo2)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite',
        flicker: 'flicker 0.15s ease-in-out infinite alternate',
        ripple: 'ripple 0.8s ease-out forwards',
      },
      keyframes: {
        pulseNeon: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        flicker: {
          '0%': { opacity: '0.95' },
          '100%': { opacity: '1' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
