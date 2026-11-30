"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ICONS } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { NAV_ITEMS, isActive } from "@/lib/routes";

// Barre d'onglets fixée en bas de l'écran, façon app mobile.
// Visible uniquement sur mobile/tablette (cachée à partir de md).
// `pb-[env(safe-area-inset-bottom)]` : laisse la place à la barre système
// de l'iPhone quand le site est installé en PWA.
export default function TabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-black bg-yekola-cream pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-3">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item);
          const Icon = NAV_ICONS[item.icon];
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center gap-0.5 pb-2 pt-2 font-display text-sm font-bold leading-tight",
                  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-yekola-blue/50",
                  active ? "text-yekola-ink" : "text-yekola-ink/60"
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-14 items-center justify-center rounded-full border-2 transition",
                    active
                      ? "border-black bg-yekola-yellow"
                      : "border-transparent"
                  )}
                >
                  <Icon className="h-6 w-6" />
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
