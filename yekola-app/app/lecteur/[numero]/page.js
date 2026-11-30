import { parseNumero } from "@/lib/routes";

export function generateMetadata({ params }) {
  return { title: `Lecture du N°${params.numero}` };
}

// Lecteur de magazine (Phase 5). Le numéro est validé dans layout.js.
// Plus tard : vérifier que l'utilisateur a bien acheté ce numéro,
// sinon le renvoyer vers la page de paiement.
export default function LecteurPage({ params }) {
  const numero = parseNumero(params.numero);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="flex aspect-[3/4] w-full max-w-xs items-center justify-center rounded-2xl border-[3px] border-dashed border-white/30 bg-white/5">
        <p className="font-script text-4xl text-white/70">Page 1</p>
      </div>
      <p className="inline-block rounded-full border-2 border-black bg-yekola-yellow px-3 py-0.5 font-display text-sm font-bold text-yekola-ink">
        À construire — Phase 5
      </p>
      <p className="max-w-sm text-white/70">
        Affichage des pages du N°{numero} et navigation entre les pages
        (boutons et glissement du doigt).
      </p>
    </div>
  );
}
