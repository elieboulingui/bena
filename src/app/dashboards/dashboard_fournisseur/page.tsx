import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Store, Briefcase, Leaf, TrendingUp, Megaphone } from "lucide-react";
import { getMemberByType, LISTINGS, AI_RECOMMENDATIONS } from "@/lib/mock-data";

export default function DashboardFournisseur() {
  const member = getMemberByType("Fournisseur");
  return (
    <DashboardShell
      title={`Fournisseur · ${member.name}`}
      description="Diffusez vos intrants, semences et équipements à tous les producteurs."
      primaryAction={{ label: "Publier une offre", href: "/marketplace" }}
      member={member}
      stats={[
        { label: "Mes offres", value: "9", note: "+3 cette semaine", icon: Store },
        { label: "Commandes", value: "14", note: "5 en attente", icon: Briefcase },
        { label: "Stock produits", value: "3 200", note: "12 références", icon: Leaf },
        { label: "Demandes", value: "11", note: "3 match IA", icon: TrendingUp },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Mon catalogue" icon={Store} action={{ label: "Marketplace", href: "/marketplace" }}>
          <div className="space-y-2">
            {LISTINGS.slice(0, 3).map((l) => (
              <RowItem key={l.id} icon={Leaf} title={l.title} subtitle={`${l.price} · ${l.location}`} badge={l.category} href="/marketplace" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Acheteurs potentiels (IA)" icon={TrendingUp} action={{ label: "Réseau", href: "/reseau" }}>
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
