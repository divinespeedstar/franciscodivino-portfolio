import { motion, MotionValue, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { PointerEvent } from "react";
import { SERVICOS, STACK, ZAP } from "./conteudo";
import { BotaoZap, Cabecalho, Secao } from "./ui";

/* 08 · Serviços. Gesto: bento com adesivos vazando das bordas que seguem o
   ponteiro, cada um numa profundidade (só no computador; no toque ficam
   parados, já vazando). 09 · Stack: faixa discreta, só nomes, só o que está
   no código dos projetos. */

// Posição do adesivo em cada carta (vaza por um canto diferente).
const CANTOS = [
  "-right-5 -top-10 w-32 sm:w-40 rotate-6",
  "-right-4 -top-9 w-24 -rotate-6",
  "-left-4 -top-8 w-20 rotate-12",
  "-right-3 -top-9 w-20 -rotate-12",
  "-right-4 -top-10 w-24 rotate-3",
  "-right-5 -bottom-10 w-24 -rotate-6",
];
const GRADE = [
  "col-span-2 lg:row-span-2 min-h-[260px] lg:min-h-[420px]",
  "col-span-2",
  "col-span-1",
  "col-span-1",
  "col-span-2",
  "col-span-2",
];

export function CapServicos() {
  const parado = useReducedMotion() ?? false;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 120, damping: 18, mass: 0.4 });

  const mover = (evento: PointerEvent<HTMLDivElement>) => {
    if (parado || evento.pointerType !== "mouse") return;
    const caixa = evento.currentTarget.getBoundingClientRect();
    mx.set((evento.clientX - caixa.left) / caixa.width - 0.5);
    my.set((evento.clientY - caixa.top) / caixa.height - 0.5);
  };

  return (
    <Secao id="servicos" tom="papel" z={9} rotulo="Serviços" className="quadriculado px-5 pb-28 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto max-w-6xl" onPointerMove={mover} onPointerLeave={() => (mx.set(0), my.set(0))}>
        <Cabecalho numero="08" rotulo="Serviços" titulo="O que eu faço, com a prova do lado.">
          Cada serviço aponta para um trabalho que está nesta página.
        </Cabecalho>
        <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-5 lg:gap-y-14">
          {SERVICOS.map((servico, indice) => (
            <li key={servico.nome} className={`relative flex flex-col justify-end rounded-[40px] p-5 sm:p-6 ${servico.cor} ${GRADE[indice]}`}>
              <Adesivo src={servico.adesivo} classe={CANTOS[indice]} x={sx} y={sy} profundidade={18 + indice * 6} parado={parado} />
              <h3 className={`font-bold leading-none tracking-tight ${indice === 0 ? "text-[clamp(1.9rem,4.4vw,3.2rem)]" : "text-[22px] sm:text-[26px]"}`}>
                {servico.nome}
              </h3>
              <p className="mt-2 max-w-[38ch] text-[15px] leading-snug opacity-85">{servico.prova}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14">
          <BotaoZap href={ZAP.servicos}>Pedir um orçamento</BotaoZap>
        </div>
      </div>
    </Secao>
  );
}

function Adesivo({
  src,
  classe,
  x,
  y,
  profundidade,
  parado,
}: {
  src: string;
  classe: string;
  x: MotionValue<number>;
  y: MotionValue<number>;
  profundidade: number;
  parado: boolean;
}) {
  const dx = useTransform(x, (v) => v * profundidade);
  const dy = useTransform(y, (v) => v * profundidade);
  return (
    <motion.img
      src={src}
      alt=""
      width={180}
      height={180}
      loading="lazy"
      draggable={false}
      className={`pointer-events-none absolute z-10 h-auto drop-shadow-[0_10px_14px_rgb(17_17_17/0.22)] ${classe}`}
      style={parado ? undefined : { x: dx, y: dy }}
    />
  );
}

export function CapStack() {
  const itens = [...STACK, ...STACK];
  return (
    <Secao id="stack" tom="tinta" z={10} rotulo="Ferramentas" className="pb-20 pt-14">
      <p className="px-5 text-center font-mono text-xs uppercase tracking-[0.25em] text-papel/70 sm:px-8">
        09 · Ferramentas que estão no código dos projetos
      </p>
      <div className="faixa mt-6 overflow-hidden">
        <ul className="faixa-trilho flex w-max gap-3">
          {itens.map((nome, indice) => (
            <li
              key={`${nome}-${indice}`}
              aria-hidden={indice >= STACK.length ? true : undefined}
              className="whitespace-nowrap rounded-full px-4 py-2 font-mono text-[13px] text-papel/85 ring-1 ring-papel/20"
            >
              {nome}
            </li>
          ))}
        </ul>
      </div>
    </Secao>
  );
}
