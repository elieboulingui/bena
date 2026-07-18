"use client";

import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Store, Users } from "lucide-react";
import { getMemberByType } from "@/lib/mock-data";

export default function DashboardAgrobusiness() {
  const member = getMemberByType("Agro-business");
  return (
    <DashboardShell
      title="Agro-business · Fatou Koné"
      description="Agro-business : tableau de bord dédié."
      primaryAction={{ label: "Accéder", href: "./offres" }}
      member={member}
      stats={[
        { label: "Activité", value: "24", note: "+3 cette semaine", icon: Store },
        { label: "Réseau", value: "18", note: "+2 ce mois", icon: Users },
        { label: "Messages", value: "12", note: "3 non lus", icon: Store },
        { label: "Opportunités", value: "31", note: "6 match IA", icon: Users },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Mes offres" icon={Store} action={{ label: "Ouvrir", href: "./offres" }}>
          <div className="space-y-2">
            {[1, 2, 3].map((n) => (
              <RowItem key={n} icon={Store} title={`Mes offres #${n}`} subtitle="Aperçu" badge="Agro-business" href="./offres" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Mes partenaires" icon={Users} action={{ label: "Ouvrir", href: "./partenaires" }}>
          <div className="space-y-2">
            {[1, 2, 3].map((n) => (
              <RowItem key={n} icon={Users} title={`Mes partenaires #${n}`} subtitle="Aperçu" badge="Agro-business" href="./partenaires" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
