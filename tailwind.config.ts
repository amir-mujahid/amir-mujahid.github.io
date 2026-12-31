import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F5F6F4',
        surface: '#FFFFFF',
        subtle: '#ECEEEB',
        line: {
          DEFAULT: '#D9DDD7',
          strong: '#B8BEB5',
        },
        ink: {
          950: '#111315',
          800: '#23272B',
          600: '#4A5058',
          500: '#646B73',
        },
        accent: {
          DEFAULT: '#1648B8',
          hover: '#10378E',
          tint: '#EDF2FC',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
