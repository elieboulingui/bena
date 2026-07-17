import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Store, Briefcase, Bell, TrendingUp, Megaphone } from "lucide-react";
import { getMemberByType, LISTINGS, AI_RECOMMENDATIONS } from "@/lib/mock-data";

export default function DashboardAgroBusiness() {
  const member = getMemberByType("Agro-business");
  return (
    <DashboardShell
      title={`Agro-business · ${member.name}`}
      description="Transformez, commercialisez et élargissez votre réseau d'approvisionnement."
      primaryAction={{ label: "Publier une offre", href: "/marketplace" }}
      member={member}
      stats={[
        { label: "Mes offres", value: "9", note: "+3 cette semaine", icon: Store },
        { label: "Commandes", value: "14", note: "5 en attente", icon: Briefcase },
        { label: "Messages", value: "21", note: "6 non lus", icon: Bell },
        { label: "Demandes", value: "11", note: "3 match IA", icon: TrendingUp },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Mes offres" icon={Store} action={{ label: "Marketplace", href: "/marketplace" }}>
          <div className="space-y-2">
            {LISTINGS.slice(0, 3).map((l) => (
              <RowItem key={l.id} icon={Briefcase} title={l.title} subtitle={`${l.price} · ${l.location}`} badge={l.category} href="/marketplace" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Fournisseurs matchés (IA)" icon={TrendingUp} action={{ label: "Réseau", href: "/reseau" }}>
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
