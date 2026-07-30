"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, type LucideIcon } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { NOTIFICATIONS } from "@/lib/mock-data";
import { BenaLogo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

export type SidebarNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

type SidebarShellProps = {
  title: string;
  base: string;
  items: SidebarNavItem[];
};

function NavLink({ item, active }: { item: SidebarNavItem; active: boolean }) {
  return (
    <Link
      href={item.href}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
        active
          ? "bg-primary/10 text-primary"
          : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
      )}
    >
      {active && (
        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary" />
      )}
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors",
          active
            ? "bg-primary text-primary-foreground"
            : "bg-sidebar-accent/50 text-sidebar-accent-foreground/80 group-hover:bg-sidebar-accent",
        )}
      >
        <item.icon className="size-4" />
      </span>
      <span className="truncate">{item.label}</span>
      {item.badge && (
        <span className="ml-auto flex size-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-xs font-semibold text-white">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export function SidebarShell({ title, items }: SidebarShellProps) {
  const { logout } = useAuth();
  const pathname = usePathname();
  const unread = NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="flex h-16 items-center border-b border-sidebar-border/70 px-5">
        <BenaLogo />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto pr-1">
          <p className="px-3 pb-1 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </p>
          {items.map((item) => {
            const isNotifications = item.href.endsWith("/notifications");
            const badge =
              unread > 0 && isNotifications ? String(unread) : item.badge;
            return (
              <NavLink
                key={item.href}
                item={{ ...item, badge }}
                active={pathname === item.href}
              />
            );
          })}
        </nav>

        <button
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-destructive/25 px-3 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10"
        >
          <LogOut className="size-4 shrink-0" />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
