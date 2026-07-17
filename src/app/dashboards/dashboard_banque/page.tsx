import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Landmark, Briefcase, Bell, Coins, Sparkles } from "lucide-react";
import { getMemberByType, BANK_OFFERS, AI_RECOMMENDATIONS } from "@/lib/mock-data";

export default function DashboardBanque() {
  const member = getMemberByType("Banque");
  return (
    <DashboardShell
      title={`Banque · ${member.name}`}
      description="Instruisez les demandes de financement et proposez vos offres."
      primaryAction={{ label: "Voir les demandes", href: "/banque" }}
      member={member}
      stats={[
        { label: "Demandes reçues", value: "27", note: "8 à instruire", icon: Landmark },
        { label: "Dossiers actifs", value: "15", note: "3 validés", icon: Briefcase },
        { label: "Messages", value: "19", note: "4 non lus", icon: Bell },
        { label: "Financements IA", value: "9", note: "5 match", icon: Coins },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Produits de crédit" icon={Landmark} action={{ label: "Espace banque", href: "/banque" }}>
          <div className="space-y-2">
            {BANK_OFFERS.slice(0, 3).map((o) => (
              <RowItem key={o.id} icon={Landmark} title={o.product} subtitle={`${o.rate} · ${o.amount}`} badge={o.bank} href="/banque" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Dossiers à instruire" icon={Sparkles} action={{ label: "Espace banque", href: "/banque" }}>
          <div className="space-y-2">
            {AI_RECOMMENDATIONS.slice(0, 3).map((r) => (
              <RowItem key={r.id} icon={r.icon} title={r.title} subtitle={r.detail} badge={`${r.match}%`} href="/banque" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
