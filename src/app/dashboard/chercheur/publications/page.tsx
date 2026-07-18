"use client";

import { FlaskConical, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function PublicationsPage() {
  const member = getMemberByType("Chercheur");
  return (
    <DashboardShell
      title="Mes publications"
      description="Chercheur · mes publications."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: FlaskConical },
        { label: "Actifs", value: "8", note: "stable", icon: FlaskConical },
        { label: "Messages", value: "9", note: "2 non lus", icon: FlaskConical },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: FlaskConical },
      ]}
    >
      <DashSection title="Mes publications" icon={FlaskConical}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={FlaskConical} title={`Mes publications #${n}`} subtitle="Détail de l'élément" badge="Chercheur" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
