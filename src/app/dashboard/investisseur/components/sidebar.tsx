"use client";

import {
  LayoutDashboard, Briefcase, Wallet, ShoppingCart, FileText,
  PiggyBank, MessagesSquare, Bell, Users, User, Sparkles
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Accueil", href: "/dashboard/investisseur", icon: LayoutDashboard },
  { label: "Projets", href: "/dashboard/investisseur/projets", icon: Briefcase },
  { label: "Portefeuille", href: "/dashboard/investisseur/portefeuille", icon: Wallet },
  { label: "Investissements", href: "/dashboard/investisseur/investissements", icon: PiggyBank },
  { label: "Commandes", href: "/dashboard/investisseur/commandes", icon: ShoppingCart },
  { label: "Documents", href: "/dashboard/investisseur/documents", icon: FileText },
  { label: "Messagerie", href: "/dashboard/investisseur/messagerie", icon: MessagesSquare },
  { label: "Notifications", href: "/dashboard/investisseur/notifications", icon: Bell },
  { label: "Partenaires", href: "/dashboard/investisseur/partenaires", icon: Users },
  { label: "Assistant", href: "/dashboard/investisseur/assistant", icon: Sparkles },
  { label: "Profil", href: "/dashboard/investisseur/profil", icon: User },
];

export function SidebarInvestisseur() {
  return <SidebarShell title="Investisseur" base="/dashboard/investisseur" items={NAV} />;
}

export default SidebarInvestisseur;
