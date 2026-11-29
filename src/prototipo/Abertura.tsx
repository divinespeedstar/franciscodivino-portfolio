import { useAnimate, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { adesivoPeixaria, OFERTA, PEIXARIA, TELEFONE, whatsappCom } from "./data";
import { OrbitRing } from "./OrbitRing";

/* Topo: nome, oferta, CTA e a prova na primeira tela.
   Momento-assinatura "o pedido que cai": de 0 a 1,5 s depois de carregar, o
   adesivo da Peixaria sai do fundo do anel, passa pela frente e cai no cartão
   com o número real. Todo o texto já está no HTML desde o início: o LCP não
   depende de animação nenhuma. */

export function Abertura() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? <AberturaEstatica /> : <AberturaAnimada />;
}

function AberturaAnimada() {
  return <Topo animado />;
}

/* "Reduzir movimento": o mesmo topo, com o anel parado e o adesivo já no cartão. */
export function AberturaEstatica() {
  return <Topo animado={false} />;
}

function Topo({ animado }: { animado: boolean }) {
  const palcoRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="topo"
      className="quadriculado relative overflow-clip bg-papel px-5 pb-12 pt-20 sm:px-8 lg:min-h-[100svh] lg:pb-16 lg:pt-28"
      aria-labelledby="topo-titulo"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-x-12 gap-y-5 lg:grid-cols-[1fr_minmax(0,520px)] lg:grid-rows-[auto_auto]">
        <h1
          id="topo-titulo"
          className="letreiro text-center text-[clamp(3rem,15vw,4.6rem)] lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left lg:text-[clamp(4.6rem,7.4vw,7.4rem)]"
        >
          <span className="block">Francisco</span>
          <span className="block">Divino</span>
        </h1>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div ref={palcoRef} className="relative mx-auto aspect-square w-full max-w-[min(88vw,520px)] select-none">
            <OrbitRing stage={palcoRef} animado={animado} />
            <Foto />
            <CartaoProva animado={animado} />
          </div>
        </div>

        <div className="flex flex-col items-center text-center lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start lg:text-left">
          <p className="max-w-[34ch] text-[17px] font-medium leading-snug text-tinta/80 sm:text-xl">{OFERTA}</p>
          <a
            href={whatsappCom("Oi Francisco, vim pelo seu site e quero saber mais.")}
            target="_blank"
            rel="noreferrer"
            className="cta-luz mt-6 inline-flex items-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold text-papel transition-transform active:scale-95 sm:text-base"
          >
            Quero um sistema assim
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="mt-3 font-mono text-[12px] text-tinta/70">Resposta pelo WhatsApp · {TELEFONE}</p>
        </div>
      </div>
    </section>
  );
}

function Foto() {
  return (
    <div className="absolute left-1/2 top-[6%] z-20 w-[52%] -translate-x-1/2 overflow-hidden rounded-b-[28px] rounded-t-full bg-breu shadow-[0_18px_40px_rgb(17_17_17/0.25)] ring-[6px] ring-papel">
      <picture>
        <source srcSet="/visuals/francisco-divino.avif" type="image/avif" />
        <img
          src="/visuals/francisco-divino.jpg"
          alt="Francisco Divino"
          width={1024}
          height={1536}
          className="aspect-[3/4] h-auto w-full object-cover object-top"
          // React 18 só repassa o atributo em minúsculas.
          {...{ fetchpriority: "high" }}
        />
      </picture>
    </div>
  );
}

function CartaoProva({ animado }: { animado: boolean }) {
  const [escopo, animar] = useAnimate<HTMLDivElement>();
  const adesivoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const adesivo = adesivoRef.current;
    const cartao = escopo.current;
    if (!animado || !adesivo || !cartao) return;
    const palco = cartao.parentElement;
    if (!palco) return;

    // Medido uma vez, no início da animação (sem estado do React).
    const p = palco.getBoundingClientRect();
    const a = adesivo.getBoundingClientRect();
    const ax = a.left + a.width / 2 - p.left;
    const ay = a.top + a.height / 2 - p.top;
    // Ponto de partida: fundo do anel (alto, à direita); depois passa pela
    // frente (embaixo, à esquerda) e cai no cartão.
    const fundo = { x: p.width * 0.78 - ax, y: p.height * 0.24 - ay };
    const frente = { x: p.width * 0.2 - ax, y: p.height * 0.66 - ay };

    const controles = animar(
      adesivo,
      {
        x: [fundo.x, frente.x, 0],
        y: [fundo.y, frente.y - 30, 0],
        scale: [0.55, 1.15, 1],
        rotate: [18, -14, 0],
        opacity: [0, 1, 1],
      },
      { duration: 1.5, times: [0, 0.55, 1], ease: ["easeInOut", [0.3, 1.4, 0.5, 1]] },
    );
    const quique = animar(cartao, { scale: [1, 1, 1.045, 1] }, { duration: 1.75, times: [0, 0.82, 0.9, 1] });
    return () => {
      controles.stop();
      quique.stop();
    };
  }, [animado, animar, escopo]);

  return (
    <div
      ref={escopo}
      className="absolute bottom-[2%] left-[5%] z-40 flex w-[90%] items-center gap-3 rounded-[22px] bg-white/95 p-2.5 pr-4 shadow-[0_14px_30px_rgb(17_17_17/0.18)] ring-1 ring-tinta/10 sm:gap-4 sm:p-3"
    >
      <img
        ref={adesivoRef}
        src={adesivoPeixaria.src}
        alt=""
        width={180}
        height={180}
        className="h-14 w-14 shrink-0 drop-shadow-[0_6px_8px_rgb(17_17_17/0.18)] sm:h-16 sm:w-16"
        style={animado ? { opacity: 0 } : undefined}
      />
      <p className="text-left text-[13px] leading-snug sm:text-[15px]">
        <span className="font-semibold">{PEIXARIA.cliente}</span>
        <span className="text-tinta/70"> · </span>
        <span className="font-bold text-tinta">{PEIXARIA.pedidos30Dias} pedidos pagos em 30 dias</span>
        <span className="text-tinta/70"> pelo sistema</span>
      </p>
    </div>
  );
}
