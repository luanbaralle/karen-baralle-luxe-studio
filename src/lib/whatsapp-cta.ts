import type { MouseEvent } from "react";
import { trackWhatsAppConversion } from "@/lib/google-ads";

export function isWhatsAppHref(href: string) {
  return href.includes("wa.me") || href.includes("whatsapp");
}

/** Dispara conversão do Google Ads antes de abrir o WhatsApp. */
export function onWhatsAppCtaClick(event: MouseEvent<HTMLAnchorElement>) {
  const anchor = event.currentTarget;
  if (!isWhatsAppHref(anchor.href)) return;

  const opensNewTab =
    anchor.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey;

  if (opensNewTab) {
    trackWhatsAppConversion();
    return;
  }

  event.preventDefault();
  trackWhatsAppConversion(() => {
    window.location.href = anchor.href;
  });
}
