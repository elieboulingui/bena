import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Building2, Users, Bell, Sparkles, Megaphone } from "lucide-react";
import { getMemberByType, TENDERS, PARTNERS } from "@/lib/mock-data";

export default function DashboardInstitutionPublique() {
  const member = getMemberByType("Institution publique");
  return (
    <DashboardShell
      title={`Institution publique · ${member.name}`}
      description="Pilotez les appels, accompagnez les acteurs et suivez l'impact."
      primaryAction={{ label: "Publier un appel", href: "/appels-offres" }}
      member={member}
      stats={[
        { label: "Appels publiés", value: "4", note: "2 ouverts", icon: Building2 },
        { label: "Bénéficiaires", value: "210", note: "+15 cette semaine", icon: Users },
        { label: "Messages", value: "16", note: "3 non lus", icon: Bell },
        { label: "Projets IA", value: "6", note: "3 match", icon: Sparkles },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Appels d'offres & appels à projets" icon={Megaphone} action={{ label: "Appels", href: "/appels-offres" }}>
          <div className="space-y-2">
            {TENDERS.slice(0, 3).map((t) => (
              <RowItem key={t.id} icon={Building2} title={t.title} subtitle={`${t.organization} · ${t.region}`} badge={t.type} href="/appels-offres" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Bénéficiaires & partenaires" icon={Users} action={{ label: "Réseau", href: "/reseau" }}>
          <div className="space-y-2">
            {PARTNERS.slice(0, 3).map((p) => (
              <RowItem key={p.name} icon={Users} title={p.name} subtitle={p.type} href="/reseau" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
