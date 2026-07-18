"use client";

import Link from "next/link";
import { MapPin, Phone, Plus, LayoutDashboard } from "lucide-react";
import { PageHeader, StatCard } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Member } from "@/lib/mock-data";
import type { LucideIcon } from "lucide-react";

export type DashStat = { label: string; value: string; note: string; icon: LucideIcon };

export function DashboardShell({
  title,
  description,
  primaryAction,
  member,
  stats,
  children,
}: {
  title: string;
  description: string;
  primaryAction: { label: string; href: string };
  member: Member;
  stats: DashStat[];
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        title={title}
        description={description}
        icon={LayoutDashboard}
        action={
          <Button asChild className="bg-bena-gradient">
            <Link href={primaryAction.href}><Plus className="mr-2 size-4" /> {primaryAction.label}</Link>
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
        {stats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} note={s.note} icon={s.icon} />
        ))}
      </div>

      {children}
    </div>
  );
}
