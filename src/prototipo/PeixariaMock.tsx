import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChefHat,
  LayoutDashboard,
  MessageCircle,
  QrCode,
  ReceiptText,
  RefreshCw,
  Table2,
  UtensilsCrossed,
} from "lucide-react";
import { useEffect, useState } from "react";
import { pratos } from "./conteudo";

/* Interface ilustrativa baseada no sistema real da Peixaria Tempero & Cia.
   Os nomes de pratos e as telas existem no sistema; as quantidades mostradas
   aqui são só estado de tela, não resultado. */

type MockProps = { compact: boolean };

const canais = {
  mesa: "bg-rio text-white",
  whatsapp: "bg-[#25D366] text-tinta",
  ifood: "bg-urucum-texto text-white",
  balcao: "bg-tinta text-papel",
} as const;

type Canal = keyof typeof canais;

const pedidos: { coluna: number; canal: Canal; origem: string; itens: string }[] = [
  { coluna: 0, canal: "whatsapp", origem: "WhatsApp · IA", itens: `${pratos[0]} ×1` },
  { coluna: 0, canal: "ifood", origem: "iFood", itens: `${pratos[3]} ×2` },
  { coluna: 1, canal: "mesa", origem: "Mesa 7", itens: `${pratos[1]} · ${pratos[5]} ×2` },
  { coluna: 1, canal: "mesa", origem: "Mesa 12", itens: `${pratos[2]} ×1` },
  { coluna: 2, canal: "balcao", origem: "Balcão", itens: `${pratos[4]} ×3` },
  { coluna: 2, canal: "mesa", origem: "Mesa 3", itens: `${pratos[0]} ×2` },
];

const mesas = Array.from({ length: 20 }, (_, index) => {
  const numero = index + 1;
  const estado = [3, 7, 12, 18].includes(numero) ? "conta" : numero % 3 === 0 || numero % 4 === 0 || numero < 6 ? "ocupada" : "livre";
  return { numero, estado };
});

const corMesa = {
  livre: "bg-papel text-tinta/70 border border-tinta/10",
  ocupada: "bg-rio text-white",
  conta: "bg-urucum-texto text-white",
} as const;

export function DashboardTop({ compact, live }: MockProps & { live: boolean }) {
  const colunas = ["Recebidos", "Na cozinha", "Prontos"];

  return (
    <div className="relative flex h-full w-full overflow-hidden rounded-[22px] bg-white text-tinta shadow-[0_30px_80px_-30px_rgb(17_17_17/0.45)] ring-1 ring-tinta/10">
      {!compact && (
        <aside className="flex w-[196px] shrink-0 flex-col gap-1 bg-floresta p-4 text-papel">
          <div className="mb-5 flex items-center gap-2.5">
            <img src="/visuals/adesivos/peixaria-logo.webp" alt="" className="h-11 w-11" />
            <div className="leading-tight">
              <p className="text-[13px] font-bold">Tempero & Cia</p>
              <p className="font-mono text-[10px] text-papel/60">peixaria · 20 mesas</p>
            </div>
          </div>
          {[
            [LayoutDashboard, "Pedidos", true],
            [Table2, "Mesas e comandas", false],
            [ReceiptText, "Caixa", false],
            [UtensilsCrossed, "Cardápio digital", false],
            [RefreshCw, "Sincronizador iFood", false],
            [Bell, "Transmissões", false],
          ].map(([Icon, nome, ativo]) => {
            const I = Icon as typeof LayoutDashboard;
            return (
              <div
                key={nome as string}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] ${ativo ? "bg-jambu font-semibold text-tinta" : "text-papel/75"}`}
              >
                <I size={15} aria-hidden="true" />
                {nome as string}
              </div>
            );
          })}
          <div className="mt-auto rounded-2xl bg-papel/10 p-3">
            <p className="flex items-center gap-2 text-[12px] font-semibold">
              <span className="pulso inline-block h-2 w-2 rounded-full bg-jambu" />
              IA no WhatsApp
            </p>
            <p className="mt-1 font-mono text-[10px] leading-snug text-papel/60">atende, monta o pedido e manda para a cozinha</p>
          </div>
        </aside>
      )}

      <div className={`flex min-w-0 flex-1 flex-col ${compact ? "gap-3 p-4" : "gap-4 p-6"}`}>
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {compact && <img src="/visuals/adesivos/peixaria-logo.webp" alt="" className="h-9 w-9" />}
            <div>
              <p className={`${compact ? "text-[17px]" : "text-[22px]"} font-bold leading-none`}>Pedidos ao vivo</p>
              <p className="mt-1 font-mono text-[10px] text-tinta/70">salão + delivery · tudo no mesmo painel</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-tinta px-3 py-1.5 font-mono text-[10px] text-papel">
            <span className="pulso inline-block h-1.5 w-1.5 rounded-full bg-jambu" />
            ao vivo
          </span>
        </header>

        <div className={`grid gap-2.5 ${compact ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            ["Mesas ocupadas", "14/20", Table2],
            ["Na cozinha", "6", ChefHat],
            ["Do iFood", "3", RefreshCw],
            ["Pelo WhatsApp", "4", MessageCircle],
          ].map(([rotulo, valor, Icon]) => {
            const I = Icon as typeof Table2;
            return (
              <div key={rotulo as string} className="rounded-2xl bg-papel p-3">
                <I size={15} className="text-tinta/45" aria-hidden="true" />
                <p className="mt-2 font-mono text-[20px] font-semibold leading-none tabular-nums">{valor as string}</p>
                <p className="mt-1 text-[11px] text-tinta/70">{rotulo as string}</p>
              </div>
            );
          })}
        </div>

        <div className={`grid min-h-0 flex-1 gap-3 ${compact ? "grid-cols-1 grid-rows-[minmax(0,1fr)_auto]" : "grid-cols-[1fr_1fr_1fr_236px]"}`}>
          {(compact ? [0] : [0, 1, 2]).map((coluna) => (
            <div key={coluna} className="flex min-h-0 flex-col gap-2 overflow-hidden rounded-2xl bg-papel/70 p-2.5">
              <p className="px-1 font-mono text-[10px] uppercase tracking-wider text-tinta/70">
                {compact ? "Últimos pedidos" : colunas[coluna]}
              </p>
              {pedidos
                .filter((pedido) => compact || pedido.coluna === coluna)
                .slice(0, compact ? 3 : 2)
                .map((pedido) => (
                  <div key={pedido.origem + pedido.itens} className="rounded-xl bg-white p-2.5 shadow-sm ring-1 ring-tinta/5">
                    <span className={`inline-block rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold ${canais[pedido.canal]}`}>
                      {pedido.origem}
                    </span>
                    <p className="mt-1.5 text-[12px] font-medium leading-snug">{pedido.itens}</p>
                  </div>
                ))}
            </div>
          ))}

          <div className="flex flex-col gap-2 rounded-2xl bg-papel/70 p-2.5">
            <p className="px-1 font-mono text-[10px] uppercase tracking-wider text-tinta/70">Mesas</p>
            <div className={`grid gap-1.5 ${compact ? "grid-cols-10" : "grid-cols-5"}`}>
              {mesas.map((mesa) => (
                <div
                  key={mesa.numero}
                  className={`grid aspect-square place-items-center rounded-lg font-mono text-[10px] font-semibold ${corMesa[mesa.estado as keyof typeof corMesa]} ${
                    mesa.numero === 7 && live ? "ring-2 ring-jambu ring-offset-1" : ""
                  }`}
                >
                  {mesa.numero}
                </div>
              ))}
            </div>
            <div className="mt-1 flex gap-2 px-1 font-mono text-[9px] text-tinta/70">
              <span>■ ocupada</span>
              <span className="text-urucum-texto">■ pedindo a conta</span>
            </div>
          </div>
        </div>
      </div>

      {live && <Cursores compact={compact} />}
      {live && <Avisos compact={compact} />}
    </div>
  );
}

/* Cursores nomeados andando pela tela, como os da Ardot. */
function Cursores({ compact }: MockProps) {
  const roteiros = compact
    ? [
        { nome: "Cliente", cor: "bg-rio text-white", left: ["70%", "30%", "34%", "70%"], top: ["86%", "52%", "55%", "86%"], dur: 7 },
        { nome: "IA", cor: "bg-jambu text-tinta", left: ["14%", "60%", "56%", "14%"], top: ["40%", "62%", "66%", "40%"], dur: 6 },
        { nome: "Garçom", cor: "bg-urucum text-white", left: ["80%", "62%", "66%", "80%"], top: ["22%", "78%", "74%", "22%"], dur: 8 },
      ]
    : [
        { nome: "Cliente", cor: "bg-rio text-white", left: ["40%", "28%", "30%", "40%"], top: ["88%", "50%", "53%", "88%"], dur: 7 },
        { nome: "IA", cor: "bg-jambu text-tinta", left: ["26%", "46%", "49%", "26%"], top: ["40%", "56%", "60%", "40%"], dur: 6.2 },
        { nome: "Garçom", cor: "bg-urucum text-white", left: ["92%", "86%", "88%", "92%"], top: ["86%", "46%", "48%", "86%"], dur: 8 },
      ];

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {roteiros.map((cursor) => (
        <motion.div
          key={cursor.nome}
          className="absolute"
          initial={{ left: cursor.left[0], top: cursor.top[0] }}
          animate={{ left: cursor.left, top: cursor.top, scale: [1, 1, 0.86, 1] }}
          transition={{ duration: cursor.dur, times: [0, 0.45, 0.55, 1], repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" className="drop-shadow">
            <path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="#111" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <span className={`ml-3 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold shadow ${cursor.cor}`}>{cursor.nome}</span>
        </motion.div>
      ))}
    </div>
  );
}

const avisos = [
  ["WhatsApp", "IA confirmou o pedido e mandou para a cozinha"],
  ["iFood", "pedido sincronizado no painel"],
  ["Mesa 7", "comanda aberta pelo cardápio digital"],
  ["Caixa", "Mesa 12 pagou no Pix · comanda fechada"],
];

function Avisos({ compact }: MockProps) {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndice((atual) => (atual + 1) % avisos.length), 2400);
    return () => window.clearInterval(id);
  }, []);

  const [origem, texto] = avisos[indice];

  return (
    <div className={`pointer-events-none absolute right-4 w-[260px] ${compact ? "bottom-4" : "top-4"}`} aria-live="off">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={indice}
          initial={{ opacity: 0, y: -14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="flex items-start gap-2.5 rounded-2xl bg-tinta/90 p-3 text-papel shadow-xl backdrop-blur"
        >
          <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-jambu" />
          <p className="text-[12px] leading-snug">
            <strong className="font-semibold">{origem}</strong> · {texto}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* Camadas de baixo da vista explodida. */

export function CamadaMesas({ compact }: MockProps) {
  return (
    <div className="flex h-full w-full flex-col gap-4 rounded-[22px] bg-jambu p-6 text-tinta ring-1 ring-tinta/10">
      <p className="titulo-capitulo text-[30px]">Mesas e comandas</p>
      <div className={`grid flex-1 gap-2 ${compact ? "grid-cols-4" : "grid-cols-10"}`}>
        {mesas.map((mesa) => (
          <div key={mesa.numero} className="grid place-items-center rounded-xl bg-tinta/10 font-mono text-[15px] font-semibold">
            {mesa.numero}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CamadaCaixa({ compact }: MockProps) {
  return (
    <div className="flex h-full w-full flex-col gap-4 rounded-[22px] bg-rio p-6 text-white ring-1 ring-tinta/10">
      <p className="titulo-capitulo text-[30px]">Caixa e PDV</p>
      <div className={`grid flex-1 gap-3 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
        {["Pix", "Cartão", "Dinheiro"].map((forma) => (
          <div key={forma} className="flex items-end rounded-2xl bg-white/15 p-4 text-[20px] font-semibold ring-1 ring-white/20">
            {forma}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CamadaIfood({ compact }: MockProps) {
  return (
    <div className="flex h-full w-full flex-col gap-3 rounded-[22px] bg-urucum p-6 text-white ring-1 ring-tinta/10">
      <p className="titulo-capitulo text-[30px]">Sincronizador iFood</p>
      {pratos.slice(0, compact ? 4 : 5).map((prato) => (
        <div key={prato} className="flex items-center justify-between rounded-xl bg-white/15 px-4 py-3 text-[15px]">
          <span>{prato}</span>
          <span className="font-mono text-[12px]">sincronizado ✓</span>
        </div>
      ))}
    </div>
  );
}

export function CamadaCardapio({ compact }: MockProps) {
  return (
    <div className="flex h-full w-full gap-5 rounded-[22px] bg-floresta p-6 text-papel ring-1 ring-tinta/10">
      <div className="flex flex-1 flex-col gap-3">
        <p className="titulo-capitulo text-[30px]">Cardápio digital</p>
        <div className={`grid flex-1 gap-3 ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
          {pratos.slice(0, compact ? 3 : 6).map((prato, index) => (
            <div key={prato} className="flex items-center gap-3 rounded-2xl bg-papel/10 p-3">
              {index === 0 ? (
                <img src="/visuals/adesivos/peixaria-prato.webp" alt="" className="h-12 w-12" />
              ) : (
                <span className="grid h-12 w-12 place-items-center rounded-full bg-papel/15 text-[20px]">🐟</span>
              )}
              <span className="text-[14px] font-medium leading-tight">{prato}</span>
            </div>
          ))}
        </div>
      </div>
      {!compact && (
        <div className="flex w-[180px] flex-col items-center justify-center gap-3 rounded-2xl bg-papel p-4 text-tinta">
          <QrCode size={96} strokeWidth={1.4} aria-hidden="true" />
          <p className="text-center font-mono text-[11px]">Mesa 7 · aponte a câmera e peça</p>
        </div>
      )}
    </div>
  );
}
