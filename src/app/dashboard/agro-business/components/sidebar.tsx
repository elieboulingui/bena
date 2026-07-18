"use client";

import {
  LayoutDashboard, Store, Users, UserRound, MessageSquare, Bell, Package, FolderOpen, Sparkles,
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Mon tableau de bord", href: "/dashboard/agro-business", icon: LayoutDashboard },
  { label: "Mon profil", href: "/dashboard/agro-business/profil", icon: UserRound },
  { label: "Messagerie", href: "/dashboard/agro-business/messagerie", icon: MessageSquare },
  { label: "Notifications", href: "/dashboard/agro-business/notifications", icon: Bell },
  { label: "Commandes", href: "/dashboard/agro-business/commandes", icon: Package },
  { label: "Documents", href: "/dashboard/agro-business/documents", icon: FolderOpen },
  { label: "Mes offres", href: "/dashboard/agro-business/offres", icon: Store },
  { label: "Mes partenaires", href: "/dashboard/agro-business/partenaires", icon: Users },
  { label: "Assistant", href: "/dashboard/agro-business/assistant", icon: Sparkles },
];

export function Sidebar() {
  return <SidebarShell title="Agro-business" base="/dashboard/agro-business" items={NAV} />;
}

export default Sidebar;
