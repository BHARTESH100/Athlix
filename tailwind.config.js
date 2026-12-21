/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] },
      colors: { ink: '#07111f', lime: '#c6f36b', muted: '#8c9aab' },
      boxShadow: { glow: '0 20px 80px rgba(198,243,107,.12)' }
    }
  },
  plugins: []
}
