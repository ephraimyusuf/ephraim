/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          threat: "#00e5ff",
          danger: "#ff0033",
        },
      },
    },
    plugins: [],
  }