"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Logo } from "@/components/ui";
import { cn } from "@/lib/cn";
import { NAV_ITEMS, ROUTES, isActive } from "@/lib/routes";

// En-tête commun des pages du site.
// - Mobile : logo + bouton Connexion (la navigation est dans la barre du bas)
// - Ordinateur (md+) : logo + liens de navigation + bouton Connexion
//
// Phase 2 : remplacer le bouton "Connexion" par l'état de session
// (ex. avatar / pseudo quand l'utilisateur est connecté).
export default function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-black bg-yekola-bg/95 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={ROUTES.accueil}
          aria-label="Yekola — accueil"
          className="flex items-center gap-1 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yekola-blue/50"
        >
          <Logo variant="symbole" size="sm" className="h-10" priority />
          <Logo variant="texte" size="sm" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full border-[3px] px-4 py-1.5 font-display text-lg font-bold transition",
                      "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yekola-blue/50",
                      active
                        ? "border-black bg-yekola-yellow text-yekola-ink"
                        : "border-transparent text-yekola-ink/75 hover:bg-yekola-cream hover:text-yekola-ink"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Button href={ROUTES.connexion} size="sm" variant="primary">
          Connexion
        </Button>
      </div>
    </header>
  );
}
