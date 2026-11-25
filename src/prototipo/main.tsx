import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/caveat/600.css";
import Prototipo from "./Prototipo";
import "./prototipo.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Prototipo />
  </React.StrictMode>,
);
