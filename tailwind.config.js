/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E3A8A', // Deep Blue
        secondary: '#475569', // Slate Gray
        alert: '#DC2626', // Alert Red
        success: '#059669', // Success Green
        warning: '#D97706', // Warning Orange
        background: '#F8FAFC',
        surface: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
        body: ['Source Sans Pro', 'Open Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
