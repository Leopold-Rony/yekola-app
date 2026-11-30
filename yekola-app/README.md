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
