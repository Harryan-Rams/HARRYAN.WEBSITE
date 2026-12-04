/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Core brand palette
        noir: '#090909',
        ink: '#0F0F12',
        charcoal: '#161619',
        burgundy: '#580D24',
        wine: '#841B39',
        blush: '#F2C6D2',
        champagne: '#F7E9EE',
        gold: {
          DEFAULT: '#C9A227',
          light: '#E7C873',
          dark: '#9A7B12',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(200, 162, 39, 0.45)',
        wine: '0 20px 60px -20px rgba(132, 27, 57, 0.65)',
      },
      backgroundImage: {
        'gold-line':
          'linear-gradient(90deg, transparent, rgba(201,162,39,0.85), transparent)',
        'wine-radial':
          'radial-gradient(circle at 50% 0%, rgba(132,27,57,0.55), transparent 60%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        shimmer: 'shimmer 3s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
