import { PhasePlaceholder } from "@/components/layout";
import { TextLink } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

export const metadata = { title: "Mot de passe oublié" };

// Réinitialisation du mot de passe (Phase 2).
export default function MotDePasseOubliePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-center font-display text-3xl font-bold text-yekola-blue">
        Mot de passe oublié
      </h1>

      <PhasePlaceholder
        phase="2"
        items={[
          "Saisie de l'email",
          "Envoi d'un lien de réinitialisation (Supabase)",
        ]}
      />

      <p className="text-center">
        <TextLink href={ROUTES.connexion}>Retour à la connexion</TextLink>
      </p>
    </div>
  );
}
