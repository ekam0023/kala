/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        pink: '#E63950',
        'pink-deep': '#B81E38',
        blue: '#1C86D6',
        'blue-deep': '#0F5C93',
        stone: '#E7D6AE',
        ink: '#17181C',
        'ink-soft': '#3A3C44',
        paper: '#F1EEE6',
        'paper-dim': '#E8E3D6',
        mint: '#8FCBB0',
        'mint-deep': '#4F8A70',
      },
      fontFamily: {
        display: ['var(--font-archivo)', 'Arial Black', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        kenburns: {
          from: { transform: 'scale(1.08) translateY(0)' },
          to: { transform: 'scale(1.16) translateY(-1.5%)' },
        },
        cue: {
          to: { top: '100%' },
        },
        'scroll-left': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        kenburns: 'kenburns 18s ease-in-out infinite alternate',
        cue: 'cue 1.8s ease-in-out infinite',
        'scroll-left': 'scroll-left 32s linear infinite',
      },
    },
  },
  plugins: [],
};
