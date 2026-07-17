import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { FlaskConical, Leaf, Bell, TrendingUp, Megaphone } from "lucide-react";
import { getMemberByType, TENDERS, AI_RECOMMENDATIONS } from "@/lib/mock-data";

export default function DashboardChercheur() {
  const member = getMemberByType("Chercheur");
  return (
    <DashboardShell
      title={`Chercheur · ${member.name}`}
      description="Partagez vos travaux et échangez avec le terrain."
      primaryAction={{ label: "Voir les offres", href: "/emploi" }}
      member={member}
      stats={[
        { label: "Publications", value: "14", note: "2 en relecture", icon: FlaskConical },
        { label: "Essais terrain", value: "6", note: "3 en cours", icon: Leaf },
        { label: "Messages", value: "9", note: "0 non lu", icon: Bell },
        { label: "Offres", value: "19", note: "2 match IA", icon: TrendingUp },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Appels à projets recherche" icon={Megaphone} action={{ label: "Appels", href: "/appels-offres" }}>
          <div className="space-y-2">
            {TENDERS.slice(0, 3).map((t) => (
              <RowItem key={t.id} icon={FlaskConical} title={t.title} subtitle={`${t.organization} · ${t.region}`} badge={t.type} href="/appels-offres" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Partenaires terrain (IA)" icon={TrendingUp} action={{ label: "Réseau", href: "/reseau" }}>
          <div className="space-y-2">
            {AI_RECOMMENDATIONS.slice(0, 3).map((r) => (
              <RowItem key={r.id} icon={r.icon} title={r.title} subtitle={r.detail} badge={`${r.match}%`} href="/reseau" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
