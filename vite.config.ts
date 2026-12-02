import { createServer, defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// Grava o menu e o topo do protótipo já renderizados dentro do #root, para a
// primeira tela não esperar o JavaScript. Só no build e só no prototipo.html.
function prerenderPrototipo(): Plugin {
  return {
    name: "prerender-prototipo",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      async handler(html, ctx) {
        if (!/\/prototipo\.html$/.test(ctx.path)) return html;
        const servidor = await createServer({
          configFile: false,
          mode: "production",
          plugins: [react()],
          appType: "custom",
          logLevel: "error",
          optimizeDeps: { noDiscovery: true },
          server: { middlewareMode: true, hmr: false, ws: false },
        });
        try {
          const { renderizar } = await servidor.ssrLoadModule("/src/prototipo/prerender.tsx");
          const vazio = '<div id="root"></div>';
          if (html.indexOf(vazio) < 0) throw new Error("prerender: #root vazio não encontrado em prototipo.html");
          let pronto = html.replace(vazio, () => `<div id="root">${renderizar()}</div>`);
          // O LCP é o nome no topo: ele espera a fonte variável (latin), que o
          // navegador só descobre depois de ler o CSS. Pré-carregar corta essa espera.
          const fonte = Object.keys(ctx.bundle ?? {}).filter((nome: string) =>
            /bricolage-grotesque-latin-standard-normal.*\.woff2$/.test(nome),
          )[0];
          if (fonte) {
            pronto = pronto.replace(
              "</title>",
              () => `</title>\n    <link rel="preload" href="/${fonte}" as="font" type="font/woff2" crossorigin />`,
            );
          }
          return pronto;
        } finally {
          await servidor.close();
        }
      },
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), prerenderPrototipo()],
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
