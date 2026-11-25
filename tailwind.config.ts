import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        kanit: ["Kanit", "sans-serif"],
        bricolage: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"],
        caveat: ["Caveat", "cursive"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
      // Paleta "Feira Remix" (protótipo do novo design).
      colors: {
        papel: "#F5F2EA",
        grade: "#E4DFD3",
        tinta: "#111111",
        rio: "#2B59FF",
        jambu: "#D6F03C",
        floresta: "#0F3D2E",
        acai: "#4B1D5E",
        urucum: { DEFAULT: "#FF5224", texto: "#B8400E" },
        breu: "#0C0D0B",
        nevoa: "#A7ADA6",
      },
    },
  },
  plugins: [],
} satisfies Config;
