"use client";

import {
  LayoutDashboard, Boxes, ShoppingCart, FileText, MessagesSquare,
  Bell, Sprout, Users, User, Sparkles
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Accueil", href: "/dashboard/fournisseur", icon: LayoutDashboard },
  { label: "Produits", href: "/dashboard/fournisseur/produits", icon: Boxes },
  { label: "Offres d'intrants", href: "/dashboard/fournisseur/offres-intrants", icon: Sprout },
  { label: "Commandes", href: "/dashboard/fournisseur/commandes", icon: ShoppingCart },
  { label: "Documents", href: "/dashboard/fournisseur/documents", icon: FileText },
  { label: "Messagerie", href: "/dashboard/fournisseur/messagerie", icon: MessagesSquare },
  { label: "Notifications", href: "/dashboard/fournisseur/notifications", icon: Bell },
  { label: "Partenaires", href: "/dashboard/fournisseur/partenaires", icon: Users },
  { label: "Assistant", href: "/dashboard/fournisseur/assistant", icon: Sparkles },
  { label: "Profil", href: "/dashboard/fournisseur/profil", icon: User },
];

export function SidebarFournisseur() {
  return <SidebarShell title="Fournisseur" base="/dashboard/fournisseur" items={NAV} />;
}

export default SidebarFournisseur;
