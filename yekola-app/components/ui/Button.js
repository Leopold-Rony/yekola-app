import Link from "next/link";
import { cn } from "@/lib/cn";

// Bouton "pilule" Yekola, calqué sur le bouton Login de la maquette :
// fond jaune, bordure noire épaisse, texte Baloo brun foncé.
const VARIANTS = {
  primary: "bg-yekola-yellow text-yekola-ink hover:brightness-95",
  green: "bg-yekola-green text-white hover:brightness-110",
  blue: "bg-yekola-blue text-white hover:brightness-110",
  red: "bg-yekola-red text-white hover:brightness-110",
  outline: "bg-transparent text-yekola-ink hover:bg-yekola-cream",
};

const SIZES = {
  sm: "px-4 py-1.5 text-base",
  md: "px-8 py-2.5 text-xl",
  lg: "px-12 py-3.5 text-2xl",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  fullWidth = false,
  className,
  children,
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full border-[3px] border-black",
    "font-display font-bold leading-none transition",
    "active:translate-y-0.5",
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yekola-blue/50",
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-y-0",
    VARIANTS[variant],
    SIZES[size],
    fullWidth && "w-full",
    className
  );

  // Si on passe un href, le bouton devient un lien de navigation Next.js
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
