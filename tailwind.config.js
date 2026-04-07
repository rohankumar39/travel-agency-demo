/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        kannada: ["'Noto Sans Kannada'", "sans-serif"],
      },
      colors: {
        saffron: {
          50: "#fff8f0",
          100: "#ffecd3",
          200: "#ffd4a0",
          300: "#ffb560",
          400: "#ff9124",
          500: "#f97316",
          600: "#e05a08",
          700: "#b84309",
          800: "#923610",
          900: "#762f10",
        },
        karnataka: {
          red: "#CC0000",
          yellow: "#FFCD00",
          green: "#009900",
        },
        cream: "#FFF9F0",
        sandalwood: "#C4956A",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
}
