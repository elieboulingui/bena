"use client";

import { TrendingUp, Plus, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function InvestisseurHome() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        title="Investisseur · Kapital Vert"
        description="Espace dédié investisseur sur BENA."
        icon={TrendingUp}
        action={<Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Projets</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Activité", value: "24", note: "+3 cette semaine", icon: TrendingUp },
          { label: "En cours", value: "8", note: "stable", icon: TrendingUp },
          { label: "Messages", value: "12", note: "3 non lus", icon: TrendingUp },
          { label: "Opportunités", value: "31", note: "6 match IA", icon: TrendingUp },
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
            Bienvenue Kapital Vert. Utilisez le menu pour accéder à vos modules investisseur.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { label: "Projets", href: "/dashboard/investisseur/projets" },
              { label: "Portefeuille", href: "/dashboard/investisseur/portefeuille" }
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
