export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'glass-white': 'rgba(255,255,255,0.12)',
      },
      boxShadow: {
        glow: '0 25px 80px rgba(124,58,237,0.2)',
      },
    },
  },
  plugins: [],
}
