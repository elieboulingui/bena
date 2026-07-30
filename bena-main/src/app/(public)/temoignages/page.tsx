import { Quote, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TESTIMONIALS } from "@/lib/mock-data";

export const metadata = {
  title: "Témoignages — BENA",
  description:
    "Ce que disent les utilisateurs de la plateforme agricole BENA.",
};

export default function TemoignagesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6">
      <section className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Ils utilisent BENA au quotidien
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Producteurs, coopératives, acheteurs et partenaires racontent leur
          expérience sur la plateforme.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <Card key={t.name} className="bena-card-hover">
            <CardContent className="p-6">
              <Quote className="size-7 text-primary/40" />
              <p className="mt-3 text-sm">{t.text}</p>
              <div className="mt-5 flex items-center gap-3">
                <span className={`grid size-10 place-items-center rounded-full text-sm font-bold text-white ${t.color}`}>
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-2xl bg-bena-gradient p-8 text-white sm:p-12">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">À votre tour</h2>
            <p className="mt-2 text-white/90">
              Rejoignez les milliers d&apos;acteurs qui font vivre l&apos;écosystème BENA.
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
