import { motion, MotionValue, useReducedMotion, useScroll } from "framer-motion";
import { useRef } from "react";
import { Sistema, SISTEMAS, Tela, ZAP } from "./conteudo";
import { BotaoZap, Cursor, MolduraCelular, MolduraNavegador, Secao } from "./ui";
import { useFaixa } from "./useFaixa";

/* 03 · Sistemas e apps. Gesto: o painel fica fixo e os sistemas passam na
   horizontal, um por tela, com cursores nomeados andando sobre as capturas
   reais. Todas as telas são capturas das telas públicas (as internas são
   fechadas por senha). "Reduzir movimento": os sistemas viram uma lista. */

const N = SISTEMAS.length;

export function CapSistemas() {
  const parado = useReducedMotion();
  return parado ? <SistemasLista /> : <SistemasTrilho />;
}

function SistemasTrilho() {
  const secaoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: secaoRef, offset: ["start start", "end end"] });
  const x = useFaixa(scrollYProgress, [0.06, 0.94], ["0%", `-${((N - 1) / N) * 100}%`]);
  const barra = useFaixa(scrollYProgress, [0.06, 0.94], [1 / N, 1]);

  return (
    <Secao id="sistemas" tom="floresta" z={4} rotulo="Sistemas e apps" style={{ height: `${N * 85 + 15}vh` }}>
      <div ref={secaoRef} className="absolute inset-0" aria-hidden="true" />
      <div className="sticky top-0 flex h-[100svh] min-h-[620px] flex-col overflow-x-clip pt-20 sm:pt-24">
        <Topo barra={barra} />
        <div className="relative min-h-0 flex-1">
          <motion.ol className="flex h-full" style={{ width: `${N * 100}%`, x }}>
            {SISTEMAS.map((sistema, indice) => (
              <li key={sistema.id} className="h-full" style={{ width: `${100 / N}%` }}>
                <Slide sistema={sistema} indice={indice} />
              </li>
            ))}
          </motion.ol>
        </div>
        <div className="flex justify-center px-5 pb-5 pt-2">
          <BotaoZap href={ZAP.sistemas} claro>
            Quero um sistema para minha loja
          </BotaoZap>
        </div>
      </div>
    </Secao>
  );
}

function Topo({ barra }: { barra?: MotionValue<number> }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-papel/70">03 · Sistemas e apps</p>
      <h2 className="titulo-capitulo mt-2 text-[clamp(1.9rem,4.6vw,3.4rem)]">O balcão, a cozinha e a entrega na mesma tela.</h2>
      {barra && (
        <div className="mt-4 flex items-center gap-3">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-papel/15">
            <motion.div className="h-full origin-left rounded-full bg-jambu" style={{ scaleX: barra }} />
          </div>
          <p className="font-mono text-[11px] text-papel/70">{N} sistemas · role para o lado</p>
        </div>
      )}
    </div>
  );
}

function Slide({ sistema, indice }: { sistema: Sistema; indice: number }) {
  return (
    <article className="mx-auto grid h-full max-w-6xl grid-rows-[auto_minmax(0,1fr)] gap-4 px-5 pb-2 pt-5 sm:px-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:grid-rows-1 lg:items-center lg:gap-12">
      <Texto sistema={sistema} indice={indice} />
      <Palco sistema={sistema} />
    </article>
  );
}

function Texto({ sistema, indice, completo = false }: { sistema: Sistema; indice: number; completo?: boolean }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <img src={sistema.adesivo} alt="" width={180} height={180} loading="lazy" className="h-12 w-12 shrink-0 drop-shadow-md sm:h-16 sm:w-16" />
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-papel/70">
          0{indice + 1}/0{N} · {sistema.lugar}
        </p>
      </div>
      <h3 className="mt-3 text-[clamp(1.5rem,3.4vw,2.4rem)] font-bold leading-none tracking-tight">{sistema.cliente}</h3>
      <p className={`mt-3 text-[16px] leading-snug text-papel/85 sm:text-[17px] sm:leading-relaxed ${completo ? "" : "line-clamp-3 lg:line-clamp-none"}`}>
        {sistema.oque}
      </p>
      <ul className={`mt-3 flex-wrap gap-1.5 ${completo ? "flex" : "hidden sm:flex"}`}>
        {sistema.partes.map((parte) => (
          <li key={parte} className="rounded-full bg-papel/10 px-3 py-1 font-mono text-[11px] text-papel/85 ring-1 ring-papel/15">
            {parte}
          </li>
        ))}
      </ul>
    </div>
  );
}

const ehLarga = (tela: Tela) => tela.tipo !== "celular";

/** Palco com as capturas: no computador, a tela larga + o celular por cima; no celular, só o celular. */
function Palco({ sistema }: { sistema: Sistema }) {
  const larga = sistema.telas.find(ehLarga);
  const celular = sistema.telas.find((tela) => !ehLarga(tela));

  return (
    <figure className="flex h-full min-h-0 flex-col">
      <div className="relative min-h-0 flex-1">
        {/* Celular (< 1024 px): uma tela, a mais alta que couber. */}
        <div className="flex h-full items-center justify-center lg:hidden">
          {celular ? (
            <MolduraCelular className="aspect-[390/844] h-full max-h-[480px]">
              <CapturaCelular tela={celular} cliente={sistema.cliente} />
              <Cursores sistema={sistema} />
            </MolduraCelular>
          ) : (
            larga && <CapturaLarga tela={larga} cliente={sistema.cliente} />
          )}
        </div>

        {/* Computador: as duas peças. */}
        <div className="relative hidden h-full lg:block">
          {larga && (
            <div className={`absolute left-0 top-1/2 -translate-y-1/2 ${celular ? "w-[80%]" : "w-full"}`}>
              <CapturaLarga tela={larga} cliente={sistema.cliente} />
            </div>
          )}
          {celular && (
            <div className={`absolute bottom-0 top-0 flex items-center ${larga ? "right-0" : "left-1/2 -translate-x-1/2"}`}>
              <MolduraCelular className="aspect-[390/844] h-[92%] max-h-[560px]">
                <CapturaCelular tela={celular} cliente={sistema.cliente} />
                <Cursores sistema={sistema} />
              </MolduraCelular>
            </div>
          )}
          {!celular && <Cursores sistema={sistema} />}
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-[11px] leading-relaxed text-papel/70">
        {/* No celular só aparece uma tela: a legenda acompanha. */}
        <span className="lg:hidden">{(celular ?? larga)?.legenda}</span>
        <span className="hidden lg:inline">{sistema.telas.map((tela) => tela.legenda).join(" · ")}</span>
      </figcaption>
    </figure>
  );
}

function Cursores({ sistema }: { sistema: Sistema }) {
  return (
    <>
      {sistema.cursores.map((cursor, indice) => (
        <Cursor key={cursor.nome} nome={cursor.nome} cor={cursor.cor} trilha={(indice + 1) as 1 | 2} />
      ))}
    </>
  );
}

function CapturaCelular({ tela, cliente }: { tela: Tela; cliente: string }) {
  return (
    <img
      src={tela.src}
      alt={`${cliente}: ${tela.legenda.toLowerCase()}`}
      width={tela.w}
      height={tela.h}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-top"
    />
  );
}

function CapturaLarga({ tela, cliente }: { tela: Tela; cliente: string }) {
  const alt = `${cliente}: ${tela.legenda.toLowerCase()}`;
  const img = (
    <img src={tela.src} alt={alt} width={tela.w} height={tela.h} loading="lazy" decoding="async" className="block h-auto w-full" />
  );
  if (tela.tipo === "impresso") {
    // Cardápio impresso: papel levemente torto, sem moldura de tela.
    return <div className="-rotate-2 overflow-hidden rounded-md bg-white shadow-[0_30px_60px_-25px_rgb(0_0_0/0.6)]">{img}</div>;
  }
  return <MolduraNavegador endereco={cliente}>{img}</MolduraNavegador>;
}

/* "Reduzir movimento": a mesma informação, em lista, sem pin. */
function SistemasLista() {
  return (
    <Secao id="sistemas" tom="floresta" z={4} rotulo="Sistemas e apps" className="pb-20 pt-24">
      <Topo />
      <ol className="mx-auto mt-10 flex max-w-6xl flex-col gap-16 px-5 sm:px-8">
        {SISTEMAS.map((sistema, indice) => (
          <li key={sistema.id} className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-center lg:gap-12">
            <Texto sistema={sistema} indice={indice} completo />
            <div className="h-[460px]">
              <Palco sistema={sistema} />
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-12 flex justify-center">
        <BotaoZap href={ZAP.sistemas} claro>
          Quero um sistema para minha loja
        </BotaoZap>
      </div>
    </Secao>
  );
}
