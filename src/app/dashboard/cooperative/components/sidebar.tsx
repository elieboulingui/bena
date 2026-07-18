"use client";

import {
  Users, LayoutDashboard, Store, Megaphone, ShoppingCart, FileText,
  MessagesSquare, Bell, User, Sparkles
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Accueil", href: "/dashboard/cooperative", icon: LayoutDashboard },
  { label: "Membres", href: "/dashboard/cooperative/membres", icon: Users },
  { label: "Ventes groupées", href: "/dashboard/cooperative/ventes-groupees", icon: Store },
  { label: "Annonces collectives", href: "/dashboard/cooperative/annonces-collectives", icon: Megaphone },
  { label: "Commandes", href: "/dashboard/cooperative/commandes", icon: ShoppingCart },
  { label: "Documents", href: "/dashboard/cooperative/documents", icon: FileText },
  { label: "Messagerie", href: "/dashboard/cooperative/messagerie", icon: MessagesSquare },
  { label: "Notifications", href: "/dashboard/cooperative/notifications", icon: Bell },
  { label: "Partenaires", href: "/dashboard/cooperative/partenaires", icon: Users },
  { label: "Assistant", href: "/dashboard/cooperative/assistant", icon: Sparkles },
  { label: "Profil", href: "/dashboard/cooperative/profil", icon: User },
];

export function SidebarCooperative() {
  return <SidebarShell title="Coopérative" base="/dashboard/cooperative" items={NAV} />;
}

export default SidebarCooperative;
