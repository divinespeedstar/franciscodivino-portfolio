import { ArrowUpRight } from "lucide-react";
import { ReactNode } from "react";
import { MAGIC_FOOD, whatsappCom } from "./conteudo";

/* Capítulos 02 a 06: blocos estáticos, sem trilho de rolagem, só com material
   real dos clientes. Números apenas os do inventário; onde não há número, o
   texto diz o que foi feito. Nada da prévia privada da Araújo Joias. */

export function Capitulos() {
  return (
    <>
      <Reels />
      <IcePop />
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

const reels = [
  {
    cliente: "SK Store",
    nome: "Mundo Aberto",
    detalhe: "Reels em estilo game para a loja de peças de celular.",
    slug: "sk-store",
  },
  {
    cliente: "Coisas di Criança",
    nome: "Natal",
    detalhe: "Reels de Natal com 3D e voz de IA para a loja infantil.",
    slug: "coisas-di-crianca",
  },
  {
    cliente: "Top Cell",
    nome: "Assistência e acessórios",
    detalhe: "Anúncio para o Meta Ads com 3D e locução de IA.",
    slug: "top-cell",
  },
];

function Reels() {
  return (
    <section id="reels" className="bg-papel px-5 py-20 sm:px-10 sm:py-24" aria-label="Reels feitos com IA">
      <div className="mx-auto max-w-6xl">
        <Cabecalho numero="02" rotulo="Estúdio de Reels" titulo="Reels feitos com IA, prontos para o anúncio.">
          Vídeo 9:16 com 3D, voz e trilha feitos com IA. Toque para assistir.
        </Cabecalho>
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {reels.map((reel) => (
            <li key={reel.slug} className="rounded-[28px] bg-white p-3 ring-1 ring-tinta/10">
              <video
                className="aspect-[9/16] w-full rounded-[20px] bg-breu object-cover"
                src={`/visuals/reels/${reel.slug}.mp4`}
                poster={`/visuals/reels/${reel.slug}.webp`}
                controls
                muted
                playsInline
                loop
                preload="none"
                width={540}
                height={960}
                aria-label={`Reels ${reel.nome}, ${reel.cliente}`}
              />
              <p className="mt-3 px-2 text-lg font-semibold">{reel.cliente}</p>
              <p className="px-2 pb-2 text-[15px] leading-snug text-tinta/75">{reel.detalhe}</p>
            </li>
          ))}
        </ul>
        <BotaoCaso mensagem="Oi Francisco, vi os Reels no seu site e quero um vídeo assim para a minha loja.">
          Quero um Reels assim
        </BotaoCaso>
      </div>
    </section>
  );
}

const pares = [
  { slug: "icepop-cheese", nome: "Cheese" },
  { slug: "icepop-sorvete", nome: "Sorvete 1 litro" },
  { slug: "icepop-batata", nome: "Batata frita" },
];

function IcePop() {
  return (
    <section className="bg-white px-5 py-20 sm:px-10 sm:py-24" aria-label="Ice Pop: fotos do cardápio com IA">
      <div className="mx-auto max-w-6xl">
        <Cabecalho numero="03" rotulo="Ice Pop · Castanhal" titulo="O mesmo lanche, a foto refeita com IA.">
          As fotos do cardápio da Ice Pop no iFood foram refeitas com IA: fundo limpo, produto em destaque e sem arte
          por cima. Também fiz as capas do iFood e do Facebook e um comercial para o Meta Ads.
        </Cabecalho>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {pares.map((par) => (
            <li key={par.slug} className="overflow-hidden rounded-[24px] bg-papel ring-1 ring-tinta/10">
              <img
                src={`/visuals/casos/${par.slug}.webp`}
                alt={`${par.nome} da Ice Pop: foto antes, à esquerda, e depois, à direita`}
                width={612}
                height={300}
                loading="lazy"
                className="h-auto w-full"
              />
              <p className="px-4 py-3 font-semibold">{par.nome}</p>
            </li>
          ))}
        </ul>
        <BotaoCaso mensagem="Oi Francisco, vi as fotos da Ice Pop no seu site e quero fotos assim no meu cardápio.">
          Quero fotos assim
        </BotaoCaso>
      </div>
    </section>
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

