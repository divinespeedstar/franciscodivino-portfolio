import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useRef } from "react";
import { Reel, reelMp4, reelPoster, REELS, TOTAL_REELS, ZAP } from "./conteudo";
import { BotaoZap, Cabecalho, Secao } from "./ui";
import { useFaixa } from "./useFaixa";

/* 04 · Reels. Gesto: mural em que as colunas andam em velocidades diferentes
   (as pares sobem, as ímpares descem) enquanto os vídeos tocam mudos, em loop,
   só quando estão pelo menos 50% na tela. Nenhum vídeo baixa antes disso: o
   src só é colocado quando o IntersectionObserver avisa.
   "Reduzir movimento": mural parado e vídeo só toca se a pessoa tocar. */

export function CapReels() {
  const parado = useReducedMotion() ?? false;
  const secaoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: secaoRef, offset: ["start end", "end start"] });
  const sobe = useFaixa(scrollYProgress, [0, 1], [40, -40]);
  const desce = useFaixa(scrollYProgress, [0, 1], [-40, 40]);
  const lojas = new Set(REELS.flatMap((grupo) => grupo.itens.map((reel) => reel.cliente))).size;

  return (
    <Secao id="reels" tom="breu" z={5} rotulo="Reels feitos com IA" className="px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
      <div ref={secaoRef} className="mx-auto max-w-6xl">
        <Cabecalho numero="04" rotulo={`Estúdio de Reels · ${TOTAL_REELS} vídeos · ${lojas} lojas`} titulo="Reels que vendem o produto nos primeiros 3 segundos." claro>
          Vídeo 9:16 para anúncio no Instagram, com 3D, cena gerada por IA, voz e trilha. Aqui eles tocam mudos; o original
          tem som.
        </Cabecalho>

        <div className="mt-14 flex flex-col gap-16">
          {REELS.map((grupo) => (
            <section key={grupo.categoria} aria-label={grupo.categoria}>
              <div className="flex flex-col gap-1 border-t border-papel/15 pt-4 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-bold sm:text-2xl">{grupo.categoria}</h3>
                <p className="font-mono text-[12px] text-papel/70">{grupo.nota}</p>
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {grupo.itens.map((reel, indice) => (
                  <motion.li key={reel.slug} style={parado ? undefined : { y: indice % 2 === 0 ? sobe : desce }}>
                    <ReelCartao reel={reel} parado={parado} />
                  </motion.li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-16">
          <BotaoZap href={ZAP.reels} claro>
            Quero um Reels assim
          </BotaoZap>
        </div>
      </div>
    </Secao>
  );
}

function ReelCartao({ reel, parado }: { reel: Reel; parado: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // O pôster também espera: só entra quando o cartão está a ~1 tela de distância.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const perto = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        video.setAttribute("poster", reelPoster(reel.slug));
        perto.disconnect();
      },
      { rootMargin: "900px 0px" },
    );
    perto.observe(video);
    return () => perto.disconnect();
  }, [reel.slug]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || parado) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.intersectionRatio >= 0.5) {
          if (!video.getAttribute("src")) video.setAttribute("src", reelMp4(reel.slug));
          video.play().catch(() => undefined);
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: [0, 0.5] },
    );
    observador.observe(video);
    return () => observador.disconnect();
  }, [parado, reel.slug]);

  return (
    <figure className="group relative overflow-hidden rounded-[22px] bg-[#1d1f1b] ring-1 ring-papel/10">
      <video
        ref={videoRef}
        className="aspect-[9/16] w-full object-cover"
        // Com "reduzir movimento" o vídeo só toca se a pessoa pedir.
        {...(parado ? { src: reelMp4(reel.slug), controls: true } : {})}
        muted
        playsInline
        loop
        preload="none"
        width={540}
        height={960}
        aria-label={`Trecho do Reels ${reel.titulo}, ${reel.cliente}`}
      />
      <figcaption
        className={`pointer-events-none absolute inset-x-0 p-3 ${
          parado ? "top-0 bg-gradient-to-b from-tinta/90 to-transparent pb-10" : "bottom-0 bg-gradient-to-t from-tinta/90 to-transparent pt-10"
        }`}
      >
        <span className="block text-[15px] font-semibold leading-tight">{reel.cliente}</span>
        <span className="block font-mono text-[11px] text-papel/75">{reel.titulo}</span>
      </figcaption>
    </figure>
  );
}

