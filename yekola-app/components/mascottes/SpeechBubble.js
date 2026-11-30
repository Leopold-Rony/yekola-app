import Image from "next/image";
import { cn } from "@/lib/cn";

// Bulle de dialogue des mascottes (Yann et Mélanie).
// Modèle : la bulle verte "LA TOUR NABEMBA" de la planche DA
// -> titre en capitales Baloo, texte court, pointe vers le personnage.
//
// Props :
//   mascotte : "yann" | "melanie" | undefined (nom affiché + image si fournie)
//   image    : chemin de l'illustration (ex. "/images/mascottes/yann.png")
//   side     : "left" | "right" -> côté où se trouve le personnage
//   tone     : couleur de la bulle
const TONES = {
  green: { bubble: "bg-yekola-green text-white", tail: "bg-yekola-green" },
  blue: { bubble: "bg-yekola-blue text-white", tail: "bg-yekola-blue" },
  yellow: {
    bubble: "bg-yekola-yellow text-yekola-ink",
    tail: "bg-yekola-yellow",
  },
  orange: { bubble: "bg-yekola-orange text-white", tail: "bg-yekola-orange" },
  red: { bubble: "bg-yekola-red text-white", tail: "bg-yekola-red" },
};

const NAMES = { yann: "Yann", melanie: "Mélanie" };

export default function SpeechBubble({
  title,
  mascotte,
  image,
  side = "left",
  tone = "green",
  className,
  children,
}) {
  const colors = TONES[tone];
  const name = NAMES[mascotte];

  return (
    <figure
      className={cn(
        "flex items-end gap-4",
        side === "right" && "flex-row-reverse",
        className
      )}
    >
      {image && (
        <Image
          src={image}
          alt={name ?? ""}
          width={140}
          height={180}
          className="h-auto w-28 shrink-0 sm:w-36"
        />
      )}

      <div
        className={cn(
          "relative max-w-sm rounded-3xl px-6 py-5 shadow-sticker",
          colors.bubble
        )}
      >
        {/* Pointe de la bulle, tournée vers le personnage */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute bottom-6 h-6 w-6 rotate-45",
            side === "left" ? "-left-2.5" : "-right-2.5",
            colors.tail
          )}
        />

        {name && <span className="sr-only">{name} dit :</span>}

        {title && (
          <p className="relative mb-2 text-center font-display text-lg font-bold uppercase tracking-wide">
            {title}
          </p>
        )}
        <blockquote className="relative font-body text-base leading-snug">
          {children}
        </blockquote>
      </div>
    </figure>
  );
}
