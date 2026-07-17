import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Briefcase, Leaf, Bell, TrendingUp, Megaphone } from "lucide-react";
import { getMemberByType, JOBS, AI_RECOMMENDATIONS } from "@/lib/mock-data";

export default function DashboardEtudiant() {
  const member = getMemberByType("Étudiant");
  return (
    <DashboardShell
      title={`Étudiant · ${member.name}`}
      description="Accédez aux ressources, offres et à la communauté de recherche."
      primaryAction={{ label: "Voir les offres", href: "/emploi" }}
      member={member}
      stats={[
        { label: "Candidatures", value: "3", note: "1 en cours", icon: Briefcase },
        { label: "Documents", value: "48", note: "12 favoris", icon: Leaf },
        { label: "Messages", value: "7", note: "0 non lu", icon: Bell },
        { label: "Offres", value: "19", note: "2 match IA", icon: TrendingUp },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Offres & stages" icon={Briefcase} action={{ label: "Emploi", href: "/emploi" }}>
          <div className="space-y-2">
            {JOBS.slice(0, 3).map((j) => (
              <RowItem key={j.id} icon={Briefcase} title={j.title} subtitle={`${j.company} · ${j.location}`} badge={j.type} href="/emploi" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Ressources recommandées (IA)" icon={TrendingUp} action={{ label: "Réseau", href: "/reseau" }}>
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
