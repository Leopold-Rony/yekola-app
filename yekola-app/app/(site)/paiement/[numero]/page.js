import { notFound } from "next/navigation";
import { PageShell, PhasePlaceholder } from "@/components/layout";
import { ROUTES, parseNumero } from "@/lib/routes";

export function generateMetadata({ params }) {
  return { title: `Débloquer le N°${params.numero}` };
}

// Paiement d'un numéro verrouillé (Phase 4).
// On y arrive en cliquant sur un numéro verrouillé dans le catalogue.
export default function PaiementPage({ params }) {
  const numero = parseNumero(params.numero);
  if (!numero) notFound();

  return (
    <PageShell
      title={`Débloquer le N°${numero}`}
      back={{ href: ROUTES.catalogue, label: "Les numéros" }}
      width="narrow"
    >
      <PhasePlaceholder
        phase="4"
        title="Paiement CinetPay"
        items={[
          "Récapitulatif : couverture, titre, prix",
          "Mobile money (MTN / Airtel) ou carte Visa / Mastercard",
          "Confirmation → numéro débloqué → ouverture du lecteur",
        ]}
      />
    </PageShell>
  );
}
