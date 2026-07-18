"use client";

import {
  LayoutDashboard, FolderOpen, Users, ShoppingCart, Banknote, FileText,
  MessagesSquare, Bell, User, Sparkles
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Accueil", href: "/dashboard/banque", icon: LayoutDashboard },
  { label: "Crédits", href: "/dashboard/banque/credit", icon: Banknote },
  { label: "Dossiers", href: "/dashboard/banque/dossiers", icon: FolderOpen },
  { label: "Clients", href: "/dashboard/banque/clients", icon: Users },
  { label: "Commandes", href: "/dashboard/banque/commandes", icon: ShoppingCart },
  { label: "Documents", href: "/dashboard/banque/documents", icon: FileText },
  { label: "Messagerie", href: "/dashboard/banque/messagerie", icon: MessagesSquare },
  { label: "Notifications", href: "/dashboard/banque/notifications", icon: Bell },
  { label: "Assistant", href: "/dashboard/banque/assistant", icon: Sparkles },
  { label: "Profil", href: "/dashboard/banque/profil", icon: User },
];

export function SidebarBanque() {
  return <SidebarShell title="Banque" base="/dashboard/banque" items={NAV} />;
}

export default SidebarBanque;
