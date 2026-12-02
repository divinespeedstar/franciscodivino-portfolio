import { ArrowUpRight } from "lucide-react";
import { clientes, FOTOS_SOBRE, INSTAGRAM, INSTAGRAM_HANDLE, OFERTA, TELEFONE, WHATSAPP_NUMERO, ZAP } from "./conteudo";

/* 10 · Contato. "Quem faz" (1 a 5 fotos, sem mudar o layout), nome, oferta,
   contatos e os 11 clientes em texto puro. Sobe sobre a faixa de ferramentas. */

// Grade por quantidade de fotos: a 1ª é sempre a maior.
const GRADES: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-[3fr_2fr]",
  3: "grid-cols-[3fr_2fr] grid-rows-2",
  4: "grid-cols-3 grid-rows-2",
  5: "grid-cols-3 grid-rows-2",
};

export function Rodape() {
  const linkTexto =
    "inline-flex min-h-[44px] items-center text-[17px] font-medium underline decoration-tinta/30 underline-offset-4 transition-colors hover:decoration-tinta";
  const fotos = FOTOS_SOBRE.slice(0, 5);

  return (
    <footer
      id="contato"
      className="secao quadriculado relative z-[11] -mt-12 rounded-t-[44px] bg-papel px-5 pb-10 pt-20 text-tinta sm:rounded-t-[60px] sm:px-10 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl">
        <section aria-labelledby="sobre-titulo" className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className={`grid gap-3 ${GRADES[fotos.length] ?? GRADES[5]}`}>
            {fotos.map((foto, indice) => (
              <img
                key={foto.src}
                src={foto.src}
                alt={foto.alt}
                width={foto.w}
                height={foto.h}
                loading="lazy"
                className={`h-full w-full ${foto.recorte ? "object-contain drop-shadow-[0_14px_18px_rgb(17_17_17/0.25)]" : "rounded-[28px] object-cover"} ${
                  indice === 0 && fotos.length >= 3 ? "row-span-2" : ""
                } ${indice === 0 ? "-rotate-2" : indice % 2 ? "rotate-2 self-end" : ""}`}
              />
            ))}
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-tinta/70">10 · Quem faz</p>
            <h2 id="sobre-titulo" className="titulo-capitulo mt-3 text-[clamp(2.6rem,9vw,5rem)]">
              Francisco Divino
            </h2>
            <p className="mt-4 max-w-[40ch] text-[17px] font-medium leading-snug text-tinta/80 sm:text-xl">{OFERTA}</p>
            <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-tinta/75">
              A conversa começa na loja, de porta em porta. Eu faço o sistema, o robô do WhatsApp e o Reels, e cuido do
              anúncio. {clientes.length} clientes atendidos até aqui.
            </p>
            <div className="mt-6 flex flex-col items-start gap-1">
              <a
                href={ZAP.contato}
                target="_blank"
                rel="noreferrer"
                className="mb-2 inline-flex items-center gap-2 rounded-full bg-tinta px-7 py-4 text-base font-semibold text-papel transition-transform active:scale-95"
              >
                Chamar no WhatsApp
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href={`tel:+${WHATSAPP_NUMERO}`} className={linkTexto}>
                {TELEFONE}
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" className={linkTexto}>
                Instagram {INSTAGRAM_HANDLE}
              </a>
            </div>
          </div>
        </section>

        <div className="mt-14 border-t border-tinta/15 pt-6">
          <p className="text-[15px] font-semibold">Clientes</p>
          <p className="mt-1 max-w-[80ch] text-[15px] leading-relaxed text-tinta/75">{clientes.join(" · ")}</p>
        </div>

        <p className="mt-8 text-[15px] text-tinta/75">Sistemas · WhatsApp com IA · Reels · Castanhal e Belém (PA)</p>
      </div>
    </footer>
  );
}
