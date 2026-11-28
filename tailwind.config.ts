import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: "#FCFAF6",
          100: "#F7F4EC",
          200: "#ECE5D5",
          300: "#E0D5BF",
          400: "#CFC0A3",
        },
        charcoal: {
          700: "#252B35",
          800: "#1C2027",
          850: "#161920",
          900: "#111317",
          950: "#0C0E11",
        },
        accent: {
          light: "#1D4ED8", // Deep blue for light mode
          lightHover: "#1E40AF",
          dark: "#60A5FA",  // Lighter blue for dark mode
          darkHover: "#93C5FD",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      maxWidth: {
        reading: "68ch",
      },
    },
  },
  plugins: [],
};
export default config;

