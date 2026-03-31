/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'system-ui', 'BlinkMacSystemFont', 'SF Pro Text', 'SF Pro Display', 'ui-sans-serif', 'Helvetica Neue', 'Arial'],
      },
      colors: {
        surface: {
          DEFAULT: "#0b0b0f",
          soft: "#111118",
          softer: "#181821",
        },
        accent: {
          DEFAULT: "#0f9cf5",
        },
      },
      boxShadow: {
        soft: "0 18px 45px rgba(0,0,0,0.45)",
      },
      borderRadius: {
        xl: "1.25rem",
      },
    },
  },
  plugins: [],
};
