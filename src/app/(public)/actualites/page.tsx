import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NEWS } from "@/lib/mock-data";

export const metadata = {
  title: "Actualités — BENA",
  description: "Les dernières nouvelles de l'écosystème agricole BENA.",
};

export default function ActualitesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6">
      <section className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Actualités BENA
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Suivez les annonces, partenariats et innovations de la plateforme
          agricole BENA.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {NEWS.map((n) => (
          <Card key={n.id} className="bena-card-hover flex flex-col">
            <CardContent className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between">
                <Badge className="bg-primary/10 text-primary">{n.category}</Badge>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <CalendarDays className="size-3" /> {n.date}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold leading-snug">{n.title}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{n.excerpt}</p>
              <div className="mt-5 flex items-center gap-3">
                <span className={`grid size-9 place-items-center rounded-full text-xs font-bold text-white ${n.color}`}>
                  {n.initials}
                </span>
                <p className="text-xs text-muted-foreground">{n.author}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-2xl bg-bena-gradient p-8 text-white sm:p-12">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Restez informé</h2>
            <p className="mt-2 text-white/90">
              Rejoignez l&apos;écosystème BENA et ne manquez aucune actualité.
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
