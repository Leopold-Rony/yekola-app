import { AppHeader, TabBar } from "@/components/layout";

// Mise en page des pages "site" : accueil, numéros, compte, paiement.
// Le dossier (site) est un "route group" : il n'apparaît pas dans l'URL,
// il sert juste à partager cette mise en page.
//
// pb-28 sur mobile : laisse la place à la barre d'onglets fixée en bas.
export default function SiteLayout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader />
      <main
        id="contenu"
        className="flex-1 pb-[calc(7rem+env(safe-area-inset-bottom))] md:pb-12"
      >
        {children}
      </main>
      <TabBar />
    </div>
  );
}
