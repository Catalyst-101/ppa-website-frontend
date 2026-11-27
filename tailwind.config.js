/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0C2151",
        honey: "#EAAA1F",
        flame: "#F63E02",
        paper: "#FFFDF5",
        mist: "#EAEFF6",
      },
      fontFamily: {
        sans: ["Nunito Sans", "Arial", "sans-serif"],
        display: ["Fredoka", "Arial Rounded MT Bold", "sans-serif"],
      },
      maxWidth: { page: "1200px" },
    },
  },
  plugins: [],
};
