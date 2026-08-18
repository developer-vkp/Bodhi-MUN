/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bodhi: {
          red: '#AD3824',       // Dominant & Only Brand Red
          darkRed: '#8E2C1B',   // Hover Red
          black: '#111111',     // Headlines
          dark: '#222222',      // Primary Text
          muted: '#666666',     // Sub-labels & Metadata
          light: '#F8F8F8',     // Light Editorial Background
          border: '#E5E5E5',    // 1px Border Light
          borderRed: '#AD3824', // 1px Border Red Accent
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '0px',
        none: '0px',
        sm: '0px',
        md: '0px',
        lg: '0px',
        xl: '0px',
        '2xl': '0px',
        '3xl': '0px',
        full: '9999px',
      }
    },
  },
  plugins: [],
}
