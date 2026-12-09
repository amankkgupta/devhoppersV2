/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { canvas: '#f8f7f3', ink: '#15182a', muted: '#505363', cobalt: '#2545d9', line: '#dbdce4' },
      fontFamily: { display: ['Georgia', 'serif'] },
    },
  },
}
