import Image from "next/image";
import { cn } from "@/lib/cn";

// Bulle de dialogue des mascottes (Yann et Mélanie).
// Modèle : la bulle verte "LA TOUR NABEMBA" de la planche DA
// -> titre en capitales Baloo, texte court, pointe vers le personnage.
//
// Props :
//   mascotte : "yann" | "melanie" | undefined (l'illustration est chargée automatiquement)
//   image    : false pour masquer le personnage, ou un autre chemin d'image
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

// Illustrations par défaut (extraites de la planche DA)
const IMAGES = {
  yann: { src: "/images/mascottes/yann.png", width: 345, height: 769 },
  melanie: { src: "/images/mascottes/melanie.png", width: 232, height: 751 },
};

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
  // image={false} pour masquer le personnage, image="/..." pour en forcer un autre
  const illustration =
    image === false
      ? null
      : typeof image === "string"
        ? { src: image, width: 300, height: 700 }
        : IMAGES[mascotte];

  return (
    <figure
      className={cn(
        "flex items-center gap-4",
        side === "right" && "flex-row-reverse",
        className
      )}
    >
      {illustration && (
        <Image
          src={illustration.src}
          alt={name ?? ""}
          width={illustration.width}
          height={illustration.height}
          className="h-48 w-auto shrink-0 sm:h-64"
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
