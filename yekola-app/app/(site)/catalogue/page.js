import { PageShell, PhasePlaceholder } from "@/components/layout";

export const metadata = { title: "Numéros" };

// Catalogue des numéros (Phase 3).
// La grille utilisera le composant IssueCard du design system.
export default function CataloguePage() {
  return (
    <PageShell
      title="Les numéros"
      subtitle="Choisis un numéro pour partir à l'aventure."
    >
      <PhasePlaceholder
        phase="3"
        title="Grille des numéros"
        items={[
          "Vignettes des numéros (composant IssueCard)",
          "États : accessible / verrouillé / à venir",
          "Cadre rouge sur le numéro sélectionné",
          "Clic sur un numéro verrouillé → page de paiement (Phase 4)",
          "Nouveau numéro publié → apparaît automatiquement (Phases 3/8)",
        ]}
      />
    </PageShell>
  );
}
