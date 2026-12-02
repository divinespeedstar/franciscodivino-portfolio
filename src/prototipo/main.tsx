import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque/standard.css";
// Manuscrito das anotações (só latin 400): baixa quando o capítulo 07 aparece.
import "@fontsource/caveat/latin-400.css";
import Prototipo from "./Prototipo";
import "./prototipo.css";

const raiz = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <Prototipo />
  </React.StrictMode>
);

// No build o topo já vem pronto no HTML e o React só assume o que existe.
// No servidor de desenvolvimento o #root vem vazio.
if (raiz.firstElementChild) ReactDOM.hydrateRoot(raiz, app);
else ReactDOM.createRoot(raiz).render(app);
