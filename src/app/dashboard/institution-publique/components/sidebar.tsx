"use client";

import {
  LayoutDashboard, Building2, HeartHandshake, UserRound, MessageSquare, Bell, Package, FolderOpen, Sparkles,
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Mon tableau de bord", href: "/dashboard/institution-publique", icon: LayoutDashboard },
  { label: "Mon profil", href: "/dashboard/institution-publique/profil", icon: UserRound },
  { label: "Messagerie", href: "/dashboard/institution-publique/messagerie", icon: MessageSquare },
  { label: "Notifications", href: "/dashboard/institution-publique/notifications", icon: Bell },
  { label: "Commandes", href: "/dashboard/institution-publique/commandes", icon: Package },
  { label: "Documents", href: "/dashboard/institution-publique/documents", icon: FolderOpen },
  { label: "Appels publics", href: "/dashboard/institution-publique/appels-publics", icon: Building2 },
  { label: "Accompagnement", href: "/dashboard/institution-publique/accompagnement", icon: HeartHandshake },
  { label: "Assistant", href: "/dashboard/institution-publique/assistant", icon: Sparkles },
];

export function Sidebar() {
  return <SidebarShell title="Institution publique" base="/dashboard/institution-publique" items={NAV} />;
}

export default Sidebar;
