import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { ShieldCheck, Briefcase, Bell, TrendingUp, Megaphone } from "lucide-react";
import { getMemberByType, INSURANCE_OFFERS } from "@/lib/mock-data";

export default function DashboardAssurance() {
  const member = getMemberByType("Assurance");
  return (
    <DashboardShell
      title={`Assurance · ${member.name}`}
      description="Couvrez les récoltes et équipements de l'écosystème agricole."
      primaryAction={{ label: "Gérer les contrats", href: "/assurance" }}
      member={member}
      stats={[
        { label: "Contrats", value: "33", note: "+4 cette semaine", icon: ShieldCheck },
        { label: "Sinistres", value: "5", note: "2 ouverts", icon: Briefcase },
        { label: "Messages", value: "11", note: "2 non lus", icon: Bell },
        { label: "Risques IA", value: "7", note: "3 alertes", icon: TrendingUp },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Contrats & couverture" icon={ShieldCheck} action={{ label: "Assurance", href: "/assurance" }}>
          <div className="space-y-2">
            {INSURANCE_OFFERS.slice(0, 3).map((o) => (
              <RowItem key={o.id} icon={ShieldCheck} title={o.product} subtitle={`${o.coverage} · ${o.premium}`} badge={o.insurer} href="/assurance" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Sinistres à traiter" icon={Briefcase} action={{ label: "Assurance", href: "/assurance" }}>
          <div className="space-y-2">
            {INSURANCE_OFFERS.slice(3, 6).map((o) => (
              <RowItem key={o.id} icon={Bell} title={o.product} subtitle={o.description} badge={o.insurer} href="/assurance" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
