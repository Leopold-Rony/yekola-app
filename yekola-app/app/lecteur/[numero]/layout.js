import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { ROUTES, parseNumero } from "@/lib/routes";

// Mise en page du lecteur : plein écran, sans en-tête ni barre d'onglets,
// pour que la lecture prenne toute la place (surtout sur téléphone).
// Juste une fine barre en haut pour revenir aux numéros.
export default function LecteurLayout({ children, params }) {
  const numero = parseNumero(params.numero);
  if (!numero) notFound();

  return (
    <div className="flex min-h-dvh flex-col bg-yekola-ink text-white">
      <header className="flex h-12 items-center gap-3 px-3 pt-[env(safe-area-inset-top)]">
        <Link
          href={ROUTES.catalogue}
          aria-label="Retour aux numéros"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yekola-yellow/60"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </Link>
        <p className="font-script text-2xl leading-none">N°{numero}</p>
      </header>
      <main
        id="contenu"
        className="flex flex-1 flex-col pb-[env(safe-area-inset-bottom)]"
      >
        {children}
      </main>
    </div>
  );
}
