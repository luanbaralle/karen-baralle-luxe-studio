/** Google Ads — acompanhamento de conversão (clique WhatsApp) */
export const GOOGLE_ADS_CONVERSION_ID = "AW-17511102531";
export const GOOGLE_ADS_WHATSAPP_LABEL = "Wz7QCIrjuJEbEMPw-J1B";
export const GOOGLE_ADS_WHATSAPP_SEND_TO = `${GOOGLE_ADS_CONVERSION_ID}/${GOOGLE_ADS_WHATSAPP_LABEL}`;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackWhatsAppConversion(onComplete?: () => void) {
  if (typeof window === "undefined") return;

  const gtag = window.gtag;
  if (!gtag) {
    onComplete?.();
    return;
  }

  gtag("event", "conversion", {
    send_to: GOOGLE_ADS_WHATSAPP_SEND_TO,
    ...(onComplete ? { event_callback: onComplete } : {}),
  });
}
