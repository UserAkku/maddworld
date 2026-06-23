import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': 'var(--bg-primary)',
        'bg-secondary': 'var(--bg-secondary)',
        'bg-tertiary': 'var(--bg-tertiary)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        accent: 'var(--accent)',
        border: 'var(--border)',
      },
      fontFamily: {
        display: ['var(--font-syne)', 'Arial', 'sans-serif'],
        body: ['var(--font-inter)', 'Arial', 'sans-serif'],
        mono: ['var(--font-space-mono)', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        bob: {
          '0%': { transform: 'translateY(-7px)' },
          '100%': { transform: 'translateY(7px)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        bob: 'bob 3s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};

export default config;
