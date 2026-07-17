import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { HeartHandshake, Users, TrendingUp, Bell, Megaphone } from "lucide-react";
import { getMemberByType, TENDERS, PARTNERS } from "@/lib/mock-data";

export default function DashboardOng() {
  const member = getMemberByType("ONG");
  return (
    <DashboardShell
      title={`ONG · ${member.name}`}
      description="Soutenez le développement rural et l'accompagnement de proximité."
      primaryAction={{ label: "Voir les appels", href: "/appels-offres" }}
      member={member}
      stats={[
        { label: "Projets", value: "11", note: "3 en cours", icon: HeartHandshake },
        { label: "Bénéficiaires", value: "480", note: "+30 ce mois", icon: Users },
        { label: "Partenaires", value: "26", note: "5 nouveaux", icon: TrendingUp },
        { label: "Messages", value: "13", note: "2 non lus", icon: Bell },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Appels à projets" icon={Megaphone} action={{ label: "Appels", href: "/appels-offres" }}>
          <div className="space-y-2">
            {TENDERS.slice(0, 3).map((t) => (
              <RowItem key={t.id} icon={HeartHandshake} title={t.title} subtitle={`${t.organization} · ${t.region}`} badge={t.type} href="/appels-offres" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Accompagnement de proximité" icon={HeartHandshake} action={{ label: "Réseau", href: "/reseau" }}>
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
