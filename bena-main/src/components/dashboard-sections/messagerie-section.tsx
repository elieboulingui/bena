"use client";

import Link from "next/link";
import { MessageSquare, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CONVERSATIONS } from "@/lib/mock-data";
import { dashboardPath } from "@/lib/dashboards";

export function MessagerieSection({
  base,
  limit = 5,
}: {
  base: string;
  limit?: number;
}) {
  const items = CONVERSATIONS.slice(0, limit);
  const totalUnread = CONVERSATIONS.reduce((acc, c) => acc + (c.unread ?? 0), 0);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2 text-base">
          <MessageSquare className="size-5 text-primary" />
          Messagerie
          {totalUnread > 0 && (
            <span className="grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground">
              {totalUnread}
            </span>
          )}
        </CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href={dashboardPath(base, "messagerie")}>
            Ouvrir <ArrowRight className="ml-1 size-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {items.map((c) => (
            <div
              key={c.id}
              className="flex items-center gap-3 rounded-xl border p-3"
            >
              <div className="relative">
                <Avatar className="size-10">
                  <AvatarFallback className={c.avatarColor}>{c.initials}</AvatarFallback>
                </Avatar>
                {c.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-background bg-emerald-500" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{c.name}</p>
                <p className="truncate text-xs text-muted-foreground">{c.last}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-xs text-muted-foreground">{c.time}</span>
                {c.unread > 0 && (
                  <span className="grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground">
                    {c.unread}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
