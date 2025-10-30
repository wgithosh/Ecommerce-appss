/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B5CF6',     // Electric Violet
        secondary: '#0EA5E9',   // Cyber Blue
        accent: '#22C55E',      // Neon Green
        dark: '#0F172A',        // Deep Navy
        light: '#F8FAFC',       // Soft White
      },
      fontFamily: {
        heading: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
