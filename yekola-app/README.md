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
- `components/mascottes/` — Yann et Mélanie
- `lib/` — clients et utilitaires (Supabase, etc.)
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
| `Logo` | Mot-symbole « yekola » (passer `src` quand le fichier officiel est dans `public/images/`) |
| `SpeechBubble` | Bulle des mascottes — `mascotte`, `image`, `side`, `tone`, `title` |

Couleurs Tailwind : `yekola-blue`, `-green`, `-yellow`, `-orange`, `-red`, `-cream`, `-peach`, `-ink`, `-bg`.
