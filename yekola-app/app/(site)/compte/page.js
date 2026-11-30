import { PageShell, PhasePlaceholder } from "@/components/layout";

export const metadata = { title: "Mon compte" };

// Espace personnel (Phase 6). Accessible uniquement connecté (Phase 2).
export default function ComptePage() {
  return (
    <PageShell title="Mon compte">
      <div className="grid gap-4 md:grid-cols-3">
        <PhasePlaceholder
          phase="6"
          title="Ma bibliothèque"
          items={["Les numéros achetés, prêts à lire"]}
        />
        <PhasePlaceholder
          phase="6"
          title="Mes achats"
          items={["Historique des paiements"]}
        />
        <PhasePlaceholder
          phase="6"
          title="Mon profil"
          items={["Pseudo, email, mot de passe", "Déconnexion (Phase 2)"]}
        />
      </div>
    </PageShell>
  );
}
