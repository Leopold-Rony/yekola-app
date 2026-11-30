import { cn } from "@/lib/cn";

// Carte générique (blocs de contenu, encarts, formulaires).
const TONES = {
  white: "bg-white",
  cream: "bg-yekola-cream",
  green: "bg-yekola-green text-white",
  blue: "bg-yekola-blue text-white",
  yellow: "bg-yekola-yellow text-yekola-ink",
};

export default function Card({
  tone = "white",
  as: Tag = "div",
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cn(
        "rounded-card border-[3px] border-black p-6 shadow-sticker",
        TONES[tone],
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function CardTitle({ className, children }) {
  return (
    <h3 className={cn("mb-2 font-display text-2xl font-bold", className)}>
      {children}
    </h3>
  );
}
