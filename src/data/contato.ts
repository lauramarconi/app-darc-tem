/**
 * Dados de contato centralizados — ponto único de manutenção.
 * Altere o telefone, mensagem ou redes aqui e todo o site acompanha.
 */

export const WHATSAPP_NUMERO_E164 = "5519999777253";
export const WHATSAPP_NUMERO_EXIBICAO = "(19) 99977-7253";

/** Mensagem pré-preenchida, já codificada para a URL do WhatsApp. */
export const WHATSAPP_MENSAGEM = "Olá! Gostaria de solicitar um orçamento.";

/** Link direto para conversa no WhatsApp com a mensagem pronta. */
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO_E164}?text=${encodeURIComponent(
  WHATSAPP_MENSAGEM
)}`;

export const INSTAGRAM_HANDLE = "@darctem_arcondicionado";
export const INSTAGRAM_URL = "https://instagram.com/darctem_arcondicionado";

export const AREA_ATENDIMENTO = "Piracicaba e região";
export const HORARIO_ATENDIMENTO = "Segunda a sexta, das 08h às 17h";

export const CONTATO = {
  whatsappExibicao: WHATSAPP_NUMERO_EXIBICAO,
  whatsappUrl: WHATSAPP_URL,
  instagramHandle: INSTAGRAM_HANDLE,
  instagramUrl: INSTAGRAM_URL,
  area: AREA_ATENDIMENTO,
  horario: HORARIO_ATENDIMENTO,
} as const;
