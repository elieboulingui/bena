"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { LucideIcon } from "lucide-react";

export function DashSection({
  title,
  icon: Icon,
  action,
  children,
}: {
  title: string;
  icon: LucideIcon;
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

export function RowItem({
  icon: Icon,
  title,
  subtitle,
  badge,
  href,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  badge?: string;
  href?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border p-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="size-5" /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{title}</p>
        <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
      </div>
      {badge && <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium">{badge}</span>}
      {href && (
        <Button size="sm" variant="outline" asChild><Link href={href}>Voir</Link></Button>
      )}
    </div>
  );
}
