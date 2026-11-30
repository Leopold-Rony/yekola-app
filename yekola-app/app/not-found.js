import { Button, SpeechBubble } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

export const metadata = { title: "Page introuvable" };

// Page 404 : URL inconnue ou numéro invalide (ex. /lecteur/abc).
export default function NotFound() {
  return (
    <main
      id="contenu"
      className="flex min-h-dvh flex-col items-center justify-center gap-8 px-6 py-10"
    >
      <SpeechBubble mascotte="yann" title="Oups !" tone="blue">
        Cette page s&apos;est perdue en chemin. Retournons à l&apos;accueil
        pour continuer l&apos;aventure !
      </SpeechBubble>
      <Button href={ROUTES.accueil}>Retour à l&apos;accueil</Button>
    </main>
  );
}
