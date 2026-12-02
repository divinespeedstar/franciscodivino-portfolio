import { ArrowUpRight } from "lucide-react";
import { CSSProperties, ReactNode, useEffect, useState } from "react";

/* Peças comuns aos capítulos da v2. */

export const TONS = {
  papel: "bg-papel text-tinta",
  breu: "bg-breu text-papel",
  floresta: "bg-floresta text-papel",
  jambu: "bg-jambu text-tinta",
  rio: "bg-rio text-white",
  tinta: "bg-tinta text-papel",
} as const;
export type Tom = keyof typeof TONS;

/**
 * Capítulo que "sobe" sobre o anterior: cantos de 48–60 px, margem negativa e
 * z-index crescente. overflow-x: clip (não hidden) para não quebrar o sticky
 * dos capítulos que fixam o palco.
 */
export function Secao({
  id,
  tom,
  z,
  rotulo,
  className = "",
  style,
  children,
}: {
  id: string;
  tom: Tom;
  z: number;
  rotulo: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-label={rotulo}
      className={`secao relative -mt-12 overflow-x-clip rounded-t-[44px] sm:rounded-t-[60px] ${TONS[tom]} ${className}`}
      style={{ zIndex: z, ...style }}
    >
      {children}
    </section>
  );
}

/** Número do capítulo + rótulo em mono + um título (o único display da seção). */
export function Cabecalho({
  numero,
  rotulo,
  titulo,
  children,
  claro = false,
  id,
}: {
  numero: string;
  rotulo: string;
  titulo: ReactNode;
  children?: ReactNode;
  claro?: boolean;
  id?: string;
}) {
  return (
    <header className="max-w-3xl">
      <p className={`font-mono text-xs uppercase tracking-[0.25em] ${claro ? "text-papel/70" : "text-tinta/70"}`}>
        {numero} · {rotulo}
      </p>
      <h2 id={id} className="titulo-capitulo mt-3 text-[clamp(2.2rem,6vw,4.4rem)]">
        {titulo}
      </h2>
      {children && (
        <div className={`mt-4 max-w-[52ch] text-[17px] leading-relaxed sm:text-lg ${claro ? "text-papel/85" : "text-tinta/80"}`}>
          {children}
        </div>
      )}
    </header>
  );
}

export function BotaoZap({ href, children, claro = false }: { href: string; children: ReactNode; claro?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-transform active:scale-95 ${
        claro ? "bg-papel text-tinta" : "bg-tinta text-papel"
      }`}
    >
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

/** Só muda ao cruzar o breakpoint (matchMedia), nunca por evento de resize. */
export function useMedia(consulta: string, inicial = false) {
  const [bate, setBate] = useState(() => (typeof window === "undefined" ? inicial : window.matchMedia(consulta).matches));
  useEffect(() => {
    const mq = window.matchMedia(consulta);
    const aoMudar = (evento: MediaQueryListEvent) => setBate(evento.matches);
    setBate(mq.matches);
    mq.addEventListener("change", aoMudar);
    return () => mq.removeEventListener("change", aoMudar);
  }, [consulta]);
  return bate;
}

/** Moldura de navegador: barra com os três pontos e o endereço. */
export function MolduraNavegador({ endereco, children, className = "" }: { endereco: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[18px] bg-white shadow-[0_30px_60px_-30px_rgb(17_17_17/0.5)] ring-1 ring-tinta/15 ${className}`}>
      <div className="flex items-center gap-3 border-b border-tinta/10 bg-[#ECE8DF] px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-urucum" />
          <span className="h-2.5 w-2.5 rounded-full bg-jambu" />
          <span className="h-2.5 w-2.5 rounded-full bg-rio" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-white px-3 py-1 text-center font-mono text-[11px] text-tinta/70">
          {endereco}
        </span>
      </div>
      {children}
    </div>
  );
}

/** Moldura de celular: borda grossa de tinta e cantos de aparelho. */
export function MolduraCelular({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[34px] bg-tinta p-[7px] shadow-[0_24px_50px_-20px_rgb(17_17_17/0.6)] ${className}`}>
      <div className="relative overflow-hidden rounded-[27px] bg-white">{children}</div>
    </div>
  );
}

/** Cursor nomeado (como os da Ardot). A trilha é uma animação CSS em % do palco. */
export function Cursor({ nome, cor, trilha }: { nome: string; cor: string; trilha: 1 | 2 | 3 }) {
  return (
    <div className={`cursor-trilha cursor-trilha-${trilha} pointer-events-none absolute inset-0`} aria-hidden="true">
      <div className="absolute left-0 top-0 flex items-start">
        <svg width="18" height="18" viewBox="0 0 24 24" className="drop-shadow">
          <path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="#111" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <span className={`ml-0.5 mt-3 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold shadow ${cor}`}>{nome}</span>
      </div>
    </div>
  );
}
