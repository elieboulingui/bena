"use client";

import { Sprout, Plus, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ProducteurHome() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        title="Producteur · Amadou Traoré"
        description="Espace dédié producteur sur BENA."
        icon={Sprout}
        action={<Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Prix du marché</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Activité", value: "24", note: "+3 cette semaine", icon: Sprout },
          { label: "En cours", value: "8", note: "stable", icon: Sprout },
          { label: "Messages", value: "12", note: "3 non lus", icon: Sprout },
          { label: "Opportunités", value: "31", note: "6 match IA", icon: Sprout },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <s.icon className="size-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">
            Bienvenue Amadou Traoré. Utilisez le menu pour accéder à vos modules producteur.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { label: "Prix du marché", href: "/dashboard/producteur/marche" },
              { label: "Mes cultures", href: "/dashboard/producteur/mes-cultures" },
              { label: "Mettre en vente", href: "/dashboard/producteur/vente" }
            ].map((l) => (
              <Button key={l.href} variant="outline" asChild>
                <a href={l.href}>{l.label} <ArrowRight className="ml-1 size-4" /></a>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
