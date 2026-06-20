import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f1f33",
        flame: "#f25a1d",
        "flame-dark": "#b63d05",
        "paper-bg": "#f3f6fb",
      },
      boxShadow: {
        page: "0 18px 45px rgba(15, 31, 51, 0.08)",
        panel: "0 10px 30px rgba(15, 31, 51, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
