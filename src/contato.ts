// Única fonte dos contatos do site. Mudou o número? Mude só aqui.

// Formato internacional: 55 (Brasil) + 91 (DDD) + 984105852.
// Sem o 55, o wa.me lê "91" como o código da Índia e a conversa não abre.
export const WHATSAPP_NUMERO = "5591984105852";
export const TELEFONE = "(91) 98410-5852";
export const INSTAGRAM = "https://instagram.com/franciscodivinoo";
export const INSTAGRAM_HANDLE = "@franciscodivinoo";

export function whatsappCom(mensagem: string) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

// Link padrão dos botões do site.
export const WHATSAPP_SITE = whatsappCom("Oi Francisco, vim pelo seu site e quero saber mais.");

// Link para colar no criativo do anúncio: a mensagem diferente mostra, na
// própria conversa, quantos contatos vieram do tráfego pago.
export const WHATSAPP_ANUNCIO = whatsappCom("Oi Francisco, vim pelo anúncio e quero saber mais.");
