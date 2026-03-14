/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-pink': '#ff007f',
        'neon-purple': '#9d00ff',
        'neon-green': '#39ff14',
        'dark-bg': '#000000',
        'glass-bg': 'rgba(255, 255, 255, 0.05)',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(255, 0, 127, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(255, 0, 127, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
