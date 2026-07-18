"use client";

import { Landmark, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function CreditPage() {
  const member = getMemberByType("Banque");
  return (
    <DashboardShell
      title="Crédits & demandes"
      description="Banque · crédits & demandes."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: Landmark },
        { label: "Actifs", value: "8", note: "stable", icon: Landmark },
        { label: "Messages", value: "9", note: "2 non lus", icon: Landmark },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: Landmark },
      ]}
    >
      <DashSection title="Crédits & demandes" icon={Landmark}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={Landmark} title={`Crédits & demandes #${n}`} subtitle="Détail de l'élément" badge="Banque" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
