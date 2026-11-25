import { motion, MotionConfig, useScroll } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { servicos, WHATSAPP, whatsappCom } from "./data";
import { OrbitRing } from "./OrbitRing";
import { useFaixa } from "./useFaixa";
import { PeixariaChapter } from "./PeixariaChapter";

/* Protótipo da direção "Feira Remix": hero com anel orbital de adesivos
   (trabalhos reais) + capítulo 01 da Peixaria. Página separada do site atual. */

export default function Prototipo() {
  return (
    <MotionConfig reducedMotion="user">
      <SprayFilter />
      <div className="grao">
        <Nav />
        <main>
          <Hero />
          <PeixariaChapter />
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

function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const conteudoOpacity = useFaixa(scrollYProgress, [0, 0.45], [1, 0]);
  const conteudoY = useFaixa(scrollYProgress, [0, 0.5], [0, -80]);

  const linhas = ["Francisco", "Divino"];

  return (
    <section
      id="topo"
      ref={sectionRef}
      className="papel-quadriculado relative h-[100svh] min-h-[640px] select-none overflow-clip"
      style={{ touchAction: "pan-y" }}
    >
      <OrbitRing progress={scrollYProgress} dragArea={sectionRef} />

      <motion.div
        className="relative z-20 flex h-full flex-col items-center justify-center px-5 text-center"
        style={{ opacity: conteudoOpacity, y: conteudoY }}
      >
        <h1 className="letreiro mt-10 text-[clamp(3.4rem,min(13.5vw,17svh),11.5rem)]">
          {linhas.map((linha, indice) => (
            <motion.span
              key={linha}
              className="block"
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.15 + indice * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {linha}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="-mt-1 font-caveat text-[clamp(1.7rem,3.6vw,2.8rem)] font-semibold text-rio sm:-mt-3"
          initial={{ opacity: 0, rotate: -8, scale: 0.9 }}
          animate={{ opacity: 1, rotate: -4, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.55, type: "spring", stiffness: 200, damping: 14 }}
        >
          feito no Pará, com IA
        </motion.p>

        <motion.p
          className="mt-4 max-w-[34ch] text-[15px] leading-snug text-tinta/70 sm:text-[17px]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          Apps, sistemas, robôs de WhatsApp e Reels com IA para negócios reais. Os adesivos girando são clientes de verdade.
        </motion.p>

        <motion.div
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.82 }}
        >
          <motion.a
            href={whatsappCom("Oi, Francisco! Vim pelo seu site e quero colocar IA no meu negócio.")}
            target="_blank"
            rel="noreferrer"
            className="cta-luz inline-flex items-center gap-2 rounded-full bg-tinta px-6 py-3.5 text-[15px] font-semibold text-papel"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            Chamar no WhatsApp
            <ArrowUpRight size={18} aria-hidden="true" />
          </motion.a>
          <a
            href="#peixaria"
            className="inline-flex items-center gap-2 rounded-full bg-papel/80 px-5 py-3.5 text-[15px] font-semibold ring-1 ring-tinta/20 backdrop-blur transition-colors hover:bg-white"
          >
            Ver a IA trabalhando
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </motion.div>

        <motion.ul
          className="mt-6 hidden max-w-2xl flex-wrap justify-center gap-2 [@media(min-width:640px)_and_(min-height:820px)]:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {servicos.map((servico) => (
            <li key={servico} className="rounded-full bg-white/70 px-3 py-1.5 font-mono text-[11px] text-tinta/70 ring-1 ring-tinta/10">
              {servico}
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <p className="pointer-events-none absolute bottom-4 left-1/2 z-40 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.2em] text-tinta/45">
        arraste para girar · role para abrir
      </p>
    </section>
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
