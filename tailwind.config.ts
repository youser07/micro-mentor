import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Cosmic color palette
        cosmic: {
          void: '#0a0118',
          indigo: '#1e1b4b',
          purple: '#4c1d95',
          teal: '#0d9488',
          lavender: '#a78bfa',
          neon: '#06b6d4',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'aurora-1': 'aurora-1 20s ease-in-out infinite',
        'aurora-2': 'aurora-2 25s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
      },
      keyframes: {
        'aurora-1': {
          '0%, 100%': { transform: 'translateX(0%) translateY(0%) rotate(0deg)', opacity: '0.3' },
          '50%': { transform: 'translateX(20%) translateY(20%) rotate(180deg)', opacity: '0.6' },
        },
        'aurora-2': {
          '0%, 100%': { transform: 'translateX(0%) translateY(0%) rotate(0deg)', opacity: '0.4' },
          '50%': { transform: 'translateX(-20%) translateY(-20%) rotate(-180deg)', opacity: '0.7' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.5', filter: 'blur(20px)' },
          '50%': { opacity: '1', filter: 'blur(30px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config