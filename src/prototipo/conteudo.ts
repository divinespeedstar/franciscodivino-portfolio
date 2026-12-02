/* Fonte da verdade da v2: clientes, números, links e textos de cada capítulo.
   Regra do projeto: nenhum número solto no JSX e nenhum número que não esteja
   em research_notes/Referências chinesas design portfolio IA/projetos_reais_inventario.md.
   Procedência de cada arquivo de public/v2 em reports/v2-inventario.md. */

import { whatsappCom } from "../contato";

export {
  INSTAGRAM,
  INSTAGRAM_HANDLE,
  TELEFONE,
  WHATSAPP_NUMERO,
  WHATSAPP_SITE,
  whatsappCom,
} from "../contato";

const v2 = (arquivo: string) => `/v2/${arquivo}`;

/* ───────────── Números (um fato por constante) ───────────── */

export const PEIXARIA = {
  cliente: "Peixaria Tempero & Cia",
  cidade: "Barcarena (PA)",
  pedidos30Dias: "1.265",
  faturamento30Dias: "R$ 87.085,92",
  registro: "registro de 20/09/2026",
  totalPedidos: "~9.427 pedidos no total até 10/10/2026",
  mesas: "20",
};

export const MAGIC_FOOD = {
  usuarios: "24",
  geracoes: "3.034",
  mensagensAgente: "1.922",
  registro: "registro de 12/11/2026",
  site: "https://www.magicfood.app",
  siteRotulo: "magicfood.app",
};

export const SK_STORE = { produtos: "958", cidades: "3" };

export const ICE_POP = {
  visitas: "770",
  pedidos: "65",
  conversao: "8,44%",
  periodo: "30 dias no iFood, antes das fotos novas",
};

export const ARAUJO = { pecas: "240", desde: "1959" };

/* ───────────── Oferta e clientes ───────────── */

export const OFERTA = "Sistemas, robôs de WhatsApp e Reels com IA para lojas e restaurantes de Castanhal e Belém.";

export const clientes = [
  "Peixaria Tempero & Cia",
  "Magic Food",
  "Ice Pop",
  "Brasilmar",
  "De'la Cruz Barbearia",
  "Villa Barbearia",
  "Villa Cosméticos",
  "SK Store",
  "Araújo Joias",
  "Top Cell",
  "Coisas di Criança",
];

/* ───────────── WhatsApp por origem (o texto diz de qual capítulo veio) ───────────── */

export const ZAP = {
  topo: whatsappCom("Oi Francisco, vim pelo seu site e quero saber mais."),
  peixaria: whatsappCom("Oi Francisco, vi o caso da Peixaria Tempero & Cia no seu site e quero um sistema assim."),
  sites: whatsappCom("Oi Francisco, vi os sites no seu portfolio e quero uma loja online para o meu negócio."),
  sistemas: whatsappCom("Oi Francisco, vi os apps e sistemas no seu site e quero um para o meu negócio."),
  reels: whatsappCom("Oi Francisco, vi os Reels no seu site e quero um vídeo assim para a minha loja."),
  numeros: whatsappCom("Oi Francisco, vi os números no seu site e quero conversar sobre a minha loja."),
  magicFood: whatsappCom("Oi Francisco, vi o Magic Food no seu site e quero fotos de comida com IA."),
  servicos: whatsappCom("Oi Francisco, vi os serviços no seu site e quero um orçamento."),
  contato: whatsappCom("Oi Francisco, vim pelo seu site e quero saber mais."),
};

/* ───────────── Menu ───────────── */

export const MENU = [
  { href: "#peixaria", rotulo: "Casos" },
  { href: "#sites", rotulo: "Sites" },
  { href: "#sistemas", rotulo: "Sistemas" },
  { href: "#reels", rotulo: "Reels" },
  { href: "#contato", rotulo: "Contato" },
];

/* ───────────── Adesivos do topo (kit em arte/adesivos) ───────────── */

export type Sticker = { src: string; label: string };
const kit = (slug: string) => `/visuals/adesivos-3d/${slug}.webp`;
export const adesivo = kit;

export const adesivoPeixaria: Sticker = {
  src: kit("peixaria-peixe-frito"),
  label: "Peixaria Tempero & Cia: sistema de mesas, caixa, iFood e cardápio digital",
};

export const stickers: Sticker[] = [
  { src: kit("skstore-celular"), label: "SK Store: loja online de peças de celular e Reels em estilo game" },
  { src: kit("icepop-taca"), label: "Ice Pop: fotos do cardápio refeitas com IA" },
  { src: kit("villa-cadeira"), label: "Villa Barbearia: app de agendamento e comissões" },
  { src: kit("ia-whatsapp"), label: "Robôs de WhatsApp com IA que atendem e fecham pedidos" },
  { src: kit("brasilmar-moto"), label: "Brasilmar: app do entregador com rastreio e aviso no WhatsApp" },
  { src: kit("magicfood-pizza"), label: "Magic Food: app que gera fotos e vídeos de comida com IA" },
  { src: kit("coisas-vestido"), label: "Coisas di Criança: Reels de Natal com 3D e voz de IA" },
];

// Itens reais do cardápio da Peixaria (nomes tirados do sistema).
export const pratos = [
  "Camarão Empanado com Fritas",
  "Camarão Rosa Crocante",
  "Filhote frito",
  "Dourada",
  "Pescada",
  "Açaí",
];

/* ───────────── 02 · Sites ───────────── */

export type Site = {
  id: string;
  cliente: string;
  lugar: string;
  oque: string;
  linha: string; // resultado ou fato em uma linha
  endereco: string;
  desktop: { src: string; w: number; h: number };
  celular: { src: string; w: number; h: number };
  internas: { src: string; w: number; h: number; rotulo: string }[];
  adesivo: string;
};

export const SITES: Site[] = [
  {
    id: "villa-cosmeticos",
    cliente: "Villa Cosméticos",
    lugar: "Barcarena (PA) · envia para todo o Brasil",
    oque: "Loja online de perfumes árabes com sacola, frete por CEP, Pix com desconto e cartão. O estoque é o mesmo do caixa da loja.",
    linha: "Do produto ao “pagamento confirmado” sem sair do site.",
    endereco: "villacosmeticos.com.br",
    desktop: { src: v2("site-villa-desktop.webp"), w: 1280, h: 2400 },
    celular: { src: v2("site-villa-celular.webp"), w: 600, h: 4200 },
    internas: [
      { src: v2("site-villa-produto.webp"), w: 600, h: 1300, rotulo: "Produto" },
      { src: v2("site-villa-checkout.webp"), w: 600, h: 1300, rotulo: "Checkout" },
    ],
    adesivo: kit("villa-perfume"),
  },
  {
    id: "sk-store",
    cliente: "SK Store",
    lugar: `Peças e conserto de celular · ${SK_STORE.cidades} lojas no Pará`,
    oque: "E-commerce ligado ao ERP da loja: busca por modelo, estoque por cidade, orçamento no WhatsApp e área de atacado para assistências (CNPJ).",
    linha: `${SK_STORE.produtos} produtos sincronizados com o estoque da loja física.`,
    endereco: "skstore.com.br",
    desktop: { src: v2("site-sk-desktop.webp"), w: 1280, h: 3600 },
    celular: { src: v2("site-sk-celular.webp"), w: 390, h: 3400 },
    internas: [
      { src: v2("site-sk-categorias.webp"), w: 390, h: 844, rotulo: "Peças por tipo" },
      { src: v2("site-sk-atacado.webp"), w: 1280, h: 800, rotulo: "Atacado" },
    ],
    adesivo: kit("skstore-celular"),
  },
  {
    id: "brasilmar",
    cliente: "Brasilmar",
    lugar: "Água, gás e gelo · Vila dos Cabanos (PA)",
    oque: "Site e app de pedido da distribuidora: o cliente pede pelo celular, acompanha a entrega e recebe o aviso no WhatsApp.",
    linha: "Pedido de gás e água pelo celular, com o entregador no mapa.",
    endereco: "brasilmar.vercel.app",
    desktop: { src: v2("site-brasilmar-desktop.webp"), w: 1280, h: 3600 },
    celular: { src: v2("site-brasilmar-celular.webp"), w: 600, h: 4200 },
    internas: [],
    adesivo: kit("brasilmar-galao"),
  },
];

/* ───────────── 03 · Sistemas e apps ───────────── */

export type Tela = { src: string; w: number; h: number; tipo: "celular" | "computador" | "impresso"; legenda: string };
export type Sistema = {
  id: string;
  cliente: string;
  lugar: string;
  oque: string;
  partes: string[];
  cursores: { nome: string; cor: string }[];
  telas: Tela[];
  adesivo: string;
};

export const SISTEMAS: Sistema[] = [
  {
    id: "peixaria",
    cliente: PEIXARIA.cliente,
    lugar: `Restaurante · ${PEIXARIA.mesas} mesas · ${PEIXARIA.cidade}`,
    oque: `${PEIXARIA.pedidos30Dias} pedidos pagos em 30 dias passaram por este sistema (${PEIXARIA.registro}).`,
    partes: ["Mesas e comandas", "Caixa e PDV", "Sincronizador iFood", "Cardápio com QR na mesa"],
    cursores: [
      { nome: "Garçom", cor: "bg-urucum text-white" },
      { nome: "Cliente", cor: "bg-rio text-white" },
    ],
    telas: [
      { src: v2("sis-peixaria-cardapio-mesa.webp"), w: 1400, h: 939, tipo: "impresso", legenda: "Cardápio de mesa com o QR “peça pela mesa”" },
      { src: v2("sis-peixaria-acompanhar.webp"), w: 600, h: 1298, tipo: "celular", legenda: "Acompanhar pedido, no celular do cliente" },
      { src: v2("sis-peixaria-acesso.webp"), w: 1280, h: 800, tipo: "computador", legenda: "Entrada da equipe (o painel é fechado por senha)" },
    ],
    adesivo: kit("peixaria-painel"),
  },
  {
    id: "brasilmar",
    cliente: "Brasilmar",
    lugar: "Distribuidora · Vila dos Cabanos (PA)",
    oque: "Loja, painel da distribuidora, app do entregador com rastreio e aviso automático no WhatsApp quando o pedido sai.",
    partes: ["Pedidos", "Entregadores e mapa", "Caixa", "Clientes e relatórios"],
    cursores: [
      { nome: "Cliente", cor: "bg-rio text-white" },
      { nome: "Entregador", cor: "bg-jambu text-tinta" },
    ],
    telas: [{ src: v2("sis-brasilmar-entrar.webp"), w: 600, h: 1298, tipo: "celular", legenda: "Entrada do app do cliente" }],
    adesivo: kit("brasilmar-moto"),
  },
  {
    id: "delacruz",
    cliente: "De'la Cruz Barbearia",
    lugar: "Barbearia · Barcarena (PA)",
    oque: "App de agendamento e gestão: caixa, comissões, painel do barbeiro e da direção, lembrete no WhatsApp.",
    partes: ["Agendamento", "Painel do barbeiro", "Comissões", "Lembretes no WhatsApp"],
    cursores: [
      { nome: "Cliente", cor: "bg-rio text-white" },
      { nome: "Barbeiro", cor: "bg-jambu text-tinta" },
    ],
    telas: [
      { src: v2("sis-delacruz-inicio.webp"), w: 600, h: 1298, tipo: "celular", legenda: "Início do app: “toque na logo” para agendar" },
      { src: v2("sis-delacruz-desktop.webp"), w: 1280, h: 800, tipo: "computador", legenda: "delacruzbarbearia.com.br no computador" },
    ],
    adesivo: kit("delacruz-tesoura"),
  },
  {
    id: "villa-barbearia",
    cliente: "Villa Barbearia",
    lugar: "Barbearia · 4 barbeiros · Vila dos Cabanos (PA)",
    oque: "App de agendamento instalável, área da equipe com comissões e notificação de horário marcado.",
    partes: ["Agendar", "Área da equipe", "Comissões", "Notificações"],
    cursores: [
      { nome: "Cliente", cor: "bg-rio text-white" },
      { nome: "Barbeiro", cor: "bg-urucum text-white" },
    ],
    telas: [
      { src: v2("sis-villab-inicio.webp"), w: 600, h: 1409, tipo: "celular", legenda: "Início do app, com o botão de agendar" },
      { src: v2("sis-villab-desktop.webp"), w: 1280, h: 880, tipo: "computador", legenda: "A mesma tela no computador" },
    ],
    adesivo: kit("villa-cadeira"),
  },
];

/* ───────────── 04 · Reels ───────────── */

export type Reel = { slug: string; cliente: string; titulo: string };
export const REELS: { categoria: string; nota: string; itens: Reel[] }[] = [
  {
    categoria: "Comida e produto",
    nota: "O produto é o herói: preço, foto e endereço na tela.",
    itens: [
      { slug: "ice-pop-comercial", cliente: "Ice Pop", titulo: "Cada taça é uma festa" },
      { slug: "peixaria-cardapio-novo", cliente: "Peixaria Tempero & Cia", titulo: "O cardápio de cara nova" },
      { slug: "top-cell-black", cliente: "Top Cell", titulo: "Black da Top Cell" },
      { slug: "coisas-di-crianca-natal", cliente: "Coisas di Criança", titulo: "Chegou o Natal" },
    ],
  },
  {
    categoria: "Game e cinema com IA",
    nota: "Cena filmada que não foi filmada: vídeo gerado com IA e montado em código.",
    itens: [
      { slug: "sk-store-mundo-aberto", cliente: "SK Store", titulo: "Mundo Aberto" },
      { slug: "sk-store-missao-resgate", cliente: "SK Store", titulo: "Missão Resgate" },
      { slug: "araujo-joias-formatura-ia", cliente: "Araújo Joias", titulo: "Formatura" },
    ],
  },
  {
    categoria: "3D e animação",
    nota: "Produtos em 3D, ilustração 2.5D e locução com voz de IA.",
    itens: [
      { slug: "coisas-di-crianca-natal-encantado", cliente: "Coisas di Criança", titulo: "Natal Encantado" },
      { slug: "top-cell-assistencia", cliente: "Top Cell", titulo: "Assistência e acessórios" },
      { slug: "araujo-joias-historia-2-5d", cliente: "Araújo Joias", titulo: "A veia do amor" },
    ],
  },
  {
    categoria: "Tutorial e loja",
    nota: "Mostrar o caminho: do site ao balcão.",
    itens: [
      { slug: "sk-store-tutorial-site", cliente: "SK Store", titulo: "Tutorial do site" },
      { slug: "top-cell-pecas", cliente: "Top Cell", titulo: "Assistência e peças" },
    ],
  },
];
export const reelMp4 = (slug: string) => v2(`reels/reel-${slug}.mp4`);
export const reelPoster = (slug: string) => v2(`reels/reel-${slug}.webp`);
export const TOTAL_REELS = REELS.reduce((n, g) => n + g.itens.length, 0);

/* ───────────── 05 · Números ───────────── */

export type Numero = { valor: string; oque: string; quem: string; fonte: string };
export const NUMEROS: Numero[] = [
  { valor: PEIXARIA.pedidos30Dias, oque: "pedidos pagos em 30 dias", quem: PEIXARIA.cliente, fonte: `sistema da Peixaria · ${PEIXARIA.registro}` },
  { valor: PEIXARIA.faturamento30Dias, oque: "nesses mesmos 30 dias", quem: PEIXARIA.cliente, fonte: `sistema da Peixaria · ${PEIXARIA.registro}` },
  { valor: SK_STORE.produtos, oque: "produtos sincronizados com o estoque", quem: "SK Store", fonte: "integração do site com o ERP da loja" },
  { valor: MAGIC_FOOD.geracoes, oque: "fotos e vídeos gerados por restaurantes", quem: "Magic Food", fonte: `banco do Magic Food · ${MAGIC_FOOD.registro}` },
  {
    valor: ICE_POP.conversao,
    oque: `de conversão antes: ${ICE_POP.visitas} visitas → ${ICE_POP.pedidos} pedidos`,
    quem: "Ice Pop",
    fonte: `painel do iFood · ${ICE_POP.periodo} (é o ponto de partida, não o resultado)`,
  },
];

export const PLATAFORMAS = [
  { nome: "Meta Ads", logo: "/visuals/brands/meta-ads.png" },
  { nome: "Google Ads", logo: "/visuals/brands/google-ads.png" },
  { nome: "TikTok Ads", logo: "/visuals/brands/tiktok-ads.png" },
  { nome: "iFood", logo: "/visuals/brands/ifood.png" },
];

/* ───────────── 06 · Magic Food ───────────── */

export const MF = {
  telas: [
    { src: v2("mf-inicio-celular.webp"), w: 600, h: 1298, legenda: "Início" },
    { src: v2("mf-criar-foto-celular.webp"), w: 600, h: 1298, legenda: "Criar foto" },
  ],
  computador: { src: v2("mf-inicio-computador.webp"), w: 1280, h: 800 },
  pares: [
    { antes: v2("mf-burger-antes.webp"), depois: v2("mf-burger-depois.webp"), aw: 600, ah: 600, nome: "Hambúrguer" },
    { antes: v2("mf-cenario-3-antes.webp"), depois: v2("mf-cenario-3-depois.webp"), aw: 600, ah: 489, nome: "Lanche com fritas" },
    { antes: v2("mf-cenario-5-antes.webp"), depois: v2("mf-cenario-5-depois.webp"), aw: 600, ah: 801, nome: "Camarão empanado" },
  ],
  fotoViraVideo: { mp4: v2("mf-foto-vira-video.mp4"), poster: v2("mf-foto-vira-video.webp") },
  comercial: { mp4: v2("mf-comercial-pizza.mp4"), poster: v2("mf-comercial-pizza.webp") },
  mascote: { mp4: v2("mf-mascote-agente.mp4"), poster: v2("mf-mascote-agente.webp") },
};

/* ───────────── 07 · Projetos pessoais ───────────── */

export const PESSOAIS = {
  folhaAdesivos: { src: v2("pessoal-folha-adesivos.webp"), w: 1400, h: 1525 },
  testeEstilo: { src: v2("pessoal-teste-estilo.webp"), w: 800, h: 413 },
};

/* ───────────── 08 · Serviços ───────────── */

export const SERVICOS = [
  { nome: "Sistemas e apps", prova: `Peixaria: ${PEIXARIA.pedidos30Dias} pedidos pagos em 30 dias pelo sistema.`, adesivo: kit("peixaria-painel"), cor: "bg-floresta text-papel", grande: true },
  { nome: "Reels com IA", prova: `${TOTAL_REELS} Reels nesta página, de 6 lojas.`, adesivo: kit("estudio-reels"), cor: "bg-urucum text-white" },
  { nome: "Robôs de WhatsApp", prova: "Atendem, montam o pedido e avisam a entrega.", adesivo: kit("ia-whatsapp"), cor: "bg-jambu text-tinta" },
  { nome: "Tráfego pago", prova: "Meta, Google e TikTok, com o WhatsApp rastreando a origem.", adesivo: kit("topcell-conserto"), cor: "bg-rio text-white" },
  { nome: "Redes sociais", prova: "Flyers, capas do iFood e do Facebook, legendas.", adesivo: kit("icepop-burger"), cor: "bg-white text-tinta" },
  { nome: "Marca e logo", prova: "Cardápio novo da Peixaria, marca e mascote do Magic Food.", adesivo: kit("araujo-aliancas"), cor: "bg-acai text-papel" },
];

/* ───────────── 09 · Stack (só o que está no código dos projetos) ───────────── */

export const STACK = [
  "React", "Vite", "TypeScript", "Supabase", "Cloudflare Workers", "Vercel",
  "Remotion", "Three.js", "React Three Fiber", "ElevenLabs", "Seedance", "Seedream",
  "Gemini", "GPT Image", "Claude Code", "Codex", "Python", "ffmpeg", "Playwright",
];

/* ───────────── Sobre ───────────── */

// Cresce até 5 fotos: é só colocar os arquivos de fotos-instagram/ (WebP ≤ 200 KB) nesta lista.
export const FOTOS_SOBRE: { src: string; w: number; h: number; alt: string; recorte?: boolean }[] = [
  { src: v2("sobre-retrato-adesivo.webp"), w: 560, h: 725, alt: "Francisco Divino, recortado como adesivo", recorte: true },
  { src: v2("sobre-retrato-duotone.webp"), w: 600, h: 600, alt: "Rosto de Francisco Divino em duotone laranja" },
];
