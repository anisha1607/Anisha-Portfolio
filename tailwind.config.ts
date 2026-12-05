import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: v("bg"),
        card: v("card"),
        ink: v("ink"),
        mut: v("mut"),
        line: v("line"),
        acc: v("acc"),
        lav: v("lav"),
        peach: v("peach"),
        mint: v("mint"),
        butter: v("butter"),
        sky: v("sky"),
        rose: v("rose"),
        "mint-ink": v("mint-ink"),
        code: v("code"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: { tile: "1.75rem" },
      boxShadow: {
        soft: "0 10px 30px -12px rgb(var(--shadow) / 0.28)",
        lift: "0 24px 50px -22px rgb(var(--shadow) / 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
