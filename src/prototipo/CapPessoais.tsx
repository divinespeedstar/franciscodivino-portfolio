import { motion, useReducedMotion, useScroll } from "framer-motion";
import { ReactNode, useRef } from "react";
import { adesivo, KIT_ADESIVOS, PESSOAIS, TOTAL_REELS } from "./conteudo";
import { Cabecalho, Secao } from "./ui";
import { useFaixa } from "./useFaixa";

/* 07 · Projetos pessoais. Gesto: caderno anotado. Cada projeto é uma folha
   com o material de verdade (trecho do código, a folha de adesivos gerada, a
   pesquisa), e uma anotação à mão se desenha com a rolagem, apontando o que
   importa. "Reduzir movimento": as anotações já aparecem desenhadas. */

// Trecho literal de ~/Documents/top-cell/codigo-video/Showroom3D.tsx (linhas 2–4 e 10–12).
const TRECHO_SHOWROOM = `import {Easing, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
…
// Showroom tech: cada produto (fora da caixa) num pedestal com anel neon, revelado por um SCAN de luz de baixo
// para cima (plano de corte + anel ciano) e dissolvido para cima na saída. Giro máximo ≈ ±12°, sem produtos se
// tocando (posições fixas por pedestal). Tudo em função do tempo da locução — determinístico.`;

// Comandos do arte/adesivos/README.md e o começo literal do arte/adesivos/estilo.txt.
const TRECHO_ADESIVOS = `$ python3 gerar.py todos
$ python3 processar.py todos
→ public/visuals/adesivos-3d/<slug>.webp (360 px)

STYLE (identical for every sticker in this kit — do not deviate):
A single collectible designer-toy object, rendered in 3D like a premium blind-box vinyl figure…`;

export function CapPessoais() {
  const totalAdesivos = KIT_ADESIVOS;
  return (
    <Secao id="pessoais" tom="breu" z={8} rotulo="Projetos pessoais" className="px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <Cabecalho numero="07" rotulo="Projetos pessoais" titulo="O que eu construo para mim vira ferramenta para o cliente." claro>
          Três coisas que eu faço fora dos pedidos e que estão por trás de tudo o que aparece nesta página.
        </Cabecalho>

        <div className="mt-14 flex flex-col gap-10">
          <Folha
            titulo="Estúdio de Reels em código"
            texto={`Os ${TOTAL_REELS} Reels desta página saíram de um estúdio que eu montei: cada campanha é um projeto Remotion, com cena 3D em Three.js, voz e trilha da ElevenLabs e cenas de vídeo geradas no Dreamina.`}
            nota="a cena inteira obedece ao tempo da voz"
          >
            <Codigo arquivo="top-cell/codigo-video/Showroom3D.tsx">{TRECHO_SHOWROOM}</Codigo>
          </Folha>

          <Folha
            titulo="Fábrica de adesivos 3D"
            texto={`Os ${totalAdesivos} adesivos do kit (os do anel do topo, os dos capítulos) vêm de um pipeline em Python: um estilo único, um prompt por objeto, recorte automático e borda branca.`}
            nota="mesmo estilo em todos: muda um arquivo, muda o kit"
            invertida
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <img
                src={PESSOAIS.folhaAdesivos.src}
                alt="Folha de conferência com os adesivos 3D gerados para este site"
                width={PESSOAIS.folhaAdesivos.w}
                height={PESSOAIS.folhaAdesivos.h}
                loading="lazy"
                className="h-auto w-full rounded-2xl bg-white"
              />
              <Codigo arquivo="arte/adesivos">{TRECHO_ADESIVOS}</Codigo>
            </div>
          </Folha>

          <Folha
            titulo="Este site"
            texto="Antes de desenhar, desmontei o site do Ardot, da Tencent, para entender por que ele parece caro. O anel de adesivos do topo usa a mesma ideia (objetos em 3D girando com profundidade), feito com o que o site já tinha: sem biblioteca de 3D."
            nota="0 KB de biblioteca 3D no anel do topo"
          >
            <ul className="grid grid-cols-2 gap-3 font-mono text-[13px] sm:grid-cols-4">
              {[
                ["11", "capítulos"],
                [String(TOTAL_REELS), "Reels cortados com ffmpeg"],
                [String(totalAdesivos), "adesivos 3D"],
                ["0", "números sem fonte"],
              ].map(([valor, rotulo]) => (
                <li key={rotulo} className="rounded-2xl bg-papel/5 p-4 ring-1 ring-papel/10">
                  <span className="numero-gigante block font-bricolage text-[2.4rem] leading-none text-jambu">{valor}</span>
                  <span className="mt-1 block text-papel/80">{rotulo}</span>
                </li>
              ))}
            </ul>
          </Folha>
        </div>
      </div>
    </Secao>
  );
}

function Folha({
  titulo,
  texto,
  nota,
  invertida = false,
  children,
}: {
  titulo: string;
  texto: string;
  nota: string;
  invertida?: boolean;
  children: ReactNode;
}) {
  return (
    <article className="relative grid gap-6 rounded-[36px] bg-papel/[0.04] p-5 ring-1 ring-papel/10 sm:p-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-10">
      <div className={invertida ? "lg:order-2" : ""}>
        <h3 className="text-[clamp(1.5rem,3vw,2.1rem)] font-bold leading-tight">{titulo}</h3>
        <p className="mt-3 text-[17px] leading-relaxed text-papel/85">{texto}</p>
        <Anotacao>{nota}</Anotacao>
      </div>
      <div className={`min-w-0 ${invertida ? "lg:order-1" : ""}`}>{children}</div>
    </article>
  );
}

/** Nota manuscrita com o risco que se desenha com a rolagem. */
function Anotacao({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const parado = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.5"] });
  const traco = useFaixa(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="mt-6 flex items-start gap-2 text-jambu">
      <svg width="64" height="40" viewBox="0 0 64 40" fill="none" aria-hidden="true" className="mt-1 shrink-0">
        <motion.path
          d="M3 6c10 22 26 30 52 26m0 0l-8-8m8 8l-9 5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={parado ? undefined : { pathLength: traco }}
        />
      </svg>
      <p className="font-caveat text-[24px] leading-tight sm:text-[26px]">{children}</p>
    </div>
  );
}

function Codigo({ arquivo, children }: { arquivo: string; children: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-[#171915] ring-1 ring-papel/10">
      <figcaption className="flex items-center gap-2 border-b border-papel/10 px-4 py-2.5 font-mono text-[11px] text-papel/70">
        <img src={adesivo("estudio-reels")} alt="" width={180} height={180} loading="lazy" className="h-5 w-5" />
        {arquivo}
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-papel/90 sm:text-[13px]">
        <code>{children}</code>
      </pre>
    </figure>
  );
}
