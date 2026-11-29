// Contatos vêm do arquivo único do site (o mesmo do master).
export {
  INSTAGRAM,
  INSTAGRAM_HANDLE,
  TELEFONE,
  WHATSAPP_NUMERO,
  WHATSAPP_SITE,
  whatsappCom,
} from "../contato";

/* Números reais, copiados de
   research_notes/Referências chinesas design portfolio IA/projetos_reais_inventario.md.
   Regra do projeto: só entra métrica que existe no sistema de origem. */
export const PEIXARIA = {
  cliente: "Peixaria Tempero & Cia",
  pedidos30Dias: "1.265",
  faturamento30Dias: "R$ 87.085,92",
  registro: "registro de 20/09/2026",
  totalPedidos: "~9.427 pedidos no total até 10/10/2026",
};

export const MAGIC_FOOD = {
  usuarios: "24",
  geracoes: "3.034",
  mensagensAgente: "1.922",
  registro: "registro de 12/11/2026",
};

export const SK_STORE = { produtos: "958" };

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

export type Sticker = {
  src: string;
  /** Cliente e o que foi feito (lido por leitores de tela na lista oculta). */
  label: string;
};

// Kit de adesivos 3D (arte/adesivos): um objeto por cliente real ou serviço.
const kit = (slug: string) => `/visuals/adesivos-3d/${slug}.webp`;

// O adesivo da Peixaria sai do anel e cai no cartão de prova do topo.
export const adesivoPeixaria: Sticker = {
  src: kit("peixaria-peixe-frito"),
  label: "Peixaria Tempero & Cia: sistema de mesas, caixa, iFood e cardápio digital",
};

// Anel do topo: 7 adesivos (+ o da Peixaria = 8). A ordem espalha cores pelo anel.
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
