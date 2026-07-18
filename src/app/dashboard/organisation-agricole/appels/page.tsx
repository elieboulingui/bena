"use client";

import { Megaphone, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function AppelsPage() {
  const member = getMemberByType("Organisation agricole");
  return (
    <DashboardShell
      title="Mes appels"
      description="Organisation agricole · mes appels."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: Megaphone },
        { label: "Actifs", value: "8", note: "stable", icon: Megaphone },
        { label: "Messages", value: "9", note: "2 non lus", icon: Megaphone },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: Megaphone },
      ]}
    >
      <DashSection title="Mes appels" icon={Megaphone}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={Megaphone} title={`Mes appels #${n}`} subtitle="Détail de l'élément" badge="Organisation agricole" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
