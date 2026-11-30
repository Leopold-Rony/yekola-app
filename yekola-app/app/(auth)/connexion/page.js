import { PhasePlaceholder } from "@/components/layout";
import { TextLink } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

export const metadata = { title: "Connexion" };

// Écran Login de la maquette (Phase 2).
export default function ConnexionPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-center font-display text-3xl font-bold text-yekola-blue">
        Connexion
      </h1>

      <PhasePlaceholder
        phase="2"
        items={[
          "Pseudo ou email + mot de passe",
          "Bouton « Login » jaune",
          "Redirection vers les numéros après connexion",
        ]}
      />

      <div className="space-y-2 text-center">
        <p>
          <TextLink href={ROUTES.motDePasseOublie}>Mot de passe oublié ?</TextLink>
        </p>
        <p className="text-yekola-ink/80">
          Pas encore de compte ?{" "}
          <TextLink href={ROUTES.inscription}>Créer un compte</TextLink>
        </p>
      </div>
    </div>
  );
}
