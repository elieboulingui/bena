import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Users, Store, Wheat, TrendingUp, Megaphone } from "lucide-react";
import { getMemberByType, LISTINGS, TENDERS } from "@/lib/mock-data";

export default function DashboardCooperative() {
  const member = getMemberByType("Coopérative");
  return (
    <DashboardShell
      title={`Coopérative · ${member.name}`}
      description="Organisez les ventes collectives et la mise en marché de vos membres."
      primaryAction={{ label: "Publier une annonce", href: "/marketplace" }}
      member={member}
      stats={[
        { label: "Membres", value: "240", note: "+12 ce mois", icon: Users },
        { label: "Annonces", value: "9", note: "+3 cette semaine", icon: Store },
        { label: "Volumes vendus", value: "86 t", note: "+14 t", icon: Wheat },
        { label: "Opportunités", value: "31", note: "6 match IA", icon: TrendingUp },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Ventes collectives" icon={Store} action={{ label: "Marketplace", href: "/marketplace" }}>
          <div className="space-y-2">
            {LISTINGS.slice(0, 3).map((l) => (
              <RowItem key={l.id} icon={Wheat} title={l.title} subtitle={`${l.price} · ${l.location}`} badge={l.category} href="/marketplace" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Appels d'offres" icon={Megaphone} action={{ label: "Appels", href: "/appels-offres" }}>
          <div className="space-y-2">
            {TENDERS.slice(0, 3).map((t) => (
              <RowItem key={t.id} icon={Users} title={t.title} subtitle={`${t.organization} · ${t.region}`} badge={t.type} href="/appels-offres" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
