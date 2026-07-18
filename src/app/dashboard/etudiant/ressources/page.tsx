"use client";

import { Leaf, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function RessourcesPage() {
  const member = getMemberByType("Étudiant");
  return (
    <DashboardShell
      title="Mes ressources"
      description="Étudiant · mes ressources."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: Leaf },
        { label: "Actifs", value: "8", note: "stable", icon: Leaf },
        { label: "Messages", value: "9", note: "2 non lus", icon: Leaf },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: Leaf },
      ]}
    >
      <DashSection title="Mes ressources" icon={Leaf}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={Leaf} title={`Mes ressources #${n}`} subtitle="Détail de l'élément" badge="Étudiant" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
