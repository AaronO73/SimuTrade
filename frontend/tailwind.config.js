export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "brand-dark": "#0f172a",
        "brand-mid": "#1e293b",
        "brand-accent": "#22d3ee"
      }
    }
  },
  plugins: [require("@tailwindcss/forms")]
};
