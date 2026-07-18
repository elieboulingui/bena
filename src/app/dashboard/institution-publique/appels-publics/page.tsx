"use client";

import { Building2, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function AppelsPublicsPage() {
  const member = getMemberByType("Institution publique");
  return (
    <DashboardShell
      title="Appels publics"
      description="Institution publique · appels publics."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: Building2 },
        { label: "Actifs", value: "8", note: "stable", icon: Building2 },
        { label: "Messages", value: "9", note: "2 non lus", icon: Building2 },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: Building2 },
      ]}
    >
      <DashSection title="Appels publics" icon={Building2}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={Building2} title={`Appels publics #${n}`} subtitle="Détail de l'élément" badge="Institution publique" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
