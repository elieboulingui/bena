"use client";

import { ShieldCheck, Plus, ArrowRight } from "lucide-react";
import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Button } from "@/components/ui/button";
import { getMemberByType } from "@/lib/mock-data";

export default function ContratsPage() {
  const member = getMemberByType("Assurance");
  return (
    <DashboardShell
      title="Mes contrats"
      description="Assurance · mes contrats."
      primaryAction={{ label: "Nouveau", href: "./" }}
      member={member}
      stats={[
        { label: "Éléments", value: "12", note: "+2 cette semaine", icon: ShieldCheck },
        { label: "Actifs", value: "8", note: "stable", icon: ShieldCheck },
        { label: "Messages", value: "9", note: "2 non lus", icon: ShieldCheck },
        { label: "Opportunités", value: "16", note: "5 match IA", icon: ShieldCheck },
      ]}
    >
      <DashSection title="Mes contrats" icon={ShieldCheck}>
        <div className="space-y-2">
          {[1, 2, 3].map((n) => (
            <RowItem key={n} icon={ShieldCheck} title={`Mes contrats #${n}`} subtitle="Détail de l'élément" badge="Assurance" href="./" />
          ))}
        </div>
      </DashSection>
      <div className="flex justify-end">
        <Button className="bg-bena-gradient"><Plus className="mr-2 size-4" /> Ajouter</Button>
      </div>
    </DashboardShell>
  );
}
