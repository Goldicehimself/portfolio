/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0b0c0f",
        carbon: "#111318",
        graphite: "#181b21",
        mist: "#d7d1c7",
        gold: "#c9a46a",
        rose: "#9b6b73",
        teal: "#5d8d8a",
      },
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        sans: ['"Manrope"', "sans-serif"],
      },
      boxShadow: {
        glow: "0 24px 80px rgba(201, 164, 106, 0.18)",
        card: "0 24px 48px rgba(0, 0, 0, 0.28)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top, rgba(201,164,106,0.16), transparent 36%), radial-gradient(circle at 20% 30%, rgba(93,141,138,0.14), transparent 32%), linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0))",
      },
    },
  },
  plugins: [],
};
