/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'olive-primary': '#4B5320',
        'olive-dark': '#343916',
        'olive-muted': '#495338',
        'gold-accent': '#FFCD01',
        'navy-dark': '#1B252F',
        'footer-black': '#111111',
        'charcoal-border': '#0C0B0B',
        'cream-light': '#FCF6EB',
        'off-white': '#F0F0F0',
        'text-dark': '#353434',
        'text-gray': '#404040',
        'dropdown-text': '#33373D',
        'dropdown-hover': '#3F444B',
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
