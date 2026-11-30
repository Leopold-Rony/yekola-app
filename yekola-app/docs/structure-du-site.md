# Structure du site (Phase 1.5)

## Plan des pages

| URL | Page | Mise en page | Rempli en |
|---|---|---|---|
| `/` | Accueil | site | Phase 3 (à la une) |
| `/connexion` | Connexion (écran Login de la maquette) | auth | Phase 2 |
| `/inscription` | Création de compte | auth | Phase 2 |
| `/mot-de-passe-oublie` | Réinitialisation du mot de passe | auth | Phase 2 |
| `/catalogue` | Grille des numéros | site | Phase 3 |
| `/paiement/[numero]` | Débloquer un numéro verrouillé | site | Phase 4 |
| `/lecteur/[numero]` | Lecture d'un numéro | lecteur (plein écran) | Phase 5 |
| `/compte` | Bibliothèque, achats, profil | site | Phase 6 |
| `/design-system` | Vitrine des composants (outil interne) | — | Phase 1 ✅ |

Toutes les URLs sont centralisées dans `lib/routes.js` (`ROUTES`) : ne jamais les écrire en dur.
Un `[numero]` invalide (ex. `/lecteur/abc`) renvoie la page 404 (`app/not-found.js`).

## Les 3 mises en page

Les dossiers entre parenthèses sont des *route groups* Next.js : ils n'apparaissent pas dans l'URL et servent à partager une mise en page.

- **site** — `app/(site)/layout.js` : en-tête (logo + Connexion) ; navigation en barre d'onglets en bas sur mobile, en liens dans l'en-tête sur ordinateur (à partir de `md`, 768 px).
- **auth** — `app/(auth)/layout.js` : plein écran sans navigation, logo en haut ; Yann et Mélanie à gauche sur grand écran (à partir de `lg`).
- **lecteur** — `app/lecteur/[numero]/layout.js` : plein écran sombre, simple bouton retour, pour laisser toute la place à la lecture.

## Navigation

Onglets définis dans `NAV_ITEMS` (`lib/routes.js`) : **Accueil**, **Numéros**, **Mon compte**.
L'onglet Numéros reste allumé sur les pages paiement et lecteur.

## Composants de mise en page (`components/layout/`)

| Composant | Rôle |
|---|---|
| `AppHeader` | En-tête collant, navigation ordinateur |
| `TabBar` | Barre d'onglets mobile, fixée en bas |
| `PageShell` | Conteneur de page : titre, sous-titre, lien retour, largeur `default` / `narrow` |
| `PhasePlaceholder` | Encart « À construire — Phase X », à retirer au fil des phases |

## Prêt pour la PWA / Capacitor

- `viewport-fit=cover` + marges `env(safe-area-inset-*)` : rien n'est masqué par l'encoche ou la barre système de l'iPhone une fois l'app installée.
- Hauteurs en `dvh` (s'adaptent à la barre d'adresse mobile).
- `themeColor` défini (couleur de la barre du navigateur / de l'app).

## À faire dans les phases suivantes

- Phase 2 : remplacer le bouton « Connexion » de l'en-tête par l'état de session ; protéger `/compte`, `/paiement` et `/lecteur` (connexion obligatoire).
- Phase 5 : dans le lecteur, rediriger vers `/paiement/[numero]` si le numéro n'a pas été acheté.
