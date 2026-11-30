import { PhasePlaceholder } from "@/components/layout";
import { TextLink } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

export const metadata = { title: "Créer un compte" };

// Page d'inscription — manquait dans la maquette initiale (Phase 2).
export default function InscriptionPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-center font-display text-3xl font-bold text-yekola-blue">
        Créer un compte
      </h1>

      <PhasePlaceholder
        phase="2"
        items={[
          "Pseudo, email, mot de passe (+ confirmation)",
          "Email de confirmation Supabase",
        ]}
      />

      <p className="text-center text-yekola-ink/80">
        Déjà un compte ?{" "}
        <TextLink href={ROUTES.connexion}>Se connecter</TextLink>
      </p>
    </div>
  );
}
