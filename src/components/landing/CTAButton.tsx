import { ArrowRight, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { isWhatsAppHref, onWhatsAppCtaClick } from "@/lib/whatsapp-cta";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  showWhatsApp?: boolean;
  showArrow?: boolean;
  className?: string;
  external?: boolean;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  showWhatsApp = false,
  showArrow = false,
  className,
  external = true,
}: CTAButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-all duration-300";

  const variants = {
    primary:
      "px-8 py-4 md:px-10 md:py-4 text-sm bg-gradient-to-r from-gold-soft via-gold to-gold-deep text-primary-foreground shadow-gold hover:shadow-[0_24px_60px_-16px_oklch(0.78_0.12_82/0.55)] hover:scale-[1.02] active:scale-[0.98]",
    outline:
      "px-8 py-4 text-sm border border-gold/50 text-gold hover:bg-gold/10 hover:border-gold",
    ghost:
      "px-5 py-2.5 text-xs uppercase tracking-wide border border-gold/40 text-gold hover:bg-gold hover:text-primary-foreground",
  };

  const externalProps = external
    ? { target: "_blank" as const, rel: "noreferrer" }
    : {};

  return (
    <a
      href={href}
      className={cn(base, variants[variant], className)}
      onClick={isWhatsAppHref(href) ? onWhatsAppCtaClick : undefined}
      {...externalProps}
    >
      {showWhatsApp && <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
      )}
    </a>
  );
}
