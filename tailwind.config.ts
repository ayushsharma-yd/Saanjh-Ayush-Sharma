import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: "#F7F4EE",
        paper: "#FCFAF5",
        ink: "#211B17",
        wine: "#5A1F2E",
        "wine-deep": "#43101F",
        gold: "#A8854E",
        "gold-soft": "#C9A86A",
        muted: "#E3DCCF",
        "muted-text": "#7C7268",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      maxWidth: {
        site: "1200px",
      },
    },
  },
  plugins: [],
};
export default config;
