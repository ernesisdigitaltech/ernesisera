/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3B2FCE",
        accent: "#C6F432",
        cyan: "#22D3EE",
        ink: "#0F172A",
        surface: "#F8FAFC",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgba(59, 47, 206, 0.35)",
        "glow-accent": "0 10px 40px -10px rgba(198, 244, 50, 0.5)",
      },
    },
  },
    plugins: [
    require('@tailwindcss/typography'),
  ],
};