"use client";

import {
  LayoutDashboard, Users, BarChart3, Sparkles
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Projets ONG", href: "/dashboard/ong", icon: LayoutDashboard },
  { label: "Bénéficiaires", href: "/dashboard/ong/beneficiaires", icon: Users },
  { label: "Reporting", href: "/dashboard/ong/reporting", icon: BarChart3 },
  { label: "Assistant", href: "/dashboard/ong/assistant", icon: Sparkles },
];

export function SidebarOng() {
  return <SidebarShell title="ONG" base="/dashboard/ong" items={NAV} />;
}

export default SidebarOng;
