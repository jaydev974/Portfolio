import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        elevated: 'rgb(var(--color-elevated) / <alpha-value>)',
        text: 'rgb(var(--color-text) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        line: 'rgb(var(--color-line) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
      },
      fontSize: { display: ['clamp(3.5rem, 9vw, 7.5rem)', { lineHeight: '0.9', letterSpacing: '-0.08em' }], title: ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '0.95', letterSpacing: '-0.07em' }], body: ['1rem', { lineHeight: '1.75' }] },
      spacing: { section: '7.5rem', gutter: '1.5rem', card: '1.5rem' },
      borderRadius: { card: '0.25rem', control: '0.125rem', pill: '9999px' },
      boxShadow: { card: '0 20px 60px rgb(0 0 0 / 0.18)', glow: '0 0 32px rgb(var(--color-accent) / 0.2)' },
    },
  },
  plugins: [],
}

export default config
