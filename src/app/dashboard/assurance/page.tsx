"use client";

import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { ShieldCheck, FolderOpen } from "lucide-react";
import { getMemberByType } from "@/lib/mock-data";

export default function DashboardAssurance() {
  const member = getMemberByType("Assurance");
  return (
    <DashboardShell
      title="Assurance · AssurAgri"
      description="Assurance : tableau de bord dédié."
      primaryAction={{ label: "Accéder", href: "./contrats" }}
      member={member}
      stats={[
        { label: "Activité", value: "24", note: "+3 cette semaine", icon: ShieldCheck },
        { label: "Réseau", value: "18", note: "+2 ce mois", icon: FolderOpen },
        { label: "Messages", value: "12", note: "3 non lus", icon: ShieldCheck },
        { label: "Opportunités", value: "31", note: "6 match IA", icon: FolderOpen },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Mes contrats" icon={ShieldCheck} action={{ label: "Ouvrir", href: "./contrats" }}>
          <div className="space-y-2">
            {[1, 2, 3].map((n) => (
              <RowItem key={n} icon={ShieldCheck} title={`Mes contrats #${n}`} subtitle="Aperçu" badge="Assurance" href="./contrats" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Mes dossiers" icon={FolderOpen} action={{ label: "Ouvrir", href: "./dossiers" }}>
          <div className="space-y-2">
            {[1, 2, 3].map((n) => (
              <RowItem key={n} icon={FolderOpen} title={`Mes dossiers #${n}`} subtitle="Aperçu" badge="Assurance" href="./dossiers" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
