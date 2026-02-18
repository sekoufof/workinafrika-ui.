/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EEF4FF",
          100: "#DCE9FF",
          200: "#BDD6FF",
          300: "#8FB8FF",
          400: "#5B92FF",
          500: "#2F66FF", // bleu principal
          600: "#2450E6",
          700: "#1F43BF",
          800: "#1E3A8A",
          900: "#1B2F6E",
        },
      },
      boxShadow: {
        soft: "0 18px 40px rgba(16, 24, 40, 0.10)",
        card: "0 10px 24px rgba(16, 24, 40, 0.10)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
