import Link from "next/link";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

// Conteneur standard d'une page : largeur max, marges, titre.
//
// Props :
//   title    : titre de la page (h1)
//   subtitle : phrase d'intro facultative
//   back     : { href, label } pour afficher un lien retour au-dessus du titre
//   width    : "default" (contenu large) | "narrow" (formulaires, paiement)
export default function PageShell({
  title,
  subtitle,
  back,
  width = "default",
  className,
  children,
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 py-6 sm:px-6 md:py-10",
        width === "narrow" ? "max-w-xl" : "max-w-5xl",
        className
      )}
    >
      {back && (
        <Link
          href={back.href}
          className="mb-4 inline-flex items-center gap-1.5 rounded-full font-display font-bold text-yekola-blue hover:text-yekola-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yekola-blue/50"
        >
          <ArrowLeftIcon className="h-5 w-5" />
          {back.label}
        </Link>
      )}

      {title && (
        <header className="mb-6 md:mb-8">
          <h1 className="font-display text-3xl font-bold leading-tight text-yekola-blue md:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-base text-yekola-ink/80 md:text-lg">
              {subtitle}
            </p>
          )}
        </header>
      )}

      {children}
    </div>
  );
}
