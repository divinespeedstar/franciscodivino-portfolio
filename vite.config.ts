import { createServer, defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// Grava o menu e o topo do site já renderizados dentro do #root, para a
// primeira tela não esperar o JavaScript. Só no build e só na raiz (index.html),
// que desde a v2 é o site de verdade.
function prerenderPrototipo(): Plugin {
  return {
    name: "prerender-prototipo",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      async handler(html, ctx) {
        if (!/\/index\.html$/.test(ctx.path)) return html;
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
          if (html.indexOf(vazio) < 0) throw new Error("prerender: #root vazio não encontrado em index.html");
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
      // A raiz (index.html) é o site. prototipo.html só redireciona para ela,
      // para quem guardou o link do tempo em que o novo design era uma página à parte.
      // Caminhos relativos à raiz do projeto.
      input: {
        main: "index.html",
        prototipo: "prototipo.html",
      },
    },
  },
});
