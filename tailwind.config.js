/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          'primary': '#111111',
          'secondary': '#333333',
          'accent': '#555555',
          'light': '#f4f4f4',
        }
      },
    },
    plugins: [],
  }