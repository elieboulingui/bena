"use client";

import {
  LayoutDashboard, Users, BadgeCheck, Sparkles,
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Vue globale", href: "/dashboard/admin", icon: LayoutDashboard },
  { label: "Utilisateurs", href: "/dashboard/admin/utilisateurs", icon: Users },
  { label: "Validation", href: "/dashboard/admin/validation", icon: BadgeCheck },
  { label: "Assistant", href: "/dashboard/admin/assistant", icon: Sparkles },
];

export function SidebarAdmin() {
  return <SidebarShell title="Administration" base="/dashboard/admin" items={NAV} />;
}

export default SidebarAdmin;
