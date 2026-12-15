import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F4F7FB",  // page background (Soft Gray-Blue)
        surface: "#FFFFFF", // cards
        accent: "#2563EB",  // buttons, links, nav underline
        navy: "#0F172A",    // headings
        body: "#475569",    // body text
        night: "#0A0A0A",   // navbar
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(15, 23, 42, 0.06)",
        lift: "0 16px 40px rgba(37, 99, 235, 0.14)",
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
};
export default config;
