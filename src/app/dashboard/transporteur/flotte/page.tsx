"use client";

import { Truck, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function FlottePage() {
  const member = getMemberByType("Transporteur");
  return (
    <DashboardShell
      title="Ma flotte"
      description="Transporteur · ma flotte."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: Truck },
        { label: "Actifs", value: "8", note: "stable", icon: Truck },
        { label: "Messages", value: "9", note: "2 non lus", icon: Truck },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: Truck },
      ]}
    >
      <DashSection title="Ma flotte" icon={Truck}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={Truck} title={`Ma flotte #${n}`} subtitle="Détail de l'élément" badge="Transporteur" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
