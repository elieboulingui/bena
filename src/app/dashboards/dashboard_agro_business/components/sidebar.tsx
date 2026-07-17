"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogOut,
  Bell,
  Briefcase,
  FolderOpen,
  Landmark,
  Megaphone,
  MessageSquare,
  Package,
  ShieldCheck,
  Store,
  Truck,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { BenaLogo } from "@/components/brand/logo";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

type NavItem = { label: string; href: string; icon: LucideIcon; badge?: string };

const BASE = "/dashboards/dashboard_agro_business";

const NAV: NavItem[] = [
  { label: "Mon tableau de bord", href: "/dashboards/dashboard_agro_business", icon: Briefcase },
  { label: "Mon profil", href: "/profil", icon: UserRound },
  { label: "Mon réseau", href: "/reseau", icon: Users },
  { label: "Mes offres", href: "/marketplace", icon: Store },
  { label: "Opportunités", href: "/appels-offres", icon: Megaphone },
  { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
  { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
  { label: "Documents", href: "/documents", icon: FolderOpen },
  { label: "Banque & crédit", href: "/banque", icon: Landmark },
  { label: "Assurance", href: "/assurance", icon: ShieldCheck },
  { label: "Transport & logistique", href: "/transport", icon: Truck },
  { label: "Commandes", href: "/dashboard/commandes", icon: Package },
  { label: "Emploi & recrutement", href: "/emploi", icon: Briefcase },
];

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  return (
    <Link
      href={item.href}
      className={cn(
        "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      )}
    >
      <item.icon className="size-5 shrink-0" />
      <span className="truncate">{item.label}</span>
      {item.badge && (
        <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export function Sidebar() {
  const { logout } = useAuth();
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r bg-sidebar lg:block">
      <div className="flex h-full flex-col gap-1 p-3">
        <Link href={BASE} className="mb-2 flex h-12 items-center px-1">
          <BenaLogo />
        </Link>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
          <p className="px-3 pb-1 pt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Agro-business
          </p>
          {NAV.map((item) => (
            <NavLink key={item.href} item={item} active={pathname === item.href} />
          ))}
        </nav>

        <button
          onClick={logout}
          className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
        >
          <LogOut className="size-5 shrink-0" />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
