"use client";

import { HeartHandshake, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function AccompagnementPage() {
  const member = getMemberByType("Institution publique");
  return (
    <DashboardShell
      title="Accompagnement"
      description="Institution publique · accompagnement."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: HeartHandshake },
        { label: "Actifs", value: "8", note: "stable", icon: HeartHandshake },
        { label: "Messages", value: "9", note: "2 non lus", icon: HeartHandshake },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: HeartHandshake },
      ]}
    >
      <DashSection title="Accompagnement" icon={HeartHandshake}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={HeartHandshake} title={`Accompagnement #${n}`} subtitle="Détail de l'élément" badge="Institution publique" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
