import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Landmark, Briefcase, Bell, Coins, Sparkles } from "lucide-react";
import { getMemberByType, BANK_OFFERS, AI_RECOMMENDATIONS } from "@/lib/mock-data";

export default function DashboardMicrofinance() {
  const member = getMemberByType("Microfinance");
  return (
    <DashboardShell
      title={`Microfinance · ${member.name}`}
      description="Accompagnez les petits producteurs avec du crédit de proximité."
      primaryAction={{ label: "Voir les demandes", href: "/banque" }}
      member={member}
      stats={[
        { label: "Crédits actifs", value: "64", note: "12 en cours", icon: Landmark },
        { label: "Demandes", value: "9", note: "4 à instruire", icon: Briefcase },
        { label: "Messages", value: "7", note: "1 non lu", icon: Bell },
        { label: "Réalisations", value: "120 M", note: "+8 M", icon: Coins },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Crédits de proximité" icon={Landmark} action={{ label: "Espace banque", href: "/banque" }}>
          <div className="space-y-2">
            {BANK_OFFERS.slice(0, 3).map((o) => (
              <RowItem key={o.id} icon={Coins} title={o.product} subtitle={`${o.rate} · ${o.amount}`} badge={o.bank} href="/banque" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Demandes des producteurs (IA)" icon={Sparkles} action={{ label: "Espace banque", href: "/banque" }}>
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
