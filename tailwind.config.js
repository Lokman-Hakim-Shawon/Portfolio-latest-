/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        noir:'#0b0b0b',
        light:'#5f5f5f',
        primary:'#9333ea',
        secondary:'#3b82f6'
      },
      fontFamily:{
        sans:['Inter','sans-serif']
      }
    },
  },
  plugins: [],
}

