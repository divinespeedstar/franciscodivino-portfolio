import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useRef } from "react";
import { Numero, NUMEROS, PLATAFORMAS, ZAP } from "./conteudo";
import { BotaoZap, Cabecalho, Secao } from "./ui";
import { useFaixa } from "./useFaixa";

/* 05 · Números. Gesto: régua. Cada número entra deslizando de lado, preso à
   rolagem, em tipografia gigante sobre uma régua milimetrada; ao lado, quem,
   o quê, a fonte e a data. Nenhum gráfico, nenhum número sem fonte.
   "Reduzir movimento": os números já estão no lugar. */

export function CapNumeros() {
  return (
    <Secao id="numeros" tom="jambu" z={6} rotulo="Números com fonte" className="halftone px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <Cabecalho numero="05" rotulo="Tráfego e resultado" titulo="Só número que eu consigo mostrar a fonte.">
          Cada número abaixo saiu do sistema ou do painel do cliente, com a data do registro. O que eu ainda não posso
          provar fica de fora.
        </Cabecalho>

        <ol className="mt-12 flex flex-col">
          {NUMEROS.map((numero, indice) => (
            <Linha key={numero.valor} numero={numero} lado={indice % 2 === 0 ? 1 : -1} />
          ))}
        </ol>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[32px] bg-tinta p-6 text-papel sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-papel/70">Onde eu opero os anúncios</p>
            <ul className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
              {PLATAFORMAS.map((plataforma) => (
                <li key={plataforma.nome} className="flex items-center gap-2.5">
                  <img src={plataforma.logo} alt="" width={28} height={28} loading="lazy" className="h-7 w-7 rounded-md bg-white object-contain p-0.5" />
                  <span className="text-[15px] font-semibold">{plataforma.nome}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] leading-relaxed text-papel/75">
              Logo de plataforma não é resultado. É só onde o anúncio roda; o resultado é o número com fonte, acima.
            </p>
          </div>
          <div className="rounded-[32px] border-2 border-dashed border-tinta/40 p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-tinta/70">O que eu ainda não mostro</p>
            <p className="mt-4 text-[17px] font-semibold leading-snug">
              Alcance, custo por conversa e vendas dos anúncios dos clientes.
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-tinta/80">
              Só entra aqui com o relatório do Gerenciador de Anúncios na mão e com a autorização do cliente. Até lá, nada de
              número “mais ou menos”.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <BotaoZap href={ZAP.numeros}>Quero esses números na minha loja</BotaoZap>
        </div>
      </div>
    </Secao>
  );
}

function Linha({ numero, lado }: { numero: Numero; lado: 1 | -1 }) {
  const ref = useRef<HTMLLIElement>(null);
  const parado = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const x = useFaixa(scrollYProgress, [0, 1], [`${lado * 18}%`, "0%"]);
  // Número longo (R$ 87.085,92) encolhe para caber numa linha no celular.
  const tamanho = `clamp(2.4rem, ${Math.min(24, 118 / numero.valor.length).toFixed(1)}vw, 9.5rem)`;

  return (
    <li ref={ref} className="regua grid gap-x-10 gap-y-2 border-b-2 border-tinta py-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:py-8">
      <motion.p
        className="numero-gigante whitespace-nowrap leading-[0.85]"
        style={{ fontSize: tamanho, ...(parado ? {} : { x }) }}
      >
        {numero.valor}
      </motion.p>
      <div>
        <p className="text-[17px] font-semibold leading-snug">
          {numero.oque} · <span className="underline decoration-2 underline-offset-4">{numero.quem}</span>
        </p>
        <p className="mt-1 font-mono text-[12px] leading-relaxed text-tinta/75">Fonte: {numero.fonte}</p>
      </div>
    </li>
  );
}
