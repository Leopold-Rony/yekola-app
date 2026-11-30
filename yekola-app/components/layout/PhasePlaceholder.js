import { cn } from "@/lib/cn";

// Encart temporaire "en construction" : indique quelle phase de la roadmap
// remplira cette zone et ce qu'elle contiendra.
// À supprimer au fur et à mesure que les phases sont livrées.
export default function PhasePlaceholder({ phase, title, items = [], className }) {
  return (
    <section
      className={cn(
        "rounded-card border-[3px] border-dashed border-yekola-ink/40 bg-yekola-cream/60 p-6",
        className
      )}
    >
      <p className="mb-1 inline-block rounded-full border-2 border-black bg-yekola-yellow px-3 py-0.5 font-display text-sm font-bold text-yekola-ink">
        À construire — Phase {phase}
      </p>
      {title && (
        <h2 className="mt-2 font-display text-xl font-bold text-yekola-ink">
          {title}
        </h2>
      )}
      {items.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-yekola-ink/80">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
