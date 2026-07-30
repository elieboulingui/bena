"use client";

import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Building2, HeartHandshake } from "lucide-react";
import { getMemberByType } from "@/lib/mock-data";

export default function DashboardInstitutionpublique() {
  const member = getMemberByType("Institution publique");
  return (
    <DashboardShell
      title="Institution publique · Ministère de l'Agriculture"
      description="Institution publique : tableau de bord dédié."
      primaryAction={{ label: "Accéder", href: "./appels-publics" }}
      member={member}
      stats={[
        { label: "Activité", value: "24", note: "+3 cette semaine", icon: Building2 },
        { label: "Réseau", value: "18", note: "+2 ce mois", icon: HeartHandshake },
        { label: "Messages", value: "12", note: "3 non lus", icon: Building2 },
        { label: "Opportunités", value: "31", note: "6 match IA", icon: HeartHandshake },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Appels publics" icon={Building2} action={{ label: "Ouvrir", href: "./appels-publics" }}>
          <div className="space-y-2">
            {[1, 2, 3].map((n) => (
              <RowItem key={n} icon={Building2} title={`Appels publics #${n}`} subtitle="Aperçu" badge="Institution publique" href="./appels-publics" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Accompagnement" icon={HeartHandshake} action={{ label: "Ouvrir", href: "./accompagnement" }}>
          <div className="space-y-2">
            {[1, 2, 3].map((n) => (
              <RowItem key={n} icon={HeartHandshake} title={`Accompagnement #${n}`} subtitle="Aperçu" badge="Institution publique" href="./accompagnement" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
