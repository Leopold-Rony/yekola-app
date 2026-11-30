import Image from "next/image";
import { PageShell, PhasePlaceholder } from "@/components/layout";
import { Button } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

// Accueil : présentation de Yekola + accès rapide aux numéros.
// Le contenu final (dernier numéro, actus…) viendra avec les phases 3 et 8.
export default function AccueilPage() {
  return (
    <PageShell>
      <section className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
        <div className="flex-1 space-y-4">
          <h1 className="font-display text-3xl font-bold leading-tight text-yekola-blue md:text-5xl">
            Découvre le Congo comme une aventure !
          </h1>
          <p className="text-lg text-yekola-ink/80">
            Avec Yann et Mélanie, explore les lieux, les animaux, les plantes et
            la cuisine du Congo, un numéro à la fois.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <Button href={ROUTES.catalogue} size="lg">
              Voir les numéros
            </Button>
            <Button href={ROUTES.inscription} size="lg" variant="outline">
              Créer un compte
            </Button>
          </div>
        </div>

        <Image
          src="/images/mascottes/duo-assis.png"
          alt="Yann et Mélanie lisent le magazine Yekola"
          width={434}
          height={391}
          priority
          className="h-auto w-64 md:w-80"
        />
      </section>

      <PhasePlaceholder
        phase="3"
        title="À la une"
        items={[
          "Le dernier numéro sorti, mis en avant",
          "Raccourci « Continuer ma lecture »",
        ]}
        className="mt-10"
      />
    </PageShell>
  );
}
