import { motion, MotionValue, useReducedMotion, useScroll } from "framer-motion";
import { ReactNode, useEffect, useRef } from "react";
import { MAGIC_FOOD, MF, MF_AGENTE, ZAP } from "./conteudo";
import { BotaoZap, Cabecalho, MolduraCelular, Secao } from "./ui";
import { useFaixa } from "./useFaixa";

/* 06 · Magic Food, o app próprio. Gesto: leque. Três cartas saem empilhadas
   do centro e se abrem com a rolagem: geração (foto do celular → foto pronta),
   agente (a conversa) e interface (as telas reais). Sem conversa inventada: o
   agente aparece pelo número real de mensagens e pelo que ele faz.
   "Reduzir movimento": as três cartas já abertas. */

const ICE_POP_PARES = [
  { src: "/visuals/casos/icepop-cheese.webp", nome: "Cheese" },
  { src: "/visuals/casos/icepop-sorvete.webp", nome: "Sorvete 1 litro" },
  { src: "/visuals/casos/icepop-batata.webp", nome: "Batata frita" },
];

export function CapMagicFood() {
  const parado = useReducedMotion() ?? false;
  const lequeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: lequeRef, offset: ["start 0.85", "start 0.25"] });
  const abre = useFaixa(scrollYProgress, [0, 1], [0, 1]);

  const numeros = [
    [MAGIC_FOOD.usuarios, "usuários"],
    [MAGIC_FOOD.geracoes, "gerações"],
    [MAGIC_FOOD.mensagensAgente, "mensagens do agente"],
  ];

  return (
    <Secao id="magic-food" tom="papel" z={7} rotulo="Magic Food, app próprio" className="px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <Cabecalho numero="06" rotulo="Magic Food · app próprio" titulo="Foto de celular entra, foto de cardápio sai.">
            Um estúdio de IA para restaurante que eu criei e mantenho, no ar em{" "}
            <a className="font-semibold underline underline-offset-4" href={MAGIC_FOOD.site} target="_blank" rel="noreferrer">
              {MAGIC_FOOD.siteRotulo}
            </a>
            . Três ângulos do mesmo app:
          </Cabecalho>
          <div>
          <dl className="grid grid-cols-3 gap-2">
            {numeros.map(([valor, rotulo]) => (
              <div key={rotulo} className="rounded-2xl bg-white p-3 ring-1 ring-tinta/10 sm:p-4">
                <dt className="sr-only">{rotulo}</dt>
                <dd>
                  <span className="numero-gigante block text-[clamp(1.7rem,4vw,2.6rem)] leading-none text-urucum-texto">{valor}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-tinta/75">{rotulo}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 font-mono text-[11px] text-tinta/70">{MAGIC_FOOD.registro}</p>
          </div>
        </div>

        <div ref={lequeRef} className="mt-14 grid gap-6 md:grid-cols-3 md:gap-5">
          <Carta indice={0} abre={abre} parado={parado} titulo="1 · Geração" cor="bg-urucum text-white">
            <AntesDepois />
            <p className="mt-3 text-[15px] leading-snug">
              A foto tirada no balcão vira foto de cardápio: fundo limpo, luz e o prato em destaque.
            </p>
          </Carta>
          <Carta indice={1} abre={abre} parado={parado} titulo="2 · Agente" cor="bg-tinta text-papel">
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-black">
              <VideoNaTela mp4={MF.mascote.mp4} poster={MF.mascote.poster} rotulo="Mascote do Agente Mágico" parado={parado} classe="w-[80%]" />
            </div>
            <p className="numero-gigante mt-3 text-[2.2rem] leading-none text-jambu">{MAGIC_FOOD.mensagensAgente}</p>
            <p className="text-[13px] text-papel/75">mensagens trocadas com o agente ({MAGIC_FOOD.registro})</p>
            <p className="mt-3 text-[15px] leading-snug text-papel/90">{MF_AGENTE}</p>
          </Carta>
          <Carta indice={2} abre={abre} parado={parado} titulo="3 · Interface" cor="bg-rio text-white">
            <div className="flex justify-center gap-3">
              {MF.telas.map((tela) => (
                <MolduraCelular key={tela.src} className="w-[46%]">
                  <img
                    src={tela.src}
                    alt={`Magic Food no celular: tela ${tela.legenda.toLowerCase()}`}
                    width={tela.w}
                    height={tela.h}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </MolduraCelular>
              ))}
            </div>
            <p className="mt-3 text-[15px] leading-snug">
              App instalável no celular, com 5 créditos grátis por dia e entrada por e-mail ou Google.
            </p>
          </Carta>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="grid grid-cols-2 gap-3">
            <figure>
              <VideoNaTela mp4={MF.fotoViraVideo.mp4} poster={MF.fotoViraVideo.poster} rotulo="Foto de hambúrguer virando vídeo" parado={parado} classe="aspect-square w-full rounded-2xl object-cover" />
              <figcaption className="mt-2 font-mono text-[11px] text-tinta/75">a foto pronta vira vídeo</figcaption>
            </figure>
            <figure>
              <VideoNaTela mp4={MF.comercial.mp4} poster={MF.comercial.poster} rotulo="Comercial de pizza gerado no app" parado={parado} classe="aspect-square w-full rounded-2xl object-cover" />
              <figcaption className="mt-2 font-mono text-[11px] text-tinta/75">comercial de pizza gerado no app</figcaption>
            </figure>
          </div>
          <div className="rounded-[32px] bg-white p-5 ring-1 ring-tinta/10 sm:p-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-tinta/70">Usado num cliente · Ice Pop, Castanhal</p>
            <p className="mt-2 text-[17px] font-semibold leading-snug">As fotos do cardápio da Ice Pop no iFood saíram desse mesmo processo.</p>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {ICE_POP_PARES.map((par) => (
                <li key={par.src}>
                  <img
                    src={par.src}
                    alt={`${par.nome} da Ice Pop: foto antes, à esquerda, e depois, à direita`}
                    width={612}
                    height={300}
                    loading="lazy"
                    className="h-auto w-full rounded-xl"
                  />
                  <p className="mt-1 font-mono text-[11px] text-tinta/75">{par.nome} · antes | depois</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <BotaoZap href={ZAP.magicFood}>Quero fotos assim no meu cardápio</BotaoZap>
        </div>
      </div>
    </Secao>
  );
}

/** Carta do leque. Começa empilhada no centro (só no computador) e abre com a rolagem. */
function Carta({
  indice,
  abre,
  parado,
  titulo,
  cor,
  children,
}: {
  indice: 0 | 1 | 2;
  abre: MotionValue<number>;
  parado: boolean;
  titulo: string;
  cor: string;
  children: ReactNode;
}) {
  const lado = indice - 1; // -1, 0, 1
  // Computador: as laterais saem de trás da do meio. Celular: as cartas
  // descem uma sobre a outra e se endireitam.
  const x = useFaixa(abre, [0, 1], [`${-lado * 104}%`, "0%"]);
  const rotate = useFaixa(abre, [0, 1], [lado * 7 + (indice === 1 ? -2 : 0), lado * 2]);
  const estilo = parado ? { rotate: lado * 2 } : { x, rotate };

  return (
    <>
      <motion.article
        className={`relative hidden rounded-[36px] p-5 shadow-[0_24px_50px_-28px_rgb(17_17_17/0.55)] md:block ${cor}`}
        style={{ ...estilo, zIndex: indice === 1 ? 3 : 2 - Math.abs(lado) }}
      >
        <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] opacity-80">{titulo}</h3>
        {children}
      </motion.article>
      <CartaCelular titulo={titulo} cor={cor} lado={lado} parado={parado} abre={abre}>
        {children}
      </CartaCelular>
    </>
  );
}

function CartaCelular({
  titulo,
  cor,
  lado,
  parado,
  abre,
  children,
}: {
  titulo: string;
  cor: string;
  lado: number;
  parado: boolean;
  abre: MotionValue<number>;
  children: ReactNode;
}) {
  const rotate = useFaixa(abre, [0, 1], [lado * 5 || 3, 0]);
  return (
    <motion.article className={`rounded-[32px] p-5 shadow-[0_20px_40px_-24px_rgb(17_17_17/0.5)] md:hidden ${cor}`} style={parado ? undefined : { rotate }}>
      <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] opacity-80">{titulo}</h3>
      {children}
    </motion.article>
  );
}

/** Antes e depois trocando sozinhos (CSS), com o rótulo junto. */
function AntesDepois() {
  const par = MF.pares[0];
  return (
    <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
      <img src={par.antes} alt={`${par.nome}: foto original tirada no celular`} width={par.aw} height={par.ah} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <img src={par.depois} alt={`${par.nome}: a mesma foto depois do Magic Food`} width={par.aw} height={par.ah} loading="lazy" className="troca-depois absolute inset-0 h-full w-full object-cover" />
      <span className="troca-rotulo-antes absolute left-3 top-3 rounded-full bg-tinta px-3 py-1 font-mono text-[11px] text-papel">antes · celular</span>
      <span className="troca-rotulo-depois absolute left-3 top-3 rounded-full bg-jambu px-3 py-1 font-mono text-[11px] text-tinta">depois · Magic Food</span>
    </div>
  );
}

/** Vídeo mudo em loop que só baixa e toca quando está na tela. */
function VideoNaTela({ mp4, poster, rotulo, parado, classe }: { mp4: string; poster: string; rotulo: string; parado: boolean; classe: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || parado) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.intersectionRatio >= 0.5) {
          if (!video.getAttribute("src")) video.setAttribute("src", mp4);
          video.play().catch(() => undefined);
        } else if (!video.paused) video.pause();
      },
      { threshold: [0, 0.5] },
    );
    observador.observe(video);
    return () => observador.disconnect();
  }, [mp4, parado]);

  return (
    <video
      ref={ref}
      className={classe}
      poster={poster}
      {...(parado ? { src: mp4, controls: true } : {})}
      muted
      playsInline
      loop
      preload="none"
      aria-label={rotulo}
    />
  );
}
