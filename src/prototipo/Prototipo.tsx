import { MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Abertura } from "./Abertura";
import { WHATSAPP } from "./data";

/* Protótipo da direção "Feira Remix": topo com anel orbital de adesivos 3D
   (clientes reais) que vira o capítulo 01 da Peixaria. Página separada do site atual. */

export default function Prototipo() {
  return (
    <MotionConfig reducedMotion="user">
      <SprayFilter />
      <div className="grao">
        <Nav />
        <main>
          <Abertura />
          <Proximos />
        </main>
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
          <a href="#peixaria" className="transition-colors hover:text-tinta">Trabalhos</a>
          <a href="#proximos" className="transition-colors hover:text-tinta">IA ao vivo</a>
          <a href="#proximos" className="transition-colors hover:text-tinta">Reels</a>
        </div>
        <a
          href={WHATSAPP}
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

function Proximos() {
  const capitulos = [
    ["02", "Do pedido ao resultado", "briefing → Reel, foto crua → foto com IA, mensagem → pedido no painel"],
    ["03", "A IA atendendo agora", "WhatsApp roteirizado, com a IA “pensando” em verde-jambu"],
    ["04", "Serviços", "bento com adesivos vazando e a linha do pedido se desenhando"],
    ["05", "Estúdio de Reels", "SK Store, Coisas di Criança, Top Cell, Araújo e Ice Pop em 9:16"],
    ["06", "Magic Food", "caixa de prompt e cortina antes/depois"],
  ];

  return (
    <section id="proximos" className="relative z-10 -mt-12 rounded-t-[48px] bg-papel px-5 pb-24 pt-20 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-tinta/55">Protótipo · próximos capítulos</p>
        <h2 className="titulo-capitulo mt-4 max-w-[16ch] text-[clamp(2.2rem,5.6vw,4.6rem)]">
          O resto da feira chega na próxima etapa.
        </h2>
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {capitulos.map(([numero, nome, descricao]) => (
            <li key={numero} className="rounded-[28px] bg-white p-6 ring-1 ring-tinta/10">
              <span className="font-mono text-xs text-tinta/50">{numero}</span>
              <p className="mt-2 text-xl font-semibold">{nome}</p>
              <p className="mt-2 text-[15px] leading-snug text-tinta/60">{descricao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
