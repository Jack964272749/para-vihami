/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: '#0B0910',
        wine: '#541C32',
        wineDark: '#3A1222',
        blush: '#F4B8C5',
        gold: '#DDBB77',
        goldSoft: '#E8D3A3',
        cream: '#FFF5EF',
        paper: '#FBF3EA',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(221, 187, 119, 0.18)',
        soft: '0 10px 40px rgba(0,0,0,0.25)',
      },
      backgroundImage: {
        'romantic-radial': 'radial-gradient(ellipse at 50% 30%, rgba(84,28,50,0.55) 0%, rgba(11,9,16,0.0) 60%)',
      }
    },
  },
  plugins: [],
}
