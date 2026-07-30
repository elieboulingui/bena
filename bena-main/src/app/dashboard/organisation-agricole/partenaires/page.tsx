"use client";

import { Users, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function PartenairesPage() {
  const member = getMemberByType("Organisation agricole");
  return (
    <DashboardShell
      title="Mes partenaires"
      description="Organisation agricole · mes partenaires."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: Users },
        { label: "Actifs", value: "8", note: "stable", icon: Users },
        { label: "Messages", value: "9", note: "2 non lus", icon: Users },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: Users },
      ]}
    >
      <DashSection title="Mes partenaires" icon={Users}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={Users} title={`Mes partenaires #${n}`} subtitle="Détail de l'élément" badge="Organisation agricole" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
