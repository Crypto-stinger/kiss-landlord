import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { kiss: { navy: "#0F172A", panel: "#111827", card: "#1F2937", line: "#334155", green: "#22C55E", amber: "#F59E0B", red: "#EF4444", grey: "#94A3B8" } } } },
  plugins: []
};
export default config;
