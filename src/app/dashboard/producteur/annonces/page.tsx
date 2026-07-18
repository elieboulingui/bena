"use client";

import { Store, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function AnnoncesPage() {
  const member = getMemberByType("Producteur");
  return (
    <DashboardShell
      title="Mes annonces"
      description="Producteur · mes annonces."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: Store },
        { label: "Actifs", value: "8", note: "stable", icon: Store },
        { label: "Messages", value: "9", note: "2 non lus", icon: Store },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: Store },
      ]}
    >
      <DashSection title="Mes annonces" icon={Store}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={Store} title={`Mes annonces #${n}`} subtitle="Détail de l'élément" badge="Producteur" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
