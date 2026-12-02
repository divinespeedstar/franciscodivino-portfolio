import {
  motion,
  MotionValue,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ReactNode, useEffect, useRef, useState } from "react";
import { PEIXARIA, whatsappCom } from "./conteudo";
import { useFaixa } from "./useFaixa";
import { CamadaCaixa, CamadaCardapio, CamadaIfood, CamadaMesas, DashboardTop } from "./PeixariaMock";

/* Caso 01 · Peixaria Tempero & Cia, em no máximo 150vh (era 690vh).
   O número real fica fixo e visível o tempo todo; a rolagem só abre o painel
   em camadas (vista explodida). Nada de setState em scroll ou resize:
   - escala do painel: motion value recalculado no resize;
   - layout celular/desktop: matchMedia, que só avisa ao cruzar o breakpoint;
   - painel "ao vivo": useInView (muda só ao entrar/sair da tela). */

const ALTURA_VH = 150;

const camadas = [
  { rotulo: "Painel ao vivo", detalhe: "salão + delivery" },
  { rotulo: "Mesas e comandas", detalhe: "20 mesas" },
  { rotulo: "Caixa e PDV", detalhe: "Pix, cartão, dinheiro" },
  { rotulo: "Sincronizador iFood", detalhe: "pedido cai sozinho" },
  { rotulo: "Cardápio digital", detalhe: "QR na mesa" },
];

const MENSAGEM = "Oi Francisco, vi o caso da Peixaria Tempero & Cia no seu site e quero um sistema assim.";

export function PeixariaCapitulo() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? <PeixariaEstatica /> : <PeixariaAnimada />;
}

function useCompacto() {
  const consulta = "(max-width: 759px)";
  const [compacto, setCompacto] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia(consulta).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(consulta);
    const onChange = (event: MediaQueryListEvent) => setCompacto(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return compacto;
}

function Numero() {
  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <p className="titulo-capitulo text-[clamp(3.6rem,13vw,7.5rem)] leading-[0.85] text-urucum">{PEIXARIA.pedidos30Dias}</p>
      <p className="mt-1 text-[clamp(1rem,2.2vw,1.4rem)] font-semibold">
        pedidos pagos em 30 dias pelo sistema = {PEIXARIA.faturamento30Dias}
      </p>
      <p className="mt-1 font-mono text-[11px] text-nevoa sm:text-xs">
        {PEIXARIA.registro} · {PEIXARIA.totalPedidos}
      </p>
    </motion.div>
  );
}

function Cabecalho() {
  return (
    <div className="px-5 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-nevoa sm:text-xs">01 · {PEIXARIA.cliente}</p>
      <h2 id="peixaria-titulo" className="titulo-capitulo mx-auto mt-2 max-w-[22ch] text-[clamp(1.5rem,3.6vw,2.6rem)] text-papel">
        Mesas, caixa, cardápio e iFood num sistema só.
      </h2>
    </div>
  );
}

function PeixariaAnimada() {
  const secaoRef = useRef<HTMLElement>(null);
  const palcoRef = useRef<HTMLDivElement>(null);
  const compacto = useCompacto();
  const W = compacto ? 380 : 1120;
  const H = compacto ? 640 : 680;
  const espaco = compacto ? 120 : 150;

  // Escala do painel para caber na tela: motion value, sem re-render.
  const escala = useMotionValue(0.6);
  useEffect(() => {
    const atualizar = () => {
      escala.set(Math.min((window.innerWidth * 0.92) / W, (window.innerHeight * (compacto ? 0.5 : 0.52)) / H));
    };
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, [W, H, compacto, escala]);

  const aoVivo = useInView(palcoRef, { amount: 0.4 });

  const { scrollYProgress } = useScroll({ target: secaoRef, offset: ["start start", "end end"] });
  const ex = useFaixa(scrollYProgress, [0.12, 0.85], [0, 1]);
  const rotateX = useFaixa(ex, [0, 1], [0, compacto ? 56 : 52]);
  const rotateZ = useFaixa(ex, [0, 1], [0, compacto ? -6 : -10]);
  const grupoEscala = useFaixa(ex, [0, 1], [1, compacto ? 0.78 : 0.74]);
  const etiquetas = useFaixa(ex, [0.35, 0.7], [0, 1]);

  return (
    <section
      ref={secaoRef}
      id="peixaria"
      className="secao relative -mt-12 rounded-t-[44px] bg-breu text-papel sm:rounded-t-[60px]"
      style={{ height: `${ALTURA_VH}vh`, zIndex: 2 }}
      aria-labelledby="peixaria-titulo"
    >
      <div className="sticky top-0 flex h-[100svh] min-h-[600px] flex-col items-center gap-3 overflow-clip pt-20 sm:gap-5 sm:pt-24">
        <Cabecalho />
        <Numero />
        {/* O painel tem tamanho fixo e é só escalado: fica fora do fluxo
            (absoluto, centrado) para o tamanho real não empurrar o número. */}
        <div ref={palcoRef} className="relative min-h-0 w-full flex-1" style={{ perspective: "1800px" }}>
          <motion.div
            className="absolute left-1/2 top-1/2"
            style={{ width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2, scale: escala, transformStyle: "preserve-3d" }}
          >
            <motion.div
              className="relative h-full w-full"
              style={{ rotateX, rotateZ, scale: grupoEscala, transformStyle: "preserve-3d" }}
            >
              <Camada indice={4} ex={ex} espaco={espaco}>
                <CamadaCardapio compact={compacto} />
              </Camada>
              <Camada indice={3} ex={ex} espaco={espaco}>
                <CamadaIfood compact={compacto} />
              </Camada>
              <Camada indice={2} ex={ex} espaco={espaco}>
                <CamadaCaixa compact={compacto} />
              </Camada>
              <Camada indice={1} ex={ex} espaco={espaco}>
                <CamadaMesas compact={compacto} />
              </Camada>
              <Camada indice={0} ex={ex} espaco={espaco}>
                <DashboardTop compact={compacto} live={aoVivo} />
              </Camada>
              {camadas.map((camada, indice) => (
                <Etiqueta key={camada.rotulo} indice={indice} ex={ex} espaco={espaco} opacity={etiquetas} compacto={compacto}>
                  <span className="font-mono text-[13px] text-tinta/60">0{indice + 1}</span>
                  <span className="text-[17px] font-semibold">{camada.rotulo}</span>
                  {!compacto && <span className="font-mono text-[12px] text-tinta/60">{camada.detalhe}</span>}
                </Etiqueta>
              ))}
            </motion.div>
          </motion.div>
        </div>
        <div className="flex flex-col items-center gap-2 px-5 pb-16">
          <a
            href={whatsappCom(MENSAGEM)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-papel px-6 py-3.5 text-[15px] font-semibold text-tinta transition-transform active:scale-95"
          >
            Quero um sistema assim
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="max-w-[60ch] text-center font-mono text-[10px] leading-relaxed text-nevoa sm:text-[11px]">
            Interface ilustrativa baseada no sistema real; o número acima é o registrado no sistema.
          </p>
        </div>
      </div>
    </section>
  );
}

function Camada({ indice, ex, espaco, children }: { indice: number; ex: MotionValue<number>; espaco: number; children: ReactNode }) {
  // Camada 0 fica no alto (z positivo), as outras descem. Centrado em 2 para
  // o bloco explodido continuar no meio do palco.
  const z = useTransform(ex, (valor) => (2 - indice) * valor * espaco);
  // As camadas de baixo só aparecem quando a explosão começa (antes ficariam
  // no mesmo plano do painel e piscariam).
  const opacity = useFaixa(ex, [0, 0.05], [indice === 0 ? 1 : 0, 1]);
  return (
    <motion.div className="absolute inset-0" style={{ z, opacity }}>
      {children}
    </motion.div>
  );
}

function Etiqueta({
  indice,
  ex,
  espaco,
  opacity,
  compacto,
  children,
}: {
  indice: number;
  ex: MotionValue<number>;
  espaco: number;
  opacity: MotionValue<number>;
  compacto: boolean;
  children: ReactNode;
}) {
  const z = useTransform(ex, (valor) => (2 - indice) * valor * espaco + 1);
  // O transform do Framer (z) substituiria classes translate do Tailwind, então
  // o posicionamento fora da camada usa right/left calculados, não translate.
  return (
    <motion.div
      className={`absolute flex items-center gap-3 whitespace-nowrap ${compacto ? "-top-5 left-4" : "right-[calc(100%+12px)] top-1/2 -mt-6"}`}
      style={{ z, opacity }}
      aria-hidden="true"
    >
      <span className="flex items-center gap-3 rounded-full bg-white px-4 py-2 text-tinta shadow-lg ring-1 ring-tinta/10">{children}</span>
      {!compacto && <span className="h-px w-14 bg-papel/40" />}
    </motion.div>
  );
}

/* Versão para quem pediu "reduzir movimento": tudo visível, sem pin nem 3D. */
export function PeixariaEstatica() {
  const compacto = useCompacto();
  return (
    <section id="peixaria" className="secao relative z-[2] -mt-12 rounded-t-[44px] bg-breu px-5 pb-24 pt-20 text-papel sm:rounded-t-[60px] sm:px-10" aria-labelledby="peixaria-titulo">
      <Cabecalho />
      <div className="mt-8">
        <Numero />
      </div>
      <div className={`mx-auto mt-10 w-full ${compacto ? "aspect-[380/640] max-w-[380px]" : "aspect-[1120/680] max-w-5xl"}`}>
        <DashboardTop compact={compacto} live={false} />
      </div>
      <ol className="mx-auto mt-8 grid max-w-5xl gap-3 sm:grid-cols-5">
        {camadas.map((camada, indice) => (
          <li key={camada.rotulo} className="rounded-2xl bg-white p-4 text-tinta">
            <span className="font-mono text-xs text-tinta/60">0{indice + 1}</span>
            <p className="mt-1 font-semibold">{camada.rotulo}</p>
            <p className="font-mono text-xs text-tinta/70">{camada.detalhe}</p>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-6 max-w-[60ch] text-center font-mono text-[11px] leading-relaxed text-nevoa">
        Interface ilustrativa baseada no sistema real; o número acima é o registrado no sistema.
      </p>
      <div className="mt-10 flex justify-center">
        <a
          href={whatsappCom(MENSAGEM)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-papel px-6 py-3.5 text-[15px] font-semibold text-tinta"
        >
          Quero um sistema assim
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
