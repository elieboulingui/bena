"use client";

import {
  LayoutDashboard, Megaphone, Users, UserRound, MessageSquare, Bell, Package, FolderOpen, Sparkles,
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Mon tableau de bord", href: "/dashboard/organisation-agricole", icon: LayoutDashboard },
  { label: "Mon profil", href: "/dashboard/organisation-agricole/profil", icon: UserRound },
  { label: "Messagerie", href: "/dashboard/organisation-agricole/messagerie", icon: MessageSquare },
  { label: "Notifications", href: "/dashboard/organisation-agricole/notifications", icon: Bell },
  { label: "Commandes", href: "/dashboard/organisation-agricole/commandes", icon: Package },
  { label: "Documents", href: "/dashboard/organisation-agricole/documents", icon: FolderOpen },
  { label: "Mes appels", href: "/dashboard/organisation-agricole/appels", icon: Megaphone },
  { label: "Mes partenaires", href: "/dashboard/organisation-agricole/partenaires", icon: Users },
  { label: "Assistant", href: "/dashboard/organisation-agricole/assistant", icon: Sparkles },
];

export function Sidebar() {
  return <SidebarShell title="Organisation agricole" base="/dashboard/organisation-agricole" items={NAV} />;
}

export default Sidebar;
