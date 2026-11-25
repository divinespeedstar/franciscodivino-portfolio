import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    rollupOptions: {
      // Duas páginas: o site atual (index.html) e o protótipo do novo design
      // (prototipo.html), para comparar lado a lado sem quebrar o que está no ar.
      // Caminhos relativos à raiz do projeto.
      input: {
        main: "index.html",
        prototipo: "prototipo.html",
      },
    },
  },
});
