import type { Config } from 'tailwindcss'

/**
 * Design tokens for "ใกล้แค่ไหนถึงสวน"
 * ------------------------------------
 * Colors, fonts, spacing, container and grid values are mirrored in
 * src/styles/tokens.css as CSS custom properties for non-Tailwind contexts.
 *
 * Spacing scale (Tailwind defaults already match the brief):
 * 1 = 4px · 2 = 8px · 3 = 12px · 4 = 16px · 6 = 24px
 * 8 = 32px · 12 = 48px · 16 = 64px · 32 = 128px
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#2C923A',
          light: '#eaf4ab',
          purple: '#922c84',
          white: '#FAFAFA',
          dark: '#0D2C11',
          /** Tab idle / hover greens used in Section 5 */
          mint: '#62ad8d',
          'mint-dark': '#499e7a',
        },
      },
      fontFamily: {
        display: [
          '"Ekkamai Vibe"',
          'Anuphan',
          '"IBM Plex Sans Thai"',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        sans: [
          '"IBM Plex Sans Thai"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      maxWidth: {
        container: '1440px',
      },
      transitionDuration: {
        250: '250ms',
      },
    },
  },
  plugins: [],
} satisfies Config
