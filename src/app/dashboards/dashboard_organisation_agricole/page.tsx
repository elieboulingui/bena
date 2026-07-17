import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Users, Bell, Wheat, TrendingUp, Megaphone } from "lucide-react";
import { getMemberByType, TENDERS, PARTNERS } from "@/lib/mock-data";

export default function DashboardOrganisationAgricole() {
  const member = getMemberByType("Organisation agricole");
  return (
    <DashboardShell
      title={`Organisation agricole · ${member.name}`}
      description="Fédérez les producteurs et portez la voix de la filière."
      primaryAction={{ label: "Voir les appels", href: "/appels-offres" }}
      member={member}
      stats={[
        { label: "Adhérents", value: "1 320", note: "+40 ce mois", icon: Users },
        { label: "Appels", value: "4", note: "2 ouverts", icon: Bell },
        { label: "Récoltes suivies", value: "210 t", note: "+12 t", icon: Wheat },
        { label: "Partenaires", value: "18", note: "3 nouveaux", icon: TrendingUp },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Appels d'offres & appels à projets" icon={Megaphone} action={{ label: "Appels", href: "/appels-offres" }}>
          <div className="space-y-2">
            {TENDERS.slice(0, 3).map((t) => (
              <RowItem key={t.id} icon={Users} title={t.title} subtitle={`${t.organization} · ${t.region}`} badge={t.type} href="/appels-offres" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Partenaires de la filière" icon={Users} action={{ label: "Réseau", href: "/reseau" }}>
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
