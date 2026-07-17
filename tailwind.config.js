/** @type {import('tailwindcss').Config} */

const config = {
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0612",
        panel: "#120b1f",
        accent: "#a855f7",
        "accent-soft": "#c084fc",
        mint: "#34d399",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;