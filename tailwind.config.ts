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
        bg: '#FFF5F8',
        surface: '#FFE8F0',
        'surface-2': '#FFD6E8',
        text: '#2D1B24',
        muted: '#8B6B7F',
        accent: '#FF69B4',
        'accent-2': '#FF1493',
        'accent-3': '#FFB6C1',
        gold: '#F4C430',
        lavender: '#E6D5FF',
        peach: '#FFDAB9',
      },
      backgroundImage: {
        'gradient-rose': 'linear-gradient(135deg, #FF69B4 0%, #FF1493 50%, #FFB6C1 100%)',
        'gradient-fairy': 'linear-gradient(120deg, #FFE8F0 0%, #E6D5FF 50%, #FFF5F8 100%)',
        'gradient-floral': 'radial-gradient(circle, #FFB6C1 0%, #FF69B4 50%, #FF1493 100%)',
      },
      fontFamily: {
        sans: ['var(--font-nunito)', 'system-ui', 'sans-serif'],
        display: ['var(--font-comfortaa)', 'system-ui', 'sans-serif'],
        script: ['var(--font-pacifico)', 'cursive'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-soft': 'pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 1.2s ease-in-out infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(5deg)' },
          '75%': { transform: 'rotate(-5deg)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      boxShadow: {
        'rose': '0 4px 20px rgba(255, 105, 180, 0.25)',
        'rose-lg': '0 10px 40px rgba(255, 105, 180, 0.3)',
        'gold': '0 4px 20px rgba(244, 196, 48, 0.2)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

export default config;
