import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

// Mise en page des écrans d'authentification (connexion, inscription,
// mot de passe oublié), inspirée de l'écran Login de la maquette :
// - mobile : plein écran, logo en haut, formulaire centré, pas de barre d'onglets
// - grand écran (lg+) : Yann et Mélanie à gauche, formulaire à droite
export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-dvh">
      <aside className="hidden items-end justify-center bg-yekola-cream lg:flex lg:w-1/2">
        <Image
          src="/images/mascottes/duo-assis.png"
          alt="Yann et Mélanie lisent le magazine Yekola"
          width={434}
          height={391}
          priority
          className="mb-12 h-auto w-4/5 max-w-lg"
        />
      </aside>

      <main
        id="contenu"
        className="flex flex-1 flex-col items-center px-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-[calc(2.5rem+env(safe-area-inset-top))] lg:justify-center"
      >
        <Link
          href={ROUTES.accueil}
          aria-label="Yekola — retour à l'accueil"
          className="rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yekola-blue/50"
        >
          <Logo variant="symbole" size="md" priority />
        </Link>
        <div className="mt-8 w-full max-w-sm">{children}</div>
      </main>
    </div>
  );
}
