"use client";

import { ShieldCheck, Plus, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminHome() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        title="Administration · Super Admin"
        description="Espace dédié administration sur BENA."
        icon={ShieldCheck}
        action={<Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Utilisateurs</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Activité", value: "24", note: "+3 cette semaine", icon: ShieldCheck },
          { label: "En cours", value: "8", note: "stable", icon: ShieldCheck },
          { label: "Messages", value: "12", note: "3 non lus", icon: ShieldCheck },
          { label: "Opportunités", value: "31", note: "6 match IA", icon: ShieldCheck },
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
            Bienvenue Super Admin. Utilisez le menu pour accéder à vos modules administration.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { label: "Utilisateurs", href: "/dashboard/admin/utilisateurs" },
              { label: "Validation", href: "/dashboard/admin/validation" }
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
