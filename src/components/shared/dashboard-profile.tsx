"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Sparkles,
  ArrowRight,
  Plus,
  MapPin,
  Phone,
} from "lucide-react";
import { PageHeader, StatCard } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  LISTINGS,
  TENDERS,
  TRANSPORT_OFFERS,
  BANK_OFFERS,
  INSURANCE_OFFERS,
  JOBS,
  PARTNERS,
  AI_RECOMMENDATIONS,
  POSTS,
} from "@/lib/mock-data";
import type { Member } from "@/lib/mock-data";
import type { ProfileDashboardMeta, DashboardSectionKey } from "@/lib/dashboards";

function SectionCard({
  title,
  icon: Icon,
  action,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  action?: { label: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2 text-base">
          <Icon className="size-5 text-primary" /> {title}
        </CardTitle>
        {action && (
          <Button variant="ghost" size="sm" asChild>
            <Link href={action.href}>{action.label} <ArrowRight className="ml-1 size-4" /></Link>
          </Button>
        )}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function Section({
  section,
  member,
}: {
  section: DashboardSectionKey;
  member: Member;
}) {
  switch (section) {
    case "annonces":
      return (
        <SectionCard title="Mes annonces" icon={LayoutDashboard} action={{ label: "Marketplace", href: "/marketplace" }}>
          <div className="space-y-2">
            {LISTINGS.filter((l) => l.seller === member.name).slice(0, 3).map((l) => (
              <div key={l.id} className="flex items-center gap-3 rounded-xl border p-3">
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><l.icon className="size-5" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{l.title}</p>
                  <p className="text-xs text-muted-foreground">{l.price} {l.unit} · {l.location}</p>
                </div>
                <Badge variant="secondary">{l.availability}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    case "offres":
      return (
        <SectionCard title="Mes offres" icon={Sparkles} action={{ label: "Marketplace", href: "/marketplace" }}>
          <div className="space-y-2">
            {LISTINGS.filter((l) => l.seller === member.name).slice(0, 3).map((l) => (
              <div key={l.id} className="flex items-center gap-3 rounded-xl border p-3">
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><l.icon className="size-5" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{l.title}</p>
                  <p className="text-xs text-muted-foreground">{l.price} {l.unit}</p>
                </div>
                <Badge variant="secondary">{l.quantity}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    case "credit":
      return (
        <SectionCard title="Demandes de financement" icon={Sparkles} action={{ label: "Espace banque", href: "/banque" }}>
          <div className="space-y-2">
            {BANK_OFFERS.slice(0, 3).map((b) => (
              <div key={b.bank} className="flex items-center gap-3 rounded-xl border p-3">
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><Sparkles className="size-5" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{b.product}</p>
                  <p className="text-xs text-muted-foreground">{b.bank} · {b.rate}</p>
                </div>
                <Badge variant="secondary">{b.amount}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    case "flotte":
      return (
        <SectionCard title="Ma flotte" icon={MapPin} action={{ label: "Transport", href: "/transport" }}>
          <div className="space-y-2">
            {TRANSPORT_OFFERS.map((t) => (
              <div key={t.company + t.vehicle} className="flex items-center gap-3 rounded-xl border p-3">
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><MapPin className="size-5" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{t.vehicle}</p>
                  <p className="text-xs text-muted-foreground">{t.zones} · {t.capacity}</p>
                </div>
                <Badge variant="secondary">{t.availability}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    case "contrats":
      return (
        <SectionCard title="Contrats & couverture" icon={Sparkles} action={{ label: "Assurance", href: "/assurance" }}>
          <div className="space-y-2">
            {INSURANCE_OFFERS.map((i) => (
              <div key={i.insurer + i.product} className="flex items-center gap-3 rounded-xl border p-3">
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><Sparkles className="size-5" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{i.product}</p>
                  <p className="text-xs text-muted-foreground">{i.insurer} · {i.premium}</p>
                </div>
                <Badge variant="secondary">{i.coverage}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    case "dossiers":
      return (
        <SectionCard title="Dossiers à instruire" icon={Sparkles} action={{ label: "Espace banque", href: "/banque" }}>
          <div className="space-y-2">
            {BANK_OFFERS.slice(0, 3).map((b) => (
              <div key={b.bank} className="flex items-center gap-3 rounded-xl border p-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{b.product}</p>
                  <p className="text-xs text-muted-foreground">{b.bank} · {b.rate}</p>
                </div>
                <Badge variant="secondary">À instruire</Badge>
                <Button size="sm" variant="outline" asChild><Link href="/banque">Voir</Link></Button>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    case "investissements":
      return (
        <SectionCard title="Opportunités d'investissement" icon={Sparkles} action={{ label: "Appels", href: "/appels-offres" }}>
          <div className="space-y-2">
            {TENDERS.slice(0, 3).map((t) => (
              <div key={t.id} className="flex items-center gap-3 rounded-xl border p-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{t.title}</p>
                  <p className="text-xs text-muted-foreground">{t.organization} · {t.region}</p>
                </div>
                <Badge variant="secondary">{t.type}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    case "candidatures":
      return (
        <SectionCard title="Candidatures & offres" icon={Sparkles} action={{ label: "Emploi", href: "/emploi" }}>
          <div className="space-y-2">
            {JOBS.slice(0, 3).map((j) => (
              <div key={j.id} className="flex items-center gap-3 rounded-xl border p-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{j.title}</p>
                  <p className="text-xs text-muted-foreground">{j.company} · {j.location}</p>
                </div>
                <Badge variant="secondary">{j.type}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    case "recherche":
      return (
        <SectionCard title="Recherche & ressources" icon={Sparkles} action={{ label: "Documents", href: "/documents" }}>
          <div className="space-y-2">
            {POSTS.slice(0, 2).map((p) => (
              <div key={p.id} className="rounded-xl border p-3">
                <p className="text-sm">{p.content}</p>
                <p className="mt-1 text-xs text-muted-foreground">{p.author} · {p.time}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    case "accompagnement":
      return (
        <SectionCard title="Accompagnement terrain" icon={MapPin} action={{ label: "BENA Services", href: "/bena-services" }}>
          <p className="text-sm text-muted-foreground">
            Programmes d'appui, formation et suivi d'impact pour vos bénéficiaires.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {PARTNERS.slice(0, 4).map((p) => (
              <Badge key={p.name} variant="secondary">{p.name}</Badge>
            ))}
          </div>
        </SectionCard>
      );
    case "appels":
      return (
        <SectionCard title="Appels d'offres & marchés" icon={Sparkles} action={{ label: "Tout voir", href: "/appels-offres" }}>
          <div className="space-y-2">
            {TENDERS.slice(0, 3).map((t) => (
              <div key={t.id} className="flex items-center gap-3 rounded-xl border p-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{t.title}</p>
                  <p className="text-xs text-muted-foreground">{t.organization} · Échéance {t.deadline}</p>
                </div>
                <Badge variant="secondary">{t.type}</Badge>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    case "partenaires":
      return (
        <SectionCard title="Recommandations de partenaires (IA)" icon={Sparkles} action={{ label: "Réseau", href: "/reseau" }}>
          <div className="space-y-2">
            {AI_RECOMMENDATIONS.slice(0, 3).map((r) => (
              <div key={r.id} className="flex items-center gap-3 rounded-xl border p-3">
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><r.icon className="size-5" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{r.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{r.detail}</p>
                </div>
                <Badge variant="secondary">{r.match}% match</Badge>
                <Button size="sm" variant="outline" asChild><Link href="/reseau">Voir</Link></Button>
              </div>
            ))}
          </div>
        </SectionCard>
      );
    default:
      return null;
  }
}

export function DashboardProfile({
  meta,
  member,
}: {
  meta: ProfileDashboardMeta;
  member: Member;
}) {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        title={`${meta.label} · ${member.name}`}
        description={meta.tagline}
        icon={LayoutDashboard}
        action={
          <Button asChild className="bg-bena-gradient">
            <Link href={meta.primaryAction.href}><Plus className="mr-2 size-4" /> {meta.primaryAction.label}</Link>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-card p-4">
        <Avatar className="size-12">
          <AvatarFallback className={member.avatarColor}>{member.initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="font-semibold">{member.name}</p>
          <p className="text-xs text-muted-foreground">{member.type} · {member.activity}</p>
        </div>
        <div className="ml-auto flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin className="size-4" /> {member.region}</span>
          <span className="flex items-center gap-1"><Phone className="size-4" /> {member.phone}</span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {meta.stats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} note={s.note} icon={s.icon} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {meta.sections.map((section) => (
          <Section key={section} section={section} member={member} />
        ))}
      </div>
    </div>
  );
}
