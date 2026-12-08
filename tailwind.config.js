/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#080808",
        surface: "#111111",
        "surface-elevated": "#161618",
        "text-primary": "#FFFFFF",
        "text-secondary": "#A1A1AA",
        accent: "#397BFF",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      screens: {
        xs: "450px",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(57, 123, 255, 0.25)",
        card: "0 20px 50px -15px rgba(0, 0, 0, 0.7)",
      },
    },
  },
  plugins: [],
};
