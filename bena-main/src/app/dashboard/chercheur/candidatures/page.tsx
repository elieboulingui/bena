"use client";

import { Briefcase, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function CandidaturesPage() {
  const member = getMemberByType("Chercheur");
  return (
    <DashboardShell
      title="Mes candidatures"
      description="Chercheur · mes candidatures."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: Briefcase },
        { label: "Actifs", value: "8", note: "stable", icon: Briefcase },
        { label: "Messages", value: "9", note: "2 non lus", icon: Briefcase },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: Briefcase },
      ]}
    >
      <DashSection title="Mes candidatures" icon={Briefcase}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={Briefcase} title={`Mes candidatures #${n}`} subtitle="Détail de l'élément" badge="Chercheur" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
