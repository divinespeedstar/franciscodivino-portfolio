import { MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Abertura } from "./Abertura";
import { CapNumeros } from "./CapNumeros";
import { CapReels } from "./CapReels";
import { CapSistemas } from "./CapSistemas";
import { CapSites } from "./CapSites";
import { Capitulos } from "./Capitulos";
import { MENU, WHATSAPP_SITE } from "./conteudo";
import { PeixariaCapitulo } from "./PeixariaChapter";
import { Rodape } from "./Rodape";

/* Direção "Feira Remix", v2: revista de trabalhos em capítulos, um gesto por
   capítulo, tudo com material real (procedência em reports/v2-inventario.md).
   Página separada do site atual. */

export default function Prototipo() {
  // Só o menu e o topo vão no HTML pronto do build. O resto depende do tamanho
  // da tela e de "reduzir movimento", então entra depois que o React assume.
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <SprayFilter />
      <div className="grao">
        <Nav />
        <main>
          <Abertura />
          {montado && (
            <>
              <PeixariaCapitulo />
              <CapSites />
              <CapSistemas />
              <CapReels />
              <CapNumeros />
              <Capitulos />
            </>
          )}
        </main>
        {montado && <Rodape />}
      </div>
    </MotionConfig>
  );
}

/* Borda de tinta spray do lettering: ruído + deslocamento, aplicado só no nome. */
function SprayFilter() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <filter id="spray" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="4" result="ruido" />
        <feDisplacementMap in="SourceGraphic" in2="ruido" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full bg-papel/70 py-2 pl-4 pr-2 ring-1 ring-tinta/10 backdrop-blur-md">
        <a href="#topo" className="flex items-center gap-2 font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-tinta text-[13px] text-papel">FD</span>
          <span className="hidden text-[15px] sm:inline">Francisco Divino</span>
        </a>
        <div className="hidden items-center gap-6 text-[14px] text-tinta/70 md:flex">
          {MENU.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-tinta">
              {item.rotulo}
            </a>
          ))}
        </div>
        <a
          href={WHATSAPP_SITE}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-tinta px-4 py-2.5 text-[13px] font-semibold text-papel transition-transform active:scale-95 sm:text-[14px]"
        >
          Chamar no WhatsApp
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
