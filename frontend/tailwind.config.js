/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#020617", // navbar
          primary: "#0f172a",
          accent: "#2563eb",
        },
      },
    },
  },
  plugins: [],
};