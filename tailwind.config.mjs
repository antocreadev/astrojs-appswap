/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        "appswap-blue": "#3B82F6",
        "appswap-orange": "#F59E0B",
        "appswap-dark": "#0F172A",
      },
    },
  },
  plugins: [],
};
