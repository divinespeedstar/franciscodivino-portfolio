export const WHATSAPP = "https://wa.me/5591984105852";

export function whatsappCom(mensagem: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

export type Sticker = {
  src: string;
  /** Cliente e o que foi feito (lido por leitores de tela na lista oculta). */
  label: string;
};

// Kit de adesivos 3D (arte/adesivos): um objeto por cliente real ou serviço,
// todos no mesmo estilo. A ordem espalha cores e setores pelo anel.
const kit = (slug: string) => `/visuals/adesivos-3d/${slug}.webp`;
export const stickers: Sticker[] = [
  { src: kit("peixaria-peixe-frito"), label: "Peixaria Tempero & Cia: sistema de mesas, caixa, iFood e cardápio digital" },
  { src: kit("skstore-celular"), label: "SK Store: loja online de peças de celular e Reels em estilo game" },
  { src: kit("icepop-taca"), label: "Ice Pop: fotos do cardápio refeitas com IA" },
  { src: kit("villa-cadeira"), label: "Villa Barbearia: app de agendamento e comissões" },
  { src: kit("ia-whatsapp"), label: "Robôs de WhatsApp com IA que atendem e fecham pedidos" },
  { src: kit("araujo-aliancas"), label: "Araújo Joias: catálogo com pedido pelo WhatsApp e filmes de lançamento" },
  { src: kit("brasilmar-moto"), label: "Brasilmar: app do entregador com rastreio e aviso no WhatsApp" },
  { src: kit("magicfood-pizza"), label: "Magic Food: app que gera fotos e vídeos de comida com IA" },
  { src: kit("coisas-vestido"), label: "Coisas di Criança: Reels de Natal com 3D e voz de IA" },
  { src: kit("delacruz-tesoura"), label: "De'la Cruz Barbearia: app de agendamento e gestão" },
  { src: kit("peixaria-painel"), label: "Peixaria Tempero & Cia: painel de pedidos ao vivo" },
  { src: kit("villa-perfume"), label: "Villa Cosméticos: loja online de perfumes integrada ao caixa" },
  { src: kit("estudio-reels"), label: "Estúdio de Reels e anúncios feitos com IA" },
  { src: kit("icepop-burger"), label: "Ice Pop: comercial para o Meta Ads" },
  { src: kit("topcell-conserto"), label: "Top Cell: anúncios em vídeo com 3D e locução de IA" },
  { src: kit("brasilmar-galao"), label: "Brasilmar: sistema de pedidos de água, gás e gelo" },
];

export const servicos = [
  "Robôs de WhatsApp com IA",
  "Apps e sistemas",
  "Reels feitos com IA",
  "Fotos de produto com IA",
  "Lojas online",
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
