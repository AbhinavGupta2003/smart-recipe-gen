import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { display: ['ui-sans-serif','system-ui','Inter','sans-serif'] },
      colors: {
        primary: { DEFAULT: '#2ecc71', 600: '#27ae60', 700: '#1e8449' },
        surface: '#0b0f10',
        card: '#111618',
        muted: '#8b9aa0'
      },
      boxShadow: { 'soft': '0 10px 30px rgba(0,0,0,0.35)' }
    },
  },
  plugins: [],
};
export default config;