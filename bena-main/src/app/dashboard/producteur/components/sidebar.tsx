"use client";

import {
  LayoutDashboard, LineChart, Leaf, Store, Megaphone, ShoppingCart,
  FileText, MessagesSquare, Bell, Users, User, Sparkles
} from "lucide-react";
import { SidebarShell, type SidebarNavItem } from "@/components/layout/sidebar-shell";

const NAV: SidebarNavItem[] = [
  { label: "Accueil", href: "/dashboard/producteur", icon: LayoutDashboard },
  { label: "Prix du marché", href: "/dashboard/producteur/marche", icon: LineChart },
  { label: "Mes cultures", href: "/dashboard/producteur/mes-cultures", icon: Leaf },
  { label: "Mettre en vente", href: "/dashboard/producteur/vente", icon: Store },
  { label: "Annonces", href: "/dashboard/producteur/annonces", icon: Megaphone },
  { label: "Commandes", href: "/dashboard/producteur/commandes", icon: ShoppingCart },
  { label: "Documents", href: "/dashboard/producteur/documents", icon: FileText },
  { label: "Messagerie", href: "/dashboard/producteur/messagerie", icon: MessagesSquare },
  { label: "Notifications", href: "/dashboard/producteur/notifications", icon: Bell },
  { label: "Partenaires", href: "/dashboard/producteur/partenaires", icon: Users },
  { label: "Assistant", href: "/dashboard/producteur/assistant", icon: Sparkles },
  { label: "Profil", href: "/dashboard/producteur/profil", icon: User },
];

export function SidebarProducteur() {
  return <SidebarShell title="Producteur" base="/dashboard/producteur" items={NAV} />;
}

export default SidebarProducteur;
