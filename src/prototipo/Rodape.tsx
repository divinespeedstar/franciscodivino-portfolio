import { ArrowUpRight } from "lucide-react";
import { clientes, INSTAGRAM, INSTAGRAM_HANDLE, OFERTA, TELEFONE, WHATSAPP_NUMERO, WHATSAPP_SITE } from "./conteudo";

/* Rodapé: nome, oferta, contatos e os 11 clientes em texto puro. */
export function Rodape() {
  const linkTexto =
    "inline-flex min-h-[44px] items-center text-[17px] font-medium underline decoration-tinta/30 underline-offset-4 transition-colors hover:decoration-tinta";

  return (
    <footer id="contato" className="quadriculado bg-papel px-5 pb-10 pt-20 text-tinta sm:px-10 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h2 className="titulo-capitulo text-[clamp(2.6rem,9vw,5rem)]">Francisco Divino</h2>
            <p className="mt-4 max-w-[40ch] text-[17px] font-medium leading-snug text-tinta/80 sm:text-xl">{OFERTA}</p>
          </div>

          <div className="flex flex-col items-start gap-1 lg:items-end">
            <a
              href={WHATSAPP_SITE}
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

        <div className="mt-14 border-t border-tinta/15 pt-6">
          <p className="text-[15px] font-semibold">Clientes</p>
          <p className="mt-1 max-w-[80ch] text-[15px] leading-relaxed text-tinta/75">{clientes.join(" · ")}</p>
        </div>

        <p className="mt-8 text-[15px] text-tinta/75">Sistemas · WhatsApp com IA · Reels · Castanhal e Belém (PA)</p>
      </div>
    </footer>
  );
}
