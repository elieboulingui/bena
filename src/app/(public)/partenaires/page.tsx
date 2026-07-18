import Link from "next/link";
import { Network, ArrowRight, Building2, Landmark, ShieldCheck, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PARTNERS } from "@/lib/mock-data";

const CATEGORIES = [
  {
    icon: Sprout,
    title: "Producteurs & coopératives",
    text: "Le cœur de l&apos;écosystème : exploitations familiales, groupements et organisations agricoles.",
  },
  {
    icon: Building2,
    title: "Entreprises & agro-business",
    text: "Transformateurs, fournisseurs d&apos;intrants, équipementiers et acheteurs professionnels.",
  },
  {
    icon: Landmark,
    title: "Banques & microfinance",
    text: "Partenaires de financement qui publient leurs offres et instruisent vos dossiers.",
  },
  {
    icon: ShieldCheck,
    title: "Assurance & institutions",
    text: "Couverture des risques, institutions publiques et ONG d&apos;appui au secteur agricole.",
  },
];

export const metadata = {
  title: "Partenaires — BENA",
  description:
    "Les partenaires officiels et l&apos;écosystème qui font vivre la plateforme BENA.",
};

export default function PartenairesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6">
      <section className="text-center">
        <Badge className="mb-4" variant="secondary">Écosystème</Badge>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Un réseau de partenaires engagés
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          BENA fédère tous les acteurs de la chaîne de valeur agricole pour
          créer des opportunités durables.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((c) => (
          <Card key={c.title} className="bena-card-hover">
            <CardContent className="p-5">
              <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <c.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section>
        <h2 className="mb-8 text-center text-2xl font-bold tracking-tight">
          Partenaires officiels
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {PARTNERS.map((p) => (
            <div
              key={p.name}
              className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium"
            >
              <Network className="size-4 text-primary" /> {p.name}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-bena-gradient p-8 text-white sm:p-12">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Devenez partenaire</h2>
            <p className="mt-2 text-white/90">
              Rejoignez l&apos;écosystème BENA et touchez des milliers d&apos;acteurs agricoles.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary" className="font-semibold">
            <Link href="/auth/inscription">Nous rejoindre <ArrowRight className="ml-2 size-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
