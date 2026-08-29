/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        amber: "#D97706",
      },
      fontFamily: {
        serif: ["Outfit", "serif"],
      },
    },
  },
  plugins: [],
}
