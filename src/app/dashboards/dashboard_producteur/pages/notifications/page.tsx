"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, MessageSquare, Store, Users, BadgeCheck, Landmark, CheckCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { NOTIFICATIONS } from "@/lib/mock-data";

const ICONS = {
  message: MessageSquare,
  offre: Store,
  partenaire: Users,
  validation: BadgeCheck,
  financement: Landmark,
};

export default function NotificationsPage() {
  const [items, setItems] = useState(NOTIFICATIONS);

  const markAll = () => setItems((s) => s.map((n) => ({ ...n, read: true })));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Notifications"
        description="Restez informé des opportunités et messages en temps réel."
        icon={Bell}
        action={<Button variant="outline" size="sm" onClick={markAll}><CheckCheck className="mr-2 size-4" /> Tout marquer lu</Button>}
      />

      <div className="space-y-3">
        {items.map((n) => {
          const Icon = ICONS[n.type];
          return (
            <Card key={n.id} className={cn("bena-card-hover", !n.read && "border-primary/40 bg-primary/5")}>
              <CardContent className="flex items-center gap-4 p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="size-5" /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{n.title}</p>
                  <p className="truncate text-sm text-muted-foreground">{n.description}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{n.time}</p>
                </div>
                {!n.read ? (
                  <span className="size-2 shrink-0 rounded-full bg-primary" />
                ) : (
                  <Link href="/reseau" className="text-xs text-primary hover:underline">Voir</Link>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
