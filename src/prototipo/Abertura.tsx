import { motion, MotionValue, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { whatsappCom } from "./data";
import { OrbitRing } from "./OrbitRing";
import { PeixariaEstatica, PeixariaPalco } from "./PeixariaChapter";
import { useFaixa } from "./useFaixa";

/* Abertura: topo + capítulo 01 da Peixaria num único palco fixo, sem corte.
   O anel de adesivos gira em volta do nome; ao rolar, o texto sai, o anel vira
   um redemoinho e é sugado para o centro, onde o painel da Peixaria nasce.
   Um só trilho de rolagem dirige as duas partes. */

// Distâncias de rolagem de cada parte (em vh). O palco fixo soma mais 100vh.
const TOPO_VH = 130;
const PEIXARIA_VH = 460;
const CORTE = TOPO_VH / (TOPO_VH + PEIXARIA_VH);

export function Abertura() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? <AberturaEstatica /> : <AberturaAnimada />;
}

function AberturaAnimada() {
  const trilhoRef = useRef<HTMLElement>(null);
  const palcoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trilhoRef, offset: ["start start", "end end"] });

  // Topo: 0 → 1 na primeira parte do trilho. Peixaria: 0 → 1 no resto, e
  // negativa durante o topo (é quando o painel começa a nascer).
  const topo = useTransform(scrollYProgress, (v) => Math.min(1, Math.max(0, v / CORTE)));
  const peixaria = useTransform(scrollYProgress, (v) => (v - CORTE) / (1 - CORTE));

  const fundo = useFaixa(peixaria, [0.78, 0.88], ["#F5F2EA", "#0C0D0B"]);
  const gradeOpacity = useFaixa(peixaria, [0.74, 0.84], [1, 0]);

  return (
    <section
      ref={trilhoRef}
      id="topo"
      className="relative"
      style={{ height: `${100 + TOPO_VH + PEIXARIA_VH}vh` }}
      aria-labelledby="topo-titulo"
    >
      {/* Âncora do menu "Trabalhos": início do capítulo da Peixaria. */}
      <span id="peixaria" className="absolute left-0" style={{ top: `${TOPO_VH}vh` }} aria-hidden="true" />

      <motion.div
        ref={palcoRef}
        className="sticky top-0 h-[100svh] min-h-[600px] select-none overflow-clip"
        style={{ backgroundColor: fundo, touchAction: "pan-y" }}
      >
        <motion.div className="quadriculado pointer-events-none absolute inset-0" style={{ opacity: gradeOpacity }} aria-hidden="true" />

        <PeixariaPalco p={peixaria} />

        <div className="pointer-events-none absolute inset-0 z-40">
          <OrbitRing progress={topo} dragArea={palcoRef} />
          <ConteudoTopo progresso={topo} />
        </div>
      </motion.div>
    </section>
  );
}

function ConteudoTopo({ progresso }: { progresso: MotionValue<number> }) {
  const opacity = useFaixa(progresso, [0, 0.32], [1, 0]);
  const y = useFaixa(progresso, [0, 0.4], [0, -70]);
  const scale = useFaixa(progresso, [0, 0.4], [1, 0.94]);
  const dicaOpacity = useFaixa(progresso, [0, 0.08], [1, 0]);
  // Depois que o texto some, ele não pode mais receber cliques por cima do painel.
  const pointerEvents = useTransform(progresso, (v) => (v > 0.3 ? "none" : "auto"));

  return (
    <>
      <motion.div
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-5 text-center"
        style={{ opacity, y, scale, pointerEvents }}
      >
        <TextoTopo />
      </motion.div>
      <motion.p
        className="absolute bottom-4 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-papel/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-tinta/60 ring-1 ring-tinta/10 backdrop-blur-sm"
        style={{ opacity: dicaOpacity }}
      >
        clientes reais em órbita · role para abrir
      </motion.p>
    </>
  );
}

/* Topo enxuto, como a Ardot: nome, uma frase e um botão. Quem são os adesivos
   fica na lista oculta do anel (leitores de tela) e na dica do rodapé. */
function TextoTopo() {
  const linhas = ["Francisco", "Divino"];

  return (
    <>
      <h1 id="topo-titulo" className="letreiro text-[clamp(3.6rem,min(22vw,18svh),12.5rem)]">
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
        className="-mt-1 font-caveat text-[clamp(1.8rem,3.8vw,3rem)] font-semibold text-rio sm:-mt-3"
        initial={{ opacity: 0, rotate: -8, scale: 0.9 }}
        animate={{ opacity: 1, rotate: -4, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.55, type: "spring", stiffness: 200, damping: 14 }}
      >
        IA de verdade, feita no Pará
      </motion.p>

      <motion.a
        href={whatsappCom("Oi, Francisco! Vim pelo seu site e quero colocar IA no meu negócio.")}
        target="_blank"
        rel="noreferrer"
        className="cta-luz pointer-events-auto mt-7 inline-flex items-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold text-papel sm:text-base"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 400, damping: 22, delay: 0.75 }}
      >
        Quero IA no meu negócio
        <ArrowUpRight size={18} aria-hidden="true" />
      </motion.a>
    </>
  );
}

/* "Reduzir movimento": topo parado (anel estático) e a Peixaria em blocos. */
function AberturaEstatica() {
  const secaoRef = useRef<HTMLElement>(null);
  const parado = useMotionValue(0);

  return (
    <>
      <section
        ref={secaoRef}
        id="topo"
        className="quadriculado relative h-[100svh] min-h-[600px] select-none overflow-clip bg-papel"
        aria-labelledby="topo-titulo"
      >
        <OrbitRing progress={parado} dragArea={secaoRef} />
        <div className="relative z-20 flex h-full flex-col items-center justify-center px-5 text-center">
          <TextoTopo />
        </div>
      </section>
      <PeixariaEstatica />
    </>
  );
}
