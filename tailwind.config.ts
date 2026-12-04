import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './data/**/*.{js,ts}',
    './composables/**/*.{js,ts}'
  ],
  safelist: ['wish-card--royal', 'wish-card--cream', 'wish-card--cobalt', 'wish-card--clay', 'wish-card--sky', 'wish-card--ice'],
  theme: {
    extend: {
      colors: {
        ink: '#1D2A38',
        'ink-soft': '#EFF1F2',
        paper: '#F8F6F1',
        royal: '#315578',
        'royal-deep': '#1E3349',
        cream: '#F3EEE3',
        cobalt: '#4F6B87',
        clay: '#CBBAA5',
        sky: '#E3E9F1',
        ice: '#F4F6F9',
        gold: '#B08A57'
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif']
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem'
      },
      boxShadow: {
        card: '0 40px 100px -30px rgba(0, 0, 0, 0.55)',
        glow: '0 0 80px rgba(49, 85, 120, 0.12)'
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)'
      },
      opacity: {
        8: '0.08',
        12: '0.12',
        15: '0.15',
        18: '0.18',
        22: '0.22',
        24: '0.24',
        28: '0.28',
        32: '0.32',
        35: '0.35',
        38: '0.38',
        42: '0.42',
        45: '0.45',
        52: '0.52',
        55: '0.55',
        58: '0.58',
        62: '0.62',
        65: '0.65',
        68: '0.68',
        72: '0.72',
        78: '0.78',
        82: '0.82',
        85: '0.85',
        88: '0.88'
      }
    }
  },
  plugins: []
}
