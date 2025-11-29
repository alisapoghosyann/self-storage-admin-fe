import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          900: '#032940',
          800: '#013B5C',
          700: '#135983',
          600: '#136DA2',
          500: '#1F87C3',
          400: '#46ABE7',
          300: '#7CCCFB',
          200: '#B6E2FC',
          100: '#E1EFF8',
          50: '#EEF9FF',
        },
        gray: {
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
          400: '#94A3B8',
          300: '#CBD5E1',
          250: '#E9EBF1',
          200: '#E2E8F0',
          150: '#E9EFFD',
          100: '#F1F5F9',
          50: '#F8FAFC',
        },
        red: {
          600: '#ED4F9D',
        },
        blue: {
          light: '#F3F7FA',
          sky: '#C4E2F3',
          'sky-dark': '#136DA2',
        },
        green: {
          emerald: '#34D399',
          checkMark: '#24D164',
        },
        orange: {
          amber: '#FFA500',
          100: '#FCD34D',
          600: '#F6A723',
        },
      },
      boxShadow: {
        light: '0px 6px 26px 0px #0F172A14',
        'inner-light': 'inset 0 0 5px grey',
        bold: '4px 4px 25px 0px #0000000A',
        blur: '0px -4px 25px 0px #0000000A',
        drop: '6px 4px 20px 0px #0000000F',
        gray: '0px 0px 25px 0px #32303021',
        medium: '0px 0px 16px 0px #0000000F',
        semibold: '2px 2px 6px 0px #136DA27D',
        sky: '2px 2px 6px 0px #136DA23D',
        'inner-sky': 'inset 2px 2px 21px 0px #60AEE75C',
        lg: '0px 0px 16px 0px #0000001F',
        soft: '0 4px 8px -2px  #32303021',
      },
      keyframes: {
        loading: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(124px)' },
        },
      },
      animation: {
        loading: 'loading 2s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
