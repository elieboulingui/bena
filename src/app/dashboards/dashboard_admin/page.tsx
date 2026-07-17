import { DashboardShell } from "@/components/dashboards/dashboard-shell";
import { DashSection, RowItem } from "@/components/dashboards/dash-section";
import { ShieldCheck, Users, FileCheck2, Flag, Megaphone, Bell, TrendingUp } from "lucide-react";
import { getMemberByType, MEMBERS, NOTIFICATIONS, AI_RECOMMENDATIONS } from "@/lib/mock-data";

export default function DashboardAdmin() {
  const member = getMemberByType("Administration");
  return (
    <DashboardShell
      title={`Administration · ${member.name}`}
      description="Validez les comptes, modérez la plateforme et pilotez l'activité nationale."
      primaryAction={{ label: "Voir les signalements", href: "/dashboards/dashboard_admin" }}
      member={member}
      stats={[
        { label: "Utilisateurs", value: "12 480", note: "+8,2 %", icon: Users },
        { label: "Annonces actives", value: "3 215", note: "+124", icon: Megaphone },
        { label: "En attente", value: "3", note: "à valider", icon: FileCheck2 },
        { label: "Signalements", value: "2", note: "ouverts", icon: Flag },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <DashSection title="Comptes en attente de validation" icon={FileCheck2} action={{ label: "Modération", href: "/dashboards/dashboard_admin" }}>
          <div className="space-y-2">
            {MEMBERS.slice(0, 3).map((m) => (
              <RowItem
                key={m.id}
                icon={ShieldCheck}
                title={m.name}
                subtitle={`${m.type} · ${m.region}`}
                badge={m.verified ? "Vérifié" : "À valider"}
                href="/dashboards/dashboard_admin"
              />
            ))}
          </div>
        </DashSection>

        <DashSection title="Signalements et notifications" icon={Bell} action={{ label: "Modération", href: "/dashboards/dashboard_admin" }}>
          <div className="space-y-2">
            {NOTIFICATIONS.slice(0, 3).map((n) => (
              <RowItem
                key={n.id}
                icon={Flag}
                title={n.title}
                subtitle={n.description}
                badge={n.read ? "Lu" : "Nouveau"}
                href="/dashboards/dashboard_admin"
              />
            ))}
          </div>
        </DashSection>

        <DashSection title="Recommandations IA à surveiller" icon={TrendingUp} action={{ label: "Pilotage", href: "/dashboards/dashboard_admin" }}>
          <div className="space-y-2">
            {AI_RECOMMENDATIONS.slice(0, 3).map((r) => (
              <RowItem key={r.id} icon={r.icon} title={r.title} subtitle={r.detail} badge={`${r.match}%`} href="/dashboards/dashboard_admin" />
            ))}
          </div>
        </DashSection>

        <DashSection title="Partenaires officiels" icon={ShieldCheck} action={{ label: "Réseau", href: "/partenaires" }}>
          <div className="space-y-2">
            {["Ministère de l'Agriculture", "INERA", "Banque du Faso", "ONG Terre Verte", "FENACOM"].map((p) => (
              <RowItem key={p} icon={ShieldCheck} title={p} subtitle="Partenaire vérifié" href="/partenaires" />
            ))}
          </div>
        </DashSection>
      </div>
    </DashboardShell>
  );
}
