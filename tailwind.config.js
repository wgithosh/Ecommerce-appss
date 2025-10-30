 /** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0A0A0A", // Jet Black
        secondary: "#3B82F6", //
                accent: "#8B5CF6", // 
        neutralDark: "#111827", 
        neutralLight: "#F9FAFB", //
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
 