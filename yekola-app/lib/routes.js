// Plan du site : toutes les URLs de l'app sont définies ici.
// Toujours passer par ROUTES plutôt qu'écrire "/catalogue" en dur :
// si une URL change, on ne la modifie qu'à un seul endroit.

export const ROUTES = {
  accueil: "/",

  // Authentification (Phase 2)
  connexion: "/connexion",
  inscription: "/inscription",
  motDePasseOublie: "/mot-de-passe-oublie",

  // Contenu
  catalogue: "/catalogue", // Phase 3
  lecteur: (numero) => `/lecteur/${numero}`, // Phase 5
  paiement: (numero) => `/paiement/${numero}`, // Phase 4

  // Compte utilisateur (Phase 6)
  compte: "/compte",

  // Outil interne
  designSystem: "/design-system",
};

// Onglets de navigation principale :
// - barre d'onglets en bas sur mobile (façon app)
// - liens dans l'en-tête sur ordinateur
// `icon` correspond à une icône de components/ui/icons.js
// `also` : autres sections qui allument cet onglet (ex. le paiement d'un
// numéro fait partie de l'onglet "Numéros")
export const NAV_ITEMS = [
  { href: ROUTES.accueil, label: "Accueil", icon: "home" },
  {
    href: ROUTES.catalogue,
    label: "Numéros",
    icon: "book",
    also: ["/paiement", "/lecteur"],
  },
  { href: ROUTES.compte, label: "Mon compte", icon: "user" },
];

function matches(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// Un onglet est actif si on est sur sa page, une de ses sous-pages,
// ou une des sections listées dans `also`.
// L'accueil ("/") n'est actif que sur la page d'accueil elle-même.
export function isActive(pathname, item) {
  return [item.href, ...(item.also ?? [])].some((h) => matches(pathname, h));
}

// Numéro de magazine valide dans une URL : entier positif ("3", pas "abc").
export function parseNumero(value) {
  return /^[1-9]\d*$/.test(value) ? Number(value) : null;
}
