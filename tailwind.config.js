export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        paper: '#FFFFFF',
        mist: '#F5F0EC',
        forest: '#1B5B31',
        clay: '#DCC1AB',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 80px rgba(17, 17, 17, 0.12)',
      },
    },
  },
  plugins: [],
};
