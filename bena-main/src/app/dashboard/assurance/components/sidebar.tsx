"use client";

import {
  LayoutDashboard, ShieldCheck, FolderOpen, UserRound, MessageSquare, Bell, Package, Sparkles,
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Mon tableau de bord", href: "/dashboard/assurance", icon: LayoutDashboard },
  { label: "Mon profil", href: "/dashboard/assurance/profil", icon: UserRound },
  { label: "Messagerie", href: "/dashboard/assurance/messagerie", icon: MessageSquare },
  { label: "Notifications", href: "/dashboard/assurance/notifications", icon: Bell },
  { label: "Commandes", href: "/dashboard/assurance/commandes", icon: Package },
  { label: "Documents", href: "/dashboard/assurance/documents", icon: FolderOpen },
  { label: "Mes contrats", href: "/dashboard/assurance/contrats", icon: ShieldCheck },
  { label: "Mes dossiers", href: "/dashboard/assurance/dossiers", icon: FolderOpen },
  { label: "Assistant", href: "/dashboard/assurance/assistant", icon: Sparkles },
];

export function Sidebar() {
  return <SidebarShell title="Assurance" base="/dashboard/assurance" items={NAV} />;
}

export default Sidebar;
