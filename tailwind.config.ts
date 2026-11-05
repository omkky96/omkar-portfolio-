import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { navy: { 900: "#050d1c", 800: "#0b1f44", 700: "#13357a" } } } },
  plugins: [],
};
export default config;
