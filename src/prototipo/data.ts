export const WHATSAPP = "https://wa.me/5591984105852";

export function whatsappCom(mensagem: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

export type Sticker = {
  src: string;
  /** Cliente e o que a imagem mostra (lido por leitores de tela na lista oculta). */
  label: string;
  /** Recorte com borda branca (true) ou disco redondo (false). */
  cutout?: boolean;
};

// Todos os adesivos vêm de trabalhos reais: fotos geradas com IA, quadros dos
// Reels entregues, logos e produtos dos clientes. A ordem alterna recortes e
// discos e espalha os setores pelo anel.
export const stickers: Sticker[] = [
  { src: "/visuals/adesivos/icepop-sorvete.webp", label: "Ice Pop: foto de sorvete refeita com IA", cutout: true },
  { src: "/visuals/adesivos/peixaria-prato.webp", label: "Peixaria Tempero & Cia: prato do cardápio novo" },
  { src: "/visuals/adesivos/skstore-reel.webp", label: "SK Store: Reel Missão Resgate" },
  { src: "/visuals/adesivos/villa-perfume.webp", label: "Villa Cosméticos: loja online de perfumes", cutout: true },
  { src: "/visuals/adesivos/villa-degrade.webp", label: "Villa Barbearia: app de agendamento" },
  { src: "/visuals/adesivos/araujo-aliancas.webp", label: "Araújo Joias: Reel de Black Friday" },
  { src: "/visuals/adesivos/magicfood-mascote.webp", label: "Magic Food: mascote do app de fotos com IA", cutout: true },
  { src: "/visuals/adesivos/topcell-logo.webp", label: "Top Cell: anúncios em vídeo com 3D" },
  { src: "/visuals/adesivos/coisas-vestido.webp", label: "Coisas di Criança: Reel de Natal" },
  { src: "/visuals/adesivos/brasilmar-agua.webp", label: "Brasilmar: sistema de pedidos de água e gás", cutout: true },
  { src: "/visuals/adesivos/peixaria-logo.webp", label: "Peixaria Tempero & Cia: logo" },
  { src: "/visuals/adesivos/skstore-tela.webp", label: "SK Store: loja de peças de celular" },
  { src: "/visuals/adesivos/icepop-burger.webp", label: "Ice Pop: hambúrguer fotografado com IA", cutout: true },
  { src: "/visuals/adesivos/delacruz-logo.webp", label: "De'la Cruz Barbearia: app de gestão" },
  { src: "/visuals/adesivos/magicfood-pizza.webp", label: "Magic Food: foto de pizza gerada com IA" },
  { src: "/visuals/adesivos/villa-mascote.webp", label: "Villa Cosméticos: mascote da loja" },
  { src: "/visuals/adesivos/icepop-reel.webp", label: "Ice Pop: comercial Cada taça é uma festa" },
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
