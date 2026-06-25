import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}', 
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#FFFFFF',
        's1': '#080808',
        's2': '#111111',
        's3': '#1A1A1A',
        'g1': '#222222',
        'g2': '#444444',
        'g3': '#777777',
        'g4': '#AAAAAA',
        'g5': '#DDDDDD',
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'sans-serif'],
        heading: ['var(--font-syne)', 'sans-serif'],
        body: ['var(--font-space)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
