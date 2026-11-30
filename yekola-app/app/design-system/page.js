"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Button,
  Card,
  CardTitle,
  Input,
  IssueCard,
  Logo,
  SpeechBubble,
  TextLink,
} from "@/components/ui";

// Page vitrine du design system : http://localhost:3000/design-system
// Sert de référence visuelle pour l'équipe et de terrain de test.

const COLORS = [
  ["blue", "bg-yekola-blue", "#1B6EA8", "Fleuve"],
  ["green", "bg-yekola-green", "#537310", "Nature"],
  ["yellow", "bg-yekola-yellow", "#FAB404", "Soleil"],
  ["orange", "bg-yekola-orange", "#E2760B", "Soleil couchant"],
  ["red", "bg-yekola-red", "#BE150F", "Accent ponctuel"],
  ["cream", "bg-yekola-cream", "#FAEDD2", "Respiration"],
  ["peach", "bg-yekola-peach", "#FCD9A9", "Étiquettes"],
  ["ink", "bg-yekola-ink", "#350C0C", "Texte bouton"],
];

const ISSUES = [
  { number: 1, title: "les lieux emblématiques", status: "available" },
  { number: 2, title: "la faune du Congo", status: "available" },
  { number: 3, title: "la flore du Congo", status: "locked" },
  { number: 4, title: "la cuisine congolaise", status: "upcoming" },
];

function Section({ title, children }) {
  return (
    <section className="space-y-6">
      <h2 className="border-b-[3px] border-black pb-2 font-display text-3xl font-bold text-yekola-blue">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  const [selected, setSelected] = useState(1);

  return (
    <main className="mx-auto max-w-5xl space-y-16 px-6 py-12">
      <header className="flex flex-wrap items-end gap-6">
        <Logo size="lg" priority />
        <p className="pb-3 font-display text-xl text-yekola-ink">
          Design system — Phase 1
        </p>
      </header>

      <Section title="Logo">
        <div className="flex flex-wrap items-end gap-10">
          {[
            ["full", "variant=\"full\""],
            ["compact", "variant=\"compact\""],
            ["symbole", "variant=\"symbole\""],
            ["texte", "variant=\"texte\""],
          ].map(([variant, code]) => (
            <div key={variant} className="space-y-2 text-center">
              <Logo variant={variant} size="md" />
              <code className="block text-sm text-neutral-600">{code}</code>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Illustrations">
        <div className="flex flex-wrap items-end gap-8">
          {[
            ["/images/mascottes/yann.png", 345, 769, "Yann"],
            ["/images/mascottes/melanie.png", 232, 751, "Mélanie"],
            ["/images/mascottes/duo-assis.png", 434, 391, "Duo (login)"],
            ["/images/mascottes/duo-couverture.png", 668, 1200, "Duo (couverture)"],
            ["/images/decor/feuille.png", 599, 900, "Feuille"],
            ["/images/decor/motif.png", 425, 600, "Motif"],
          ].map(([src, w, h, label]) => (
            <figure key={src} className="space-y-2 text-center">
              <Image
                src={src}
                width={w}
                height={h}
                alt={label}
                className="h-40 w-auto"
              />
              <figcaption className="text-sm text-neutral-600">
                {label}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section title="Couleurs">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {COLORS.map(([name, bg, hex, role]) => (
            <div key={name} className="space-y-2">
              <div
                className={`h-20 rounded-2xl border-[3px] border-black ${bg}`}
              />
              <p className="font-display font-bold">yekola-{name}</p>
              <p className="text-sm text-neutral-600">
                {hex} · {role}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Typographies">
        <div className="space-y-4">
          <p className="font-display text-5xl font-bold">
            Baloo — titres ludiques
          </p>
          <p className="font-script text-5xl text-yekola-orange">
            Grand Hotel — couvertures
          </p>
          <p className="font-body text-lg">
            Nunito — texte courant, simple, clair et moderne. Les phrases
            restent courtes pour qu&apos;une double-page se lise en quelques
            minutes.
          </p>
        </div>
      </Section>

      <Section title="Boutons">
        <div className="flex flex-wrap items-center gap-4">
          <Button>Login</Button>
          <Button variant="green">Lire le numéro</Button>
          <Button variant="blue">Découvrir</Button>
          <Button variant="red">Acheter</Button>
          <Button variant="outline">Annuler</Button>
          <Button disabled>Désactivé</Button>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="sm">Petit</Button>
          <Button size="md">Moyen</Button>
          <Button size="lg">Grand</Button>
        </div>
      </Section>

      <Section title="Formulaire (écran login)">
        <form
          className="mx-auto flex max-w-md flex-col items-center gap-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <Input name="pseudo" label="Pseudo" autoComplete="username" />
          <Input name="email" type="email" label="Email" autoComplete="email" />
          <Input
            name="password"
            type="password"
            label="Mot de passe"
            autoComplete="current-password"
            error="Exemple de message d'erreur"
          />
          <TextLink href="#">Mot de passe oublié ?</TextLink>
          <Button type="submit" size="lg" className="mt-4">
            Login
          </Button>
        </form>
      </Section>

      <Section title="Vignettes de numéros">
        <p className="text-neutral-600">
          Cliquez sur une vignette pour déplacer le cadre rouge (sélecteur).
        </p>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {ISSUES.map((issue) => (
            <IssueCard
              key={issue.number}
              {...issue}
              selected={selected === issue.number}
              onClick={() => setSelected(issue.number)}
            />
          ))}
        </div>
      </Section>

      <Section title="Bulles des mascottes">
        <div className="space-y-8">
          <SpeechBubble mascotte="yann" title="La tour Nabemba" side="left">
            Haute d&apos;environ 106 mètres, c&apos;est le plus grand gratte-ciel
            de Brazzaville !
          </SpeechBubble>
          <SpeechBubble
            mascotte="melanie"
            title="Le savais-tu ?"
            side="right"
            tone="orange"
            className="justify-start"
          >
            Clique sur la carte et tu déclenches une activité.
          </SpeechBubble>
          <SpeechBubble mascotte="yann" image={false} tone="blue">
            Une bulle sans personnage ni titre, pour un indice rapide.
          </SpeechBubble>
        </div>
      </Section>

      <Section title="Cartes">
        <div className="grid gap-6 sm:grid-cols-3">
          <Card>
            <CardTitle>Carte blanche</CardTitle>
            <p>Pour les encarts de contenu.</p>
          </Card>
          <Card tone="cream">
            <CardTitle>Carte crème</CardTitle>
            <p>Pour les zones de respiration.</p>
          </Card>
          <Card tone="green">
            <CardTitle>Carte verte</CardTitle>
            <p>Pour les anecdotes.</p>
          </Card>
        </div>
      </Section>
    </main>
  );
}
