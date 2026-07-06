import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { onWhatsAppCtaClick } from "@/lib/whatsapp-cta";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      onClick={onWhatsAppCtaClick}
      aria-label="Agende seu horário pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-soft via-gold to-gold-deep px-4 py-3 text-sm font-medium text-primary-foreground shadow-gold transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_-12px_oklch(0.78_0.12_82/0.55)] sm:bottom-6 sm:right-6 sm:gap-2.5 sm:px-5 sm:py-3.5 md:bottom-8 md:right-8"
    >
      <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2} />
      <span className="hidden sm:inline">Agende Seu Horário</span>
    </a>
  );
}
