// tailwind.config.js
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-fredoka)', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
