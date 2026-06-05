import logoIcon from "@/assets/Logo Icone.png";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  variant?: "default" | "mark";
};

export function BrandLogo({ className = "", variant = "default" }: BrandLogoProps) {
  const sizes = {
    default: "h-10 w-10 md:h-12 md:w-12",
    mark: "h-9 w-9 md:h-10 md:w-10",
  };

  return (
    <img
      src={logoIcon}
      alt="Karen Baralle"
      width={120}
      height={120}
      className={cn("object-contain", sizes[variant], className)}
      loading="eager"
      decoding="async"
    />
  );
}
