import { cn } from "@/lib/cn";

// Logo Yekola.
// En attendant les fichiers officiels (à déposer dans public/images/logo.svg),
// on affiche le mot-symbole "yekola" en Grand Hotel orange.
// Quand le fichier existe : <Logo src="/images/logo.svg" />
const SIZES = {
  sm: "text-4xl",
  md: "text-6xl",
  lg: "text-8xl",
};

export default function Logo({ src, size = "md", className }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="Yekola" className={cn("h-auto", className)} />;
  }

  return (
    <span
      className={cn(
        "font-script leading-none text-yekola-orange",
        SIZES[size],
        className
      )}
    >
      yekola
    </span>
  );
}
