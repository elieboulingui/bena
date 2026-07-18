import Link from "next/link";
import { ArrowRight, Sprout, Target, HeartHandshake, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const VALUES = [
  {
    icon: Target,
    title: "Notre mission",
    text: "Organiser les marchés agricoles en connectant chaque acteur de la chaîne de valeur, de la parcelle à l&apos;assiette.",
  },
  {
    icon: HeartHandshake,
    title: "Notre approche",
    text: "Une plateforme accompagnée d&apos;un service humain : BENA Services aide à l&apos;inscription, à la vérification et au suivi des projets.",
  },
  {
    icon: ShieldCheck,
    title: "Notre gouvernance",
    text: "Des profils vérifiés, une administration nationale et des règles claires pour inspirer confiance à tous les partenaires.",
  },
];

const STEPS = [
  "Création de compte et choix du profil",
  "Vérification des documents et validation",
  "Complétion du profil professionnel",
  "Mise en relation et conclusion de partenariats",
];

export const metadata = {
  title: "À propos — BENA",
  description:
    "Qui sommes-nous ? Mission, valeurs et fonctionnement de la plateforme agricole BENA.",
};

export default function AProposPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6">
      <section className="text-center">
        <Badge className="mb-4" variant="secondary">À propos</Badge>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          BENA, la plateforme qui fait grandir l&apos;agriculture
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Née de la volonté de structurer l&apos;écosystème agricole, BENA met la
          technologie et l&apos;accompagnement humain au service des producteurs.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {VALUES.map((v) => (
          <Card key={v.title} className="bena-card-hover">
            <CardContent className="p-6">
              <span className="grid size-12 place-items-center rounded-lg bg-primary/10 text-primary">
                <v.icon className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-2xl border bg-muted/30 p-8 sm:p-12">
        <div className="flex items-center gap-3">
          <Sprout className="size-7 text-primary" />
          <h2 className="text-2xl font-bold tracking-tight">Comment ça marche</h2>
        </div>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s} className="flex items-start gap-3 rounded-xl border bg-card p-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                {i + 1}
              </span>
              <p className="text-sm font-medium">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl bg-bena-gradient p-8 text-white sm:p-12">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Envie de nous rejoindre ?</h2>
            <p className="mt-2 text-white/90">
              Créez votre compte et découvrez l&apos;écosystème BENA en quelques minutes.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary" className="font-semibold">
            <Link href="/auth/inscription">Créer un compte <ArrowRight className="ml-2 size-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
