import { useEffect } from "react";
import { CapMagicFood } from "./CapMagicFood";
import { CapNumeros } from "./CapNumeros";
import { CapPessoais } from "./CapPessoais";
import { CapReels } from "./CapReels";
import { CapServicos, CapStack } from "./CapServicos";
import { CapSistemas } from "./CapSistemas";
import { CapSites } from "./CapSites";
import { PeixariaCapitulo } from "./PeixariaChapter";
import { Rodape } from "./Rodape";

export { Rodape };

/* Tudo abaixo do topo (01 a 10). Fica num pedaço de JavaScript separado,
   baixado depois que o topo já apareceu, para não disputar com ele. */
export default function Capitulos() {
  // Link com âncora (ex.: /prototipo.html#reels): o capítulo só existe depois
  // que este pedaço carrega, então a rolagem até ele é feita aqui.
  useEffect(() => {
    const alvo = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (alvo) requestAnimationFrame(() => alvo.scrollIntoView());
  }, []);

  return (
    <>
      <PeixariaCapitulo />
      <CapSites />
      <CapSistemas />
      <CapReels />
      <CapNumeros />
      <CapMagicFood />
      <CapPessoais />
      <CapServicos />
      <CapStack />
    </>
  );
}
