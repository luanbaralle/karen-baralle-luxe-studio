/** Número com DDI (Brasil) — links wa.me */
export const WHATSAPP_NUMBER = "5513996269292";

const DEFAULT_MESSAGE =
  "Olá Karen! Vi o site do KB Concept (salaokbconcept.com) e gostaria de agendar um horário em Itanhaém.";

export function whatsappLink(message = DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function whatsappServiceLink(service: string): string {
  return whatsappLink(
    `Olá Karen! Gostaria de agendar um horário com você para ${service} no KB Concept (Itanhaém). Pode me informar disponibilidade?`,
  );
}
