import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { Truck, Briefcase, Bell, TrendingUp, Megaphone } from "lucide-react";
import { getMemberByType, TRANSPORT_OFFERS } from "@/lib/mock-data";

export default function DashboardTransporteur() {
  const member = getMemberByType("Transporteur");
  return (
    <DashboardShell
      title={`Transporteur · ${member.name}`}
      description="Proposez vos capacités de transport et répondez aux demandes."
      primaryAction={{ label: "Voir les demandes", href: "/transport" }}
      member={member}
      stats={[
        { label: "Véhicules", value: "8", note: "6 disponibles", icon: Truck },
        { label: "Courses", value: "12", note: "4 en cours", icon: Briefcase },
        { label: "Messages", value: "9", note: "1 non lu", icon: Bell },
        { label: "Demandes", value: "16", note: "6 match IA", icon: TrendingUp },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Ma flotte" icon={Truck} action={{ label: "Transport", href: "/transport" }}>
          <div className="space-y-2">
            {TRANSPORT_OFFERS.slice(0, 3).map((o) => (
              <RowItem key={o.id} icon={Truck} title={o.vehicle} subtitle={`${o.capacity} · ${o.zones}`} badge={o.availability} href="/transport" />
            ))}
          </div>
        </DashSection>
        <DashSection title="Demandes de transport" icon={Megaphone} action={{ label: "Transport", href: "/transport" }}>
          <div className="space-y-2">
            {TRANSPORT_OFFERS.slice(3, 6).map((o) => (
              <RowItem key={o.id} icon={Briefcase} title={o.vehicle} subtitle={`${o.capacity} · ${o.zones}`} badge={o.availability} href="/transport" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
