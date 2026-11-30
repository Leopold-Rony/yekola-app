import Image from "next/image";
import { cn } from "@/lib/cn";

// Logo Yekola (fichiers extraits de la planche DA, dans public/images/logo/).
//
// variant :
//   "full"    -> symbole soleil + "yekola" empilés (logo principal)
//   "compact" -> "yeko / la" sur deux lignes, le "o" en soleil
//   "symbole" -> le soleil seul (favicon, petits espaces)
//   "texte"   -> mot-symbole en police Grand Hotel (sans image)
const LOGOS = {
  full: { src: "/images/logo/yekola-logo.png", width: 368, height: 473 },
  compact: {
    src: "/images/logo/yekola-logo-compact.png",
    width: 333,
    height: 320,
  },
  symbole: {
    src: "/images/logo/yekola-symbole.png",
    width: 193,
    height: 254,
  },
};

// Hauteur affichée selon la taille
const HEIGHTS = { sm: "h-12", md: "h-24", lg: "h-40" };
const TEXT_SIZES = { sm: "text-4xl", md: "text-6xl", lg: "text-8xl" };

export default function Logo({
  variant = "full",
  size = "md",
  priority = false,
  className,
}) {
  if (variant === "texte") {
    return (
      <span
        className={cn(
          "font-script leading-none text-yekola-orange",
          TEXT_SIZES[size],
          className
        )}
      >
        yekola
      </span>
    );
  }

  const logo = LOGOS[variant];
  return (
    <Image
      src={logo.src}
      width={logo.width}
      height={logo.height}
      alt="Yekola"
      priority={priority}
      className={cn("w-auto", HEIGHTS[size], className)}
    />
  );
}
