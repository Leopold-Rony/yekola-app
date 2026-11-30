import Link from "next/link";
import { cn } from "@/lib/cn";

// Lien texte rouge souligné ("Mot de passe oublié ?" dans la maquette).
export default function TextLink({ href, className, children, ...props }) {
  return (
    <Link
      href={href}
      className={cn(
        "font-body text-yekola-red underline underline-offset-2",
        "hover:text-yekola-orange focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-yekola-red/40 rounded",
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
