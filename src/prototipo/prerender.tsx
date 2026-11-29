import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import Prototipo from "./Prototipo";

/* Só roda no build (plugin em vite.config.ts): devolve o HTML do menu e do
   topo, que vai dentro do #root para aparecer antes de o JavaScript baixar. */
export function renderizar() {
  return renderToString(
    <StrictMode>
      <Prototipo />
    </StrictMode>,
  );
}
