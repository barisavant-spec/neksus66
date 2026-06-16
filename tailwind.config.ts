import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-outfit)', 'sans-serif'],
        body: ['var(--font-jakarta)', 'sans-serif'],
      },
      colors: {
        nd: {
          black:   '#07090E',
          surface: '#0F1218',
          s2:      '#161B24',
          s3:      '#1C2130',
          blue:    '#1A8CFF',
          blueB:   '#4AABFF',
        },
      },
      keyframes: {
        blink: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0.2' },
        },
        wapulse: {
          '0%,100%': { boxShadow: '0 6px 28px rgba(37,211,102,0.4)' },
          '50%':     { boxShadow: '0 6px 44px rgba(37,211,102,0.7), 0 0 0 8px rgba(37,211,102,0.08)' },
        },
      },
      animation: {
        blink:    'blink 2.2s ease-in-out infinite',
        wapulse:  'wapulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
