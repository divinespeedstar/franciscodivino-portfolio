import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ReactNode, useEffect, useRef, useState } from "react";
import { whatsappCom } from "./data";
import { useFaixa } from "./useFaixa";
import { CamadaCaixa, CamadaCardapio, CamadaIfood, CamadaMesas, DashboardTop } from "./PeixariaMock";

/* Capítulo "A Peixaria aberta": o painel real sobe do anel, ganha vida com
   cursores e avisos, se abre em camadas (vista explodida) e termina no número.
   Tudo é dirigido pela rolagem com motion values (sem setState por quadro). */

const PEDIDOS_30_DIAS = 1265;
const camadas = [
  { rotulo: "Painel ao vivo", detalhe: "salão + delivery" },
  { rotulo: "Mesas e comandas", detalhe: "20 mesas" },
  { rotulo: "Caixa e PDV", detalhe: "Pix, cartão, dinheiro" },
  { rotulo: "Sincronizador iFood", detalhe: "pedido cai sozinho" },
  { rotulo: "Cardápio digital", detalhe: "QR na mesa" },
];

function useTela() {
  const [tela, setTela] = useState(() => ({
    largura: typeof window === "undefined" ? 1440 : window.innerWidth,
    altura: typeof window === "undefined" ? 900 : window.innerHeight,
  }));

  useEffect(() => {
    const onResize = () => setTela({ largura: window.innerWidth, altura: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return tela;
}

export function PeixariaChapter() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? <PeixariaEstatica /> : <PeixariaAnimada />;
}

function PeixariaAnimada() {
  const sectionRef = useRef<HTMLElement>(null);
  const { largura, altura } = useTela();
  const compact = largura < 760;
  const W = compact ? 380 : 1120;
  const H = compact ? 640 : 680;
  const fit = Math.min((largura * 0.92) / W, (altura * (compact ? 0.66 : 0.72)) / H);
  const spacing = compact ? 120 : 150;

  const { scrollYProgress: p } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const [live, setLive] = useState(false);
  useMotionValueEvent(p, "change", (valor) => setLive(valor > 0.17 && valor < 0.5));

  // Fase 1: título do capítulo e o painel subindo (o anel "cai" nele).
  const tituloOpacity = useFaixa(p, [0, 0.1, 0.18], [1, 1, 0]);
  const tituloY = useFaixa(p, [0, 0.18], [0, -70]);
  const entradaScale = useFaixa(p, [0, 0.2], [0.5, 1]);
  const entradaY = useFaixa(p, [0, 0.2], [altura * 0.42, 0]);
  const clip = useFaixa(p, [0.02, 0.2], ["inset(10% 12% 10% 12% round 56px)", "inset(0% 0% 0% 0% round 22px)"]);

  // Fase 3: vista explodida.
  const ex = useFaixa(p, [0.5, 0.7], [0, 1]);
  const rotateX = useFaixa(ex, [0, 1], [0, compact ? 58 : 54]);
  const rotateZ = useFaixa(ex, [0, 1], [0, compact ? -6 : -11]);
  const grupoScale = useFaixa(ex, [0, 1], [1, compact ? 0.74 : 0.7]);
  const grupoY = useFaixa(p, [0.5, 0.7, 0.8, 0.9], [0, altura * 0.04, altura * 0.04, -altura * 0.16]);
  const legendaOpacity = useFaixa(p, [0.27, 0.32, 0.46, 0.5], [0, 1, 1, 0]);
  const explodidaOpacity = useFaixa(p, [0.58, 0.64, 0.8, 0.86], [0, 1, 1, 0]);

  // Fase 4: fundo escurece e o número aparece.
  const fundo = useFaixa(p, [0.78, 0.88], ["#F5F2EA", "#0C0D0B"]);
  const camadasOpacity = useFaixa(p, [0.84, 0.92], [1, compact ? 0.06 : 0.12]);
  const numeroOpacity = useFaixa(p, [0.86, 0.92], [0, 1]);
  const numeroY = useFaixa(p, [0.86, 0.94], [60, 0]);
  const contagem = useFaixa(p, [0.87, 0.96], [0, PEDIDOS_30_DIAS]);
  const contagemTexto = useTransform(contagem, (valor) => Math.round(valor).toLocaleString("pt-BR"));

  return (
    <section ref={sectionRef} id="peixaria" className="relative h-[560vh]" aria-labelledby="peixaria-titulo">
      <motion.div className="sticky top-0 h-[100svh] overflow-clip" style={{ backgroundColor: fundo }}>
        {/* Título do capítulo */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[10vh] z-20 px-6 text-center"
          style={{ opacity: tituloOpacity, y: tituloY }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-tinta/55 sm:text-xs">
            Capítulo 01 · Peixaria Tempero & Cia
          </p>
          <h2 id="peixaria-titulo" className="titulo-capitulo mx-auto mt-4 max-w-[15ch] text-[clamp(2.4rem,6.4vw,5.6rem)]">
            Uma peixaria de 20 mesas, <span className="mr-[0.12em] font-caveat text-[1.1em] font-semibold text-rio">aberta</span> por dentro.
          </h2>
        </motion.div>

        {/* Palco 3D */}
        <div className="absolute inset-0 grid place-items-center" style={{ perspective: "1800px" }}>
          <motion.div style={{ y: entradaY, scale: entradaScale, transformStyle: "preserve-3d" }}>
            <div style={{ width: W, height: H, transform: `scale(${fit})`, transformStyle: "preserve-3d" }}>
              <motion.div
                className="relative h-full w-full"
                style={{ rotateX, rotateZ, scale: grupoScale, y: grupoY, transformStyle: "preserve-3d" }}
              >
                <Camada indice={4} ex={ex} spacing={spacing} opacity={camadasOpacity}>
                  <CamadaCardapio compact={compact} />
                </Camada>
                <Camada indice={3} ex={ex} spacing={spacing} opacity={camadasOpacity}>
                  <CamadaIfood compact={compact} />
                </Camada>
                <Camada indice={2} ex={ex} spacing={spacing} opacity={camadasOpacity}>
                  <CamadaCaixa compact={compact} />
                </Camada>
                <Camada indice={1} ex={ex} spacing={spacing} opacity={camadasOpacity}>
                  <CamadaMesas compact={compact} />
                </Camada>
                <Camada indice={0} ex={ex} spacing={spacing} opacity={camadasOpacity} clip={clip}>
                  <DashboardTop compact={compact} live={live} />
                </Camada>

                {camadas.map((camada, indice) => (
                  <Etiqueta key={camada.rotulo} indice={indice} ex={ex} spacing={spacing} opacity={explodidaOpacity} compact={compact}>
                    <span className="font-mono text-[13px] text-tinta/50">0{indice + 1}</span>
                    <span className="text-[17px] font-semibold">{camada.rotulo}</span>
                    {!compact && <span className="font-mono text-[12px] text-tinta/50">{camada.detalhe}</span>}
                  </Etiqueta>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Legenda da fase ao vivo */}
        <motion.p
          className="absolute inset-x-0 bottom-[5vh] z-20 mx-auto max-w-[min(92vw,720px)] px-4 text-center font-mono text-[11px] leading-relaxed text-tinta/60 sm:text-xs"
          style={{ opacity: legendaOpacity }}
        >
          O cliente pede pelo QR da mesa ou pelo WhatsApp, a IA confirma, o iFood entra sozinho e o garçom fecha a
          comanda no Pix. Interface ilustrativa baseada no sistema real.
        </motion.p>

        {/* Legenda da vista explodida */}
        <motion.p
          className="absolute inset-x-0 top-[7vh] z-20 px-6 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-tinta/60 sm:text-xs"
          style={{ opacity: explodidaOpacity }}
        >
          5 camadas · 1 sistema feito sob medida
        </motion.p>

        {/* Número final */}
        <motion.div
          className="absolute inset-x-0 bottom-[12vh] z-30 px-6 text-center text-papel"
          style={{ opacity: numeroOpacity, y: numeroY }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-nevoa sm:text-xs">Em 30 dias, pelo sistema</p>
          <p className="titulo-capitulo mt-2 text-[clamp(4.5rem,17vw,15rem)] leading-[0.8] text-urucum" aria-hidden="true">
            <motion.span className="tabular-nums">{contagemTexto}</motion.span>
          </p>
          <p className="sr-only">1.265 pedidos pagos</p>
          <p className="mt-3 text-[clamp(1.1rem,2.4vw,1.8rem)] font-semibold">pedidos pagos passaram pelo painel</p>
          <p className="mx-auto mt-2 max-w-[44ch] font-mono text-[11px] leading-relaxed text-nevoa sm:text-xs">
            registro de 20/09/2026 · cerca de 42 por dia · ~9.427 pedidos no total até 10/10/2026
          </p>
          <a
            href={whatsappCom("Oi, Francisco! Vi o case da Peixaria no seu site e quero um sistema assim no meu negócio.")}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-papel px-6 py-3.5 text-[15px] font-semibold text-tinta transition-transform active:scale-95"
          >
            Quero isso no meu negócio
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Camada({
  indice,
  ex,
  spacing,
  opacity,
  clip,
  children,
}: {
  indice: number;
  ex: MotionValue<number>;
  spacing: number;
  opacity: MotionValue<number>;
  clip?: MotionValue<string>;
  children: ReactNode;
}) {
  // Camada 0 fica no alto (z positivo), as outras descem. Centrado em 2 para
  // o bloco explodido continuar no meio da tela.
  const z = useTransform(ex, (valor) => (2 - indice) * valor * spacing);
  // As camadas de baixo só aparecem quando a explosão começa (antes ficariam
  // no mesmo plano do painel e piscariam).
  const visivel = useFaixa(ex, [0, 0.05], [indice === 0 ? 1 : 0, 1]);
  const opacidade = useTransform([visivel, opacity], ([a, b]) => (a as number) * (b as number));

  return (
    <motion.div className="absolute inset-0" style={{ z, opacity: opacidade, clipPath: clip }}>
      {children}
    </motion.div>
  );
}

function Etiqueta({
  indice,
  ex,
  spacing,
  opacity,
  compact,
  children,
}: {
  indice: number;
  ex: MotionValue<number>;
  spacing: number;
  opacity: MotionValue<number>;
  compact: boolean;
  children: ReactNode;
}) {
  const z = useTransform(ex, (valor) => (2 - indice) * valor * spacing + 1);

  // O transform do Framer (z) substituiria classes translate do Tailwind, então
  // o posicionamento fora da camada usa right/left calculados, não translate.
  return (
    <motion.div
      className={`absolute flex items-center gap-3 whitespace-nowrap ${compact ? "-top-5 left-4" : "right-[calc(100%+12px)] top-1/2 -mt-6"}`}
      style={{ z, opacity }}
    >
      <span className="flex items-center gap-3 rounded-full bg-white/90 px-4 py-2 text-tinta shadow-lg ring-1 ring-tinta/10">{children}</span>
      {!compact && <span className="h-px w-14 bg-tinta/40" />}
    </motion.div>
  );
}

/* Versão para quem pediu "reduzir movimento": tudo visível, sem pin nem 3D. */
function PeixariaEstatica() {
  return (
    <section id="peixaria" className="bg-papel px-5 py-24 sm:px-10" aria-labelledby="peixaria-titulo">
      <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-tinta/55">Capítulo 01 · Peixaria Tempero & Cia</p>
      <h2 id="peixaria-titulo" className="titulo-capitulo mx-auto mt-4 max-w-[15ch] text-center text-[clamp(2.4rem,6.4vw,5.6rem)]">
        Uma peixaria de 20 mesas, aberta por dentro.
      </h2>
      <div className="mx-auto mt-12 aspect-[1120/680] w-full max-w-5xl">
        <DashboardTop compact={false} live={false} />
      </div>
      <ol className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-5">
        {camadas.map((camada, indice) => (
          <li key={camada.rotulo} className="rounded-2xl bg-white p-4 ring-1 ring-tinta/10">
            <span className="font-mono text-xs text-tinta/50">0{indice + 1}</span>
            <p className="mt-1 font-semibold">{camada.rotulo}</p>
            <p className="font-mono text-xs text-tinta/55">{camada.detalhe}</p>
          </li>
        ))}
      </ol>
      <div className="mx-auto mt-14 max-w-3xl rounded-[32px] bg-breu p-10 text-center text-papel">
        <p className="titulo-capitulo text-[clamp(4rem,14vw,10rem)] leading-none text-urucum">1.265</p>
        <p className="mt-2 text-xl font-semibold">pedidos pagos passaram pelo painel em 30 dias</p>
        <p className="mt-2 font-mono text-xs text-nevoa">registro de 20/09/2026 · ~9.427 pedidos no total até 10/10/2026</p>
      </div>
    </section>
  );
}
