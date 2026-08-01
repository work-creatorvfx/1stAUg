import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#F472B6", // Soft Pink
          hover: "#F0529C",
          light: "#FDF2F8",
        },
        secondary: {
          DEFAULT: "#FBCFE8",
          hover: "#F8B4D9",
        },
        accent: {
          DEFAULT: "#F9A8D4",
          glow: "#F472B6",
        },
        romantic: {
          bg: "#FFF7FB",
          text: "#3D314A",
          muted: "#6B5E7B",
          card: "rgba(255, 255, 255, 0.6)",
          border: "rgba(251, 207, 232, 0.4)",
        },
      },
      fontFamily: {
        heading: ["var(--font-dancing-script)", "cursive"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(244, 114, 182, 0.15), 0 4px 12px -2px rgba(61, 49, 74, 0.05)",
        glass: "0 8px 32px 0 rgba(244, 114, 182, 0.12)",
        glow: "0 0 25px rgba(249, 168, 212, 0.4)",
        "card-hover": "0 20px 40px -15px rgba(244, 114, 182, 0.25)",
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backdropBlur: {
        glass: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
