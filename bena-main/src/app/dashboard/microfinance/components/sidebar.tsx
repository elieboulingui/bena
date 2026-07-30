"use client";

import {
  LayoutDashboard, Users, RotateCcw, ShoppingCart, HandCoins,
  FileText, FolderOpen, MessagesSquare, Bell, User, Sparkles
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Accueil", href: "/dashboard/microfinance", icon: LayoutDashboard },
  { label: "Tontines", href: "/dashboard/microfinance/tontines", icon: Users },
  { label: "Remboursements", href: "/dashboard/microfinance/remboursements", icon: RotateCcw },
  { label: "Crédit de proximité", href: "/dashboard/microfinance/credit-proximite", icon: HandCoins },
  { label: "Dossiers", href: "/dashboard/microfinance/dossiers", icon: FolderOpen },
  { label: "Commandes", href: "/dashboard/microfinance/commandes", icon: ShoppingCart },
  { label: "Documents", href: "/dashboard/microfinance/documents", icon: FileText },
  { label: "Messagerie", href: "/dashboard/microfinance/messagerie", icon: MessagesSquare },
  { label: "Notifications", href: "/dashboard/microfinance/notifications", icon: Bell },
  { label: "Assistant", href: "/dashboard/microfinance/assistant", icon: Sparkles },
  { label: "Profil", href: "/dashboard/microfinance/profil", icon: User },
];

export function SidebarMicrofinance() {
  return <SidebarShell title="Microfinance" base="/dashboard/microfinance" items={NAV} />;
}

export default SidebarMicrofinance;
