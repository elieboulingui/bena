"use client";

import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Megaphone, Users } from "lucide-react";
import { getMemberByType } from "@/lib/mock-data";

export default function DashboardOrganisationagricole() {
  const member = getMemberByType("Organisation agricole");
  return (
    <DashboardShell
      title="Organisation agricole · Fédération Riz"
      description="Organisation agricole : tableau de bord dédié."
      primaryAction={{ label: "Accéder", href: "./appels" }}
      member={member}
      stats={[
        { label: "Activité", value: "24", note: "+3 cette semaine", icon: Megaphone },
        { label: "Réseau", value: "18", note: "+2 ce mois", icon: Users },
        { label: "Messages", value: "12", note: "3 non lus", icon: Megaphone },
        { label: "Opportunités", value: "31", note: "6 match IA", icon: Users },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Mes appels" icon={Megaphone} action={{ label: "Ouvrir", href: "./appels" }}>
          <div className="space-y-2">
            {[1, 2, 3].map((n) => (
              <RowItem key={n} icon={Megaphone} title={`Mes appels #${n}`} subtitle="Aperçu" badge="Organisation agricole" href="./appels" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Mes partenaires" icon={Users} action={{ label: "Ouvrir", href: "./partenaires" }}>
          <div className="space-y-2">
            {[1, 2, 3].map((n) => (
              <RowItem key={n} icon={Users} title={`Mes partenaires #${n}`} subtitle="Aperçu" badge="Organisation agricole" href="./partenaires" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
