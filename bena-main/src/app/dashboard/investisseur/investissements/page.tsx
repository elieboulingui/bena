"use client";

import { TrendingUp, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function InvestissementsPage() {
  const member = getMemberByType("Investisseur");
  return (
    <DashboardShell
      title="Mes investissements"
      description="Investisseur · mes investissements."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: TrendingUp },
        { label: "Actifs", value: "8", note: "stable", icon: TrendingUp },
        { label: "Messages", value: "9", note: "2 non lus", icon: TrendingUp },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: TrendingUp },
      ]}
    >
      <DashSection title="Mes investissements" icon={TrendingUp}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={TrendingUp} title={`Mes investissements #${n}`} subtitle="Détail de l'élément" badge="Investisseur" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
