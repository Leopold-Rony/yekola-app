import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { LockIcon } from "./icons";

// Vignette d'un numéro du magazine (écran catalogue de la maquette).
//
// status :
//   "available" -> couverture en couleur, cliquable
//   "locked"    -> couverture assombrie + cadenas (clic = paiement en phase 4)
//   "upcoming"  -> couverture en noir et blanc + badge "Bientôt"
// selected : cadre rouge = le "sélecteur" de la maquette
//
// Ce composant ne fait que l'affichage : la logique (droits, achat)
// arrivera en phases 3 et 4.
export default function IssueCard({
  number,
  title,
  cover,
  status = "available",
  selected = false,
  href,
  onClick,
  className,
}) {
  const isLocked = status === "locked";
  const isUpcoming = status === "upcoming";

  const label = `Numéro ${number} : ${title}${
    isLocked ? " (verrouillé)" : isUpcoming ? " (bientôt disponible)" : ""
  }`;

  const content = (
    <>
      <div
        className={cn(
          "relative aspect-square w-full overflow-hidden rounded-card border-4 transition",
          selected
            ? "border-yekola-red shadow-selector"
            : "border-transparent group-hover:border-yekola-yellow"
        )}
      >
        {cover ? (
          <Image
            src={cover}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, 240px"
            className={cn(
              "object-cover",
              (isLocked || isUpcoming) && "grayscale"
            )}
          />
        ) : (
          // Fond de remplacement tant qu'il n'y a pas de couverture
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-br from-yekola-yellow via-yekola-orange to-yekola-red",
              (isLocked || isUpcoming) && "grayscale"
            )}
          />
        )}

        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/55 text-white">
            <LockIcon className="h-14 w-14 drop-shadow" />
          </div>
        )}

        {isUpcoming && (
          <span className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full border-2 border-black bg-yekola-yellow px-3 py-0.5 font-display text-sm font-bold text-yekola-ink">
            Bientôt
          </span>
        )}
      </div>

      <p className="mt-3 truncate rounded-full bg-yekola-peach px-4 py-1 text-center font-script text-xl text-neutral-700">
        N°{number} {title}
      </p>
    </>
  );

  const wrapperClasses = cn(
    "group block w-full text-left focus-visible:outline-none",
    "focus-visible:[&>div:first-child]:ring-4 focus-visible:[&>div:first-child]:ring-yekola-blue/50",
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={label}
        aria-current={selected ? "true" : undefined}
        className={wrapperClasses}
      >
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        aria-pressed={selected}
        className={wrapperClasses}
      >
        {content}
      </button>
    );
  }

  return (
    <div aria-label={label} className={wrapperClasses}>
      {content}
    </div>
  );
}
