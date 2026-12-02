import { motion, useReducedMotion, useScroll } from "framer-motion";
import { ReactNode, useRef } from "react";
import { adesivo, ARAUJO, Site, SITES, ZAP } from "./conteudo";
import { BotaoZap, Cabecalho, MolduraCelular, MolduraNavegador, Secao } from "./ui";
import { useFaixa } from "./useFaixa";

/* 02 · Sites. Gesto: a página do cliente rola DENTRO da moldura enquanto a
   moldura atravessa a tela (imagem alta + translateY em % do próprio
   tamanho, ligado à rolagem). Sem pin: a página não para. Com "reduzir
   movimento", a moldura vira uma janela que a pessoa rola com o dedo. */

export function CapSites() {
  return (
    <Secao id="sites" tom="papel" z={3} rotulo="Sites e lojas online" className="quadriculado px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <Cabecalho numero="02" rotulo="Sites e lojas online" titulo="A loja aberta 24 horas, no celular do cliente.">
          Três lojas online feitas por mim, no ar. Role a página: cada site rola dentro da própria moldura.
        </Cabecalho>
        <div className="mt-6 flex flex-col divide-y divide-tinta/15">
          {SITES.map((site, indice) => (
            <SiteBloco key={site.id} site={site} invertido={indice % 2 === 1} />
          ))}
        </div>
        <AraujoPrivado />
        <div className="mt-10">
          <BotaoZap href={ZAP.sites}>Quero uma loja online assim</BotaoZap>
        </div>
      </div>
    </Secao>
  );
}

// Quanto da imagem cabe na janela (altura da janela ÷ altura da imagem), já em
// unidades da própria imagem: a moldura e a imagem têm a mesma largura.
const fracaoNavegador = (site: Site) => (site.desktop.w * (800 / 1280)) / site.desktop.h;
const fracaoCelular = (site: Site) => (site.celular.w * (844 / 390)) / site.celular.h;

function SiteBloco({ site, invertido }: { site: Site; invertido: boolean }) {
  const palcoRef = useRef<HTMLDivElement>(null);
  const parado = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: palcoRef, offset: ["start 0.95", "end 0.05"] });
  // A página parada no topo no início, chega ao fim antes de a moldura sair.
  const yNavegador = useFaixa(scrollYProgress, [0.12, 0.88], ["0%", `-${(1 - fracaoNavegador(site)) * 100}%`]);
  const yCelular = useFaixa(scrollYProgress, [0.12, 0.88], ["0%", `-${(1 - fracaoCelular(site)) * 100}%`]);

  return (
    <article className="grid items-center gap-10 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:py-24">
      <div className={invertido ? "lg:order-2" : ""}>
        <div className="flex items-center gap-3">
          <img src={site.adesivo} alt="" width={180} height={180} loading="lazy" className="h-14 w-14 -rotate-6 drop-shadow-md" />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-tinta/70">{site.lugar}</p>
        </div>
        <h3 className="mt-4 text-[clamp(1.8rem,4vw,2.6rem)] font-bold leading-none tracking-tight">{site.cliente}</h3>
        <p className="mt-4 text-[17px] leading-relaxed text-tinta/80">{site.oque}</p>
        <p className="mt-4 border-l-4 border-urucum pl-4 text-[17px] font-semibold leading-snug">{site.linha}</p>
        {site.internas.length > 0 && (
          <ul className="mt-6 flex gap-3">
            {site.internas.map((tela) => (
              <li key={tela.src} className="w-[38%] max-w-[170px]">
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-white ring-1 ring-tinta/10">
                  <img
                    src={tela.src}
                    alt={`${site.cliente}: tela de ${tela.rotulo.toLowerCase()}`}
                    width={tela.w}
                    height={tela.h}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="mt-1.5 font-mono text-[11px] text-tinta/70">{tela.rotulo}</p>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-5 font-mono text-[12px] text-tinta/70">{site.endereco}</p>
      </div>

      <div ref={palcoRef} className={`relative ${invertido ? "lg:order-1" : ""}`}>
        {/* Computador: só a partir de 768 px. */}
        <MolduraNavegador endereco={site.endereco} className="hidden md:mr-[12%] md:block">
          <Janela parado={parado} proporcao="aspect-[1280/800]" rotulo={`Página inicial de ${site.endereco} no computador`}>
            <motion.img
              src={site.desktop.src}
              alt={`Página inicial de ${site.cliente} no computador, de cima a baixo`}
              width={site.desktop.w}
              height={site.desktop.h}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
              style={parado ? undefined : { y: yNavegador }}
            />
          </Janela>
        </MolduraNavegador>

        {/* Celular: no computador fica sobre o canto da moldura; no celular é a peça principal. */}
        <MolduraCelular className="mx-auto w-[min(66vw,270px)] md:absolute md:-bottom-10 md:right-0 md:w-[28%] md:min-w-[170px]">
          <Janela parado={parado} proporcao="aspect-[390/844]" rotulo={`${site.endereco} no celular`}>
            <motion.img
              src={site.celular.src}
              alt={`Página de ${site.cliente} no celular, de cima a baixo`}
              width={site.celular.w}
              height={site.celular.h}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
              style={parado ? undefined : { y: yCelular }}
            />
          </Janela>
        </MolduraCelular>
      </div>
    </article>
  );
}

/** A janela que recorta a captura. Parada (reduzir movimento): rola com o dedo. */
function Janela({ parado, proporcao, rotulo, children }: { parado: boolean; proporcao: string; rotulo: string; children: ReactNode }) {
  if (parado) {
    return (
      <div className={`${proporcao} overflow-y-auto overscroll-contain`} tabIndex={0} role="region" aria-label={rotulo}>
        {children}
      </div>
    );
  }
  return <div className={`${proporcao} overflow-hidden`}>{children}</div>;
}

// TODO(autorizacao-araujo): o site novo da Araújo Joias está em prévia privada.
// Nenhuma captura dele entra aqui até o cliente liberar; só a marca e o fato.
function AraujoPrivado() {
  return (
    <aside className="mt-4 flex flex-col gap-5 rounded-[32px] bg-tinta p-6 text-papel sm:flex-row sm:items-center sm:p-8">
      <img src={adesivo("araujo-aliancas")} alt="" width={180} height={180} loading="lazy" className="h-20 w-20 shrink-0 rotate-6" />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-papel/70">Próximo no ar · Castanhal (PA)</p>
        <p className="mt-2 text-xl font-bold">Araújo Joias, joalheria desde {ARAUJO.desde}</p>
        <p className="mt-1 text-[16px] leading-relaxed text-papel/80">
          Catálogo de {ARAUJO.pecas} peças com pedido pelo WhatsApp. O site está em prévia fechada até a joalheria liberar,
          por isso ele ainda não aparece aqui.
        </p>
      </div>
    </aside>
  );
}
