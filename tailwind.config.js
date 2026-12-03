/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-ui)"],
      },
      colors: {
        brand: {
          50: "#EEF0FF",
          100: "#E0E4FF",
          200: "#C7CDFF",
          300: "#A5AEFF",
          400: "#818CF8",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
          800: "#3730A3",
          900: "#312E81",
        },
        ink: {
          900: "#0F172A",
          700: "#334155",
          500: "#64748B",
          400: "#94A3B8",
        },
        canvas: "#F6F7FB",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 10px 28px -16px rgba(16, 24, 40, 0.18)",
        pop: "0 18px 50px -20px rgba(16, 24, 40, 0.28)",
      },
    },
  },
  plugins: [],
};
