"use client";

import {
  LayoutDashboard, Route, Receipt, ShoppingCart, FileText,
  MessagesSquare, Bell, Users, User, Sparkles
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Accueil", href: "/dashboard/transporteur", icon: LayoutDashboard },
  { label: "Tournées", href: "/dashboard/transporteur/tournees", icon: Route },
  { label: "Facturation", href: "/dashboard/transporteur/facturation", icon: Receipt },
  { label: "Commandes", href: "/dashboard/transporteur/commandes", icon: ShoppingCart },
  { label: "Documents", href: "/dashboard/transporteur/documents", icon: FileText },
  { label: "Messagerie", href: "/dashboard/transporteur/messagerie", icon: MessagesSquare },
  { label: "Notifications", href: "/dashboard/transporteur/notifications", icon: Bell },
  { label: "Partenaires", href: "/dashboard/transporteur/partenaires", icon: Users },
  { label: "Assistant", href: "/dashboard/transporteur/assistant", icon: Sparkles },
  { label: "Profil", href: "/dashboard/transporteur/profil", icon: User },
];

export function SidebarTransporteur() {
  return <SidebarShell title="Transporteur" base="/dashboard/transporteur" items={NAV} />;
}

export default SidebarTransporteur;
