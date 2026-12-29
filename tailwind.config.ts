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
        'bg-primary': '#08090D',
        'bg-secondary': '#101218',
        'bg-panel': '#151821',
        'border-subtle': '#252A36',
        'text-primary': '#F2F4F8',
        'text-secondary': '#9299A8',
        'accent-blue': '#6C9EFF',
        'accent-purple': '#A78BFA',
        'accent-green': '#7EE787',
        'accent-cyan': '#67E8F9',
      },
      fontFamily: {
        heading: ['var(--font-space-grotesk)', 'Space Grotesk', 'sans-serif'],
        body: ['var(--font-inter)', 'Inter', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at 50% 50%, rgba(108, 158, 255, 0.08) 0%, rgba(8, 9, 13, 0) 70%)',
      },
      keyframes: {
        'cursor-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      animation: {
        'cursor-blink': 'cursor-blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}
export default config
