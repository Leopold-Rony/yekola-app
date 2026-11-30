# Yekola

Magazine numérique pour enfants (Congo-Brazzaville et diaspora).

**Stack** : Next.js 14 · React 18 · Tailwind CSS · Supabase · Vercel (PWA en V1)

## Démarrer en local

```bash
npm install
cp .env.example .env.local   # puis renseigner les clés Supabase
npm run dev
```

Ouvrir http://localhost:3000

## Structure

- `app/` — pages (App Router)
- `components/ui/` — composants d'interface
- `components/layout/` — en-tête, barre d'onglets, conteneur de page
- `components/mascottes/` — Yann et Mélanie
- `lib/` — clients et utilitaires (`routes.js` = plan du site)
- `public/images/` — visuels
- `docs/` — documentation projet

## Design system (phase 1)

Vitrine : http://localhost:3000/design-system

```js
import { Button, Input, TextLink, Card, IssueCard, Logo, SpeechBubble } from "@/components/ui";
```

| Composant | Rôle |
|---|---|
| `Button` | Bouton pilule — variantes `primary` (jaune), `green`, `blue`, `red`, `outline` ; tailles `sm`/`md`/`lg` ; `href` pour un lien |
| `Input` | Champ pilule avec label accessible et message `error` |
| `TextLink` | Lien rouge souligné |
| `Card` / `CardTitle` | Bloc de contenu — tons `white`, `cream`, `green`, `blue`, `yellow` |
| `IssueCard` | Vignette de numéro — `status` : `available` / `locked` / `upcoming`, `selected` = cadre rouge |
| `Logo` | `variant` : `full` (logo principal), `compact`, `symbole`, `texte` |
| `SpeechBubble` | Bulle des mascottes — `mascotte` (`yann`/`melanie`, illustration auto), `image={false}` pour la masquer, `side`, `tone`, `title` |

Couleurs Tailwind : `yekola-blue`, `-green`, `-yellow`, `-orange`, `-red`, `-cream`, `-peach`, `-ink`, `-bg`.

### Visuels (`public/images/`)

Extraits de la planche DA et du magazine (résolution moyenne : à remplacer par les originaux de l'équipe quand ils seront disponibles, en gardant les mêmes noms de fichiers).

- `logo/` — `yekola-logo.png`, `yekola-logo-compact.png`, `yekola-symbole.png`
- `mascottes/` — `yann.png`, `melanie.png`, `duo-assis.png`, `duo-couverture.png`
- `decor/` — `feuille.png`, `motif.png`
- `icons/app-icon.png` — aussi utilisé comme favicon (`app/icon.png`, `app/apple-icon.png`)

## Structure du site (phase 1.5)

Détail complet : [`docs/structure-du-site.md`](docs/structure-du-site.md)

| URL | Page | Phase |
|---|---|---|
| `/` | Accueil | 3 |
| `/connexion` · `/inscription` · `/mot-de-passe-oublie` | Authentification | 2 |
| `/catalogue` | Numéros | 3 |
| `/paiement/[numero]` | Paiement | 4 |
| `/lecteur/[numero]` | Lecteur (plein écran) | 5 |
| `/compte` | Mon compte | 6 |

```js
import { ROUTES } from "@/lib/routes";          // <Link href={ROUTES.paiement(3)}>
import { PageShell } from "@/components/layout";
```
