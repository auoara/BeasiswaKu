/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        indigo: { DEFAULT: '#2F3E9E', dark: '#1F2A73', light: '#E9ECFB' },
        amber: { DEFAULT: '#F5A524', light: '#FFF3DA' },
        ink: { DEFAULT: '#161A3A', soft: '#4A5073' },
        line: '#E3E6F2',
        page: '#F6F7FC',
        footer: '#12163A',
        ok: { bg: '#DDF3E6', fg: '#0E5A34' },
        warn: { bg: '#FFEFC2', fg: '#6B4200' },
        bad: { bg: '#FCE3E3', fg: '#8E1B1B' },
        soon: { bg: '#E1E7FF', fg: '#1F2A8C' },
        closing: { bg: '#FFE6CC', fg: '#8A3700' },
        ended: { bg: '#E8EAF1', fg: '#4A5068' },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: { lift: '0 18px 36px -20px rgba(31,42,115,.45)' },
    },
  },
  plugins: [],
};
