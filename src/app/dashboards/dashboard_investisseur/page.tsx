import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { TrendingUp, Coins, Users, Sparkles, Megaphone } from "lucide-react";
import { getMemberByType, TENDERS, AI_RECOMMENDATIONS } from "@/lib/mock-data";

export default function DashboardInvestisseur() {
  const member = getMemberByType("Investisseur");
  return (
    <DashboardShell
      title={`Investisseur · ${member.name}`}
      description="Identifiez les meilleures opportunités de la filière agricole."
      primaryAction={{ label: "Voir les opportunités", href: "/appels-offres" }}
      member={member}
      stats={[
        { label: "Projets suivis", value: "22", note: "5 nouveaux", icon: TrendingUp },
        { label: "Tickets actifs", value: "7", note: "3 en closing", icon: Coins },
        { label: "Rencontres", value: "14", note: "4 planifiées", icon: Users },
        { label: "ROI moyen", value: "11 %", note: "stable", icon: Sparkles },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Opportunités d'investissement" icon={Megaphone} action={{ label: "Appels", href: "/appels-offres" }}>
          <div className="space-y-2">
            {TENDERS.slice(0, 3).map((t) => (
              <RowItem key={t.id} icon={Coins} title={t.title} subtitle={`${t.organization} · ${t.region}`} badge={t.type} href="/appels-offres" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Startup agritech matchées (IA)" icon={Sparkles} action={{ label: "Réseau", href: "/reseau" }}>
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
