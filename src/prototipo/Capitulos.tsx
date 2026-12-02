import { ArrowUpRight } from "lucide-react";
import { ReactNode } from "react";
import { MAGIC_FOOD, whatsappCom } from "./conteudo";

/* Capítulos 02 a 06: blocos estáticos, sem trilho de rolagem, só com material
   real dos clientes. Números apenas os do inventário; onde não há número, o
   texto diz o que foi feito. Nada da prévia privada da Araújo Joias. */

export function Capitulos() {
  return (
    <>
      <MagicFood />

    </>
  );
}

function Cabecalho({ numero, rotulo, titulo, children }: { numero: string; rotulo: string; titulo: string; children?: ReactNode }) {
  return (
    <header className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-tinta/70">
        Caso {numero} · {rotulo}
      </p>
      <h2 className="titulo-capitulo mt-3 text-[clamp(2rem,5vw,3.6rem)]">{titulo}</h2>
      {children && <div className="mt-4 text-[17px] leading-relaxed text-tinta/80 sm:text-lg">{children}</div>}
    </header>
  );
}

function BotaoCaso({ mensagem, children }: { mensagem: string; children: ReactNode }) {
  return (
    <a
      href={whatsappCom(mensagem)}
      target="_blank"
      rel="noreferrer"
      className="mt-8 inline-flex items-center gap-2 rounded-full bg-tinta px-6 py-3.5 text-[15px] font-semibold text-papel transition-transform active:scale-95"
    >
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

function MagicFood() {
  const numeros = [
    [MAGIC_FOOD.usuarios, "usuários"],
    [MAGIC_FOOD.geracoes, "gerações de foto e vídeo"],
    [MAGIC_FOOD.mensagensAgente, "mensagens do agente"],
  ];
  return (
    <section className="bg-acai px-5 py-20 text-papel sm:px-10 sm:py-24" aria-label="Magic Food">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-papel/80">Caso 04 · Magic Food (app próprio)</p>
          <h2 className="titulo-capitulo mt-3 text-[clamp(2rem,5vw,3.6rem)]">Um app que faz foto e vídeo de comida com IA.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-papel/85 sm:text-lg">
            O Magic Food gera fotos, posts, comerciais e vídeos de comida com IA, com um agente que conversa com o dono do
            restaurante. É produto meu, no ar em{" "}
            <a className="underline underline-offset-4" href="https://www.magicfood.app" target="_blank" rel="noreferrer">
              magicfood.app
            </a>
            .
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-3">
            {numeros.map(([valor, rotulo]) => (
              <div key={rotulo} className="rounded-2xl bg-papel/10 p-4">
                <dt className="sr-only">{rotulo}</dt>
                <dd>
                  <span className="titulo-capitulo block text-[clamp(1.8rem,4vw,2.8rem)] leading-none text-jambu">{valor}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-papel/85">{rotulo}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 font-mono text-[11px] text-papel/70">{MAGIC_FOOD.registro}</p>
        </div>
        <figure className="grid grid-cols-2 gap-3">
          <div>
            <img src="/visuals/casos/magicfood-antes.webp" alt="Foto original de um hambúrguer, antes" width={420} height={420} loading="lazy" className="w-full rounded-2xl" />
            <figcaption className="mt-2 font-mono text-xs text-papel/80">antes · foto do celular</figcaption>
          </div>
          <div>
            <img src="/visuals/casos/magicfood-depois.webp" alt="O mesmo hambúrguer depois do Magic Food" width={420} height={420} loading="lazy" className="w-full rounded-2xl" />
            <figcaption className="mt-2 font-mono text-xs text-papel/80">depois · Magic Food</figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

