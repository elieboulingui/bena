import type { LucideIcon } from "lucide-react";
import {
  UserRound,
  Users,
  Store,
  Megaphone,
  MessageSquare,
  Bell,
  FolderOpen,
  Landmark,
  ShieldCheck,
  Truck,
  Briefcase,
  Sparkles,
  Settings,
  Wheat,
  Package,
  Building2,
} from "lucide-react";
import type { ProfileSlug } from "@/lib/dashboards";

export const PROFILE_TYPES: {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
}[] = [
  { id: "producteur", label: "Producteur", description: "Agriculteur indépendant ou exploitant", icon: Wheat },
  { id: "cooperative", label: "Coopérative", description: "Groupement de producteurs", icon: Users },
  { id: "organisation", label: "Organisation agricole", description: "ONG, fédération, union", icon: Users },
  { id: "agro-business", label: "Agro-business", description: "Transformation & industrie", icon: Briefcase },
  { id: "fournisseur", label: "Fournisseur", description: "Intrants, semences, équipements", icon: Store },
  { id: "transporteur", label: "Transporteur", description: "Logistique & fret", icon: Truck },
  { id: "assurance", label: "Assurance", description: "Couverture des risques", icon: ShieldCheck },
  { id: "banque", label: "Banque", description: "Financement & crédit", icon: Landmark },
  { id: "microfinance", label: "Microfinance", description: "Crédit de proximité", icon: Landmark },
  { id: "investisseur", label: "Investisseur", description: "Capital & fonds", icon: Landmark },
  { id: "etudiant", label: "Étudiant", description: "Étudiant / stagiaire", icon: UserRound },
  { id: "chercheur", label: "Chercheur", description: "Recherche agronomique", icon: Sparkles },
  { id: "institution-publique", label: "Institution publique", description: "État & collectivités", icon: Landmark },
  { id: "entreprise", label: "Entreprise", description: "Entreprise privée", icon: Building2 },
  { id: "ong", label: "ONG", description: "Organisation non gouvernementale", icon: Users },
  { id: "admin", label: "Administrateur", description: "Administrateur de la plateforme", icon: ShieldCheck }
];

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

export const ADMIN_NAV: NavItem = {
  label: "Administration",
  href: "/admin",
  icon: Settings,
};

export type ProfileSidebar = {
  title: string;
  items: NavItem[];
};

export const PROFILE_SIDEBARS: Record<ProfileSlug, ProfileSidebar> = {
  admin: {
    title: "Administration",
    items: [
      { label: "Tableau de bord", href: "/dashboard/admin", icon: Settings },
      { label: "Utilisateurs", href: "/dashboard/admin/utilisateurs", icon: Users },
      { label: "Validation", href: "/dashboard/admin/validation", icon: ShieldCheck },
    ],
  },
  producteur: {
    title: "Producteur",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/producteur/amadou", icon: Wheat },
      { label: "Mon profil", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Mes annonces", href: "/marketplace", icon: Store },
      { label: "Mes opportunités", href: "/appels-offres", icon: Megaphone },
      { label: "Mes messages", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Mes alertes", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Mes documents", href: "/documents", icon: FolderOpen },
      { label: "Banque & crédit", href: "/banque", icon: Landmark },
      { label: "Assurance récolte", href: "/assurance", icon: ShieldCheck },
      { label: "Transport & logistique", href: "/transport", icon: Truck },
      { label: "Mes commandes", href: "/dashboard/commandes", icon: Package },
    ],
  },
  cooperative: {
    title: "Coopérative",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/cooperative/coopespoir", icon: Users },
      { label: "Ma fiche coopérative", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Ventes collectives", href: "/marketplace", icon: Store },
      { label: "Appels d'offres", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Documents utiles", href: "/documents", icon: FolderOpen },
      { label: "Banque & crédit", href: "/banque", icon: Landmark },
      { label: "Assurance récolte", href: "/assurance", icon: ShieldCheck },
      { label: "Transport & logistique", href: "/transport", icon: Truck },
      { label: "Commandes reçues", href: "/dashboard/commandes", icon: Package },
    ],
  },
  "organisation-agricole": {
    title: "Organisation agricole",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/organisation-agricole/federationriz", icon: Users },
      { label: "Ma fiche organisation", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Appels & partenariats", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Ressources", href: "/documents", icon: FolderOpen },
      { label: "Banque & crédit", href: "/banque", icon: Landmark },
      { label: "Assurance récolte", href: "/assurance", icon: ShieldCheck },
      { label: "Transport & logistique", href: "/transport", icon: Truck },
    ],
  },
  "agro-business": {
    title: "Agro-business",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/agro-business/fatoukone", icon: Briefcase },
      { label: "Mon profil", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Mes offres", href: "/marketplace", icon: Store },
      { label: "Opportunités", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Documents", href: "/documents", icon: FolderOpen },
      { label: "Banque & crédit", href: "/banque", icon: Landmark },
      { label: "Assurance", href: "/assurance", icon: ShieldCheck },
      { label: "Transport & logistique", href: "/transport", icon: Truck },
      { label: "Commandes", href: "/dashboard/commandes", icon: Package },
      { label: "Emploi & recrutement", href: "/emploi", icon: Briefcase },
    ],
  },
  fournisseur: {
    title: "Fournisseur",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/fournisseur/agrifert", icon: Store },
      { label: "Ma fiche fournisseur", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Mes offres d'intrants", href: "/marketplace", icon: Store },
      { label: "Opportunités", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Documents", href: "/documents", icon: FolderOpen },
      { label: "Banque & crédit", href: "/banque", icon: Landmark },
      { label: "Transport & logistique", href: "/transport", icon: Truck },
      { label: "Commandes", href: "/dashboard/commandes", icon: Package },
    ],
  },
  transporteur: {
    title: "Transporteur",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/transporteur/transroute", icon: Truck },
      { label: "Ma fiche transporteur", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Opportunités", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Documents", href: "/documents", icon: FolderOpen },
      { label: "Mes courses", href: "/transport", icon: Truck },
      { label: "Banque & crédit", href: "/banque", icon: Landmark },
      { label: "Assurance flotte", href: "/assurance", icon: ShieldCheck },
    ],
  },
  assurance: {
    title: "Assurance",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/assurance/assuragri", icon: ShieldCheck },
      { label: "Ma fiche assureur", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Opportunités", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Documents", href: "/documents", icon: FolderOpen },
      { label: "Mes contrats", href: "/assurance", icon: ShieldCheck },
      { label: "Banque partenaire", href: "/banque", icon: Landmark },
    ],
  },
  banque: {
    title: "Banque",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/banque/banquedufaso", icon: Landmark },
      { label: "Ma fiche banque", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Opportunités", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Documents", href: "/documents", icon: FolderOpen },
      { label: "Espace banque", href: "/banque", icon: Landmark },
      { label: "Assurance partenaire", href: "/assurance", icon: ShieldCheck },
    ],
  },
  microfinance: {
    title: "Microfinance",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/microfinance/microcredi", icon: Landmark },
      { label: "Ma fiche institution", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Opportunités", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Documents", href: "/documents", icon: FolderOpen },
      { label: "Espace crédit", href: "/banque", icon: Landmark },
      { label: "Assurance partenaire", href: "/assurance", icon: ShieldCheck },
    ],
  },
  investisseur: {
    title: "Investisseur",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/investisseur/kapitalvert", icon: Landmark },
      { label: "Mon profil", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Opportunités & projet", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Documents", href: "/documents", icon: FolderOpen },
      { label: "Banque & financement", href: "/banque", icon: Landmark },
      { label: "Emploi & conseil", href: "/emploi", icon: Briefcase },
    ],
  },
  etudiant: {
    title: "Étudiant",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/etudiant/amaratraore", icon: UserRound },
      { label: "Mon profil", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Opportunités", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Ressources & cours", href: "/documents", icon: FolderOpen },
      { label: "Emploi & stages", href: "/emploi", icon: Briefcase },
      { label: "Banque & bourses", href: "/banque", icon: Landmark },
    ],
  },
  chercheur: {
    title: "Chercheur",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/chercheur/inoussa", icon: Sparkles },
      { label: "Mon profil", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Opportunités", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Publications & docs", href: "/documents", icon: FolderOpen },
      { label: "Emploi & recherche", href: "/emploi", icon: Briefcase },
      { label: "Banque & financement", href: "/banque", icon: Landmark },
    ],
  },
  "institution-publique": {
    title: "Institution publique",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/institution-publique/minagri", icon: Landmark },
      { label: "Ma fiche institution", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Appels d'offres", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Documents réglementaires", href: "/documents", icon: FolderOpen },
      { label: "Banque & financement", href: "/banque", icon: Landmark },
      { label: "Assurance", href: "/assurance", icon: ShieldCheck },
      { label: "Transport & logistique", href: "/transport", icon: Truck },
    ],
  },
  entreprise: {
    title: "Entreprise",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/entreprise/benagroup", icon: Building2 },
      { label: "Mon profil", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Appels & projets", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Documents", href: "/documents", icon: FolderOpen },
      { label: "Banque & financement", href: "/banque", icon: Landmark },
      { label: "Assurance", href: "/assurance", icon: ShieldCheck },
      { label: "Transport & logistique", href: "/transport", icon: Truck },
      { label: "Emploi & recrutement", href: "/emploi", icon: Briefcase },
    ],
  },
  ong: {
    title: "ONG",
    items: [
      { label: "Mon tableau de bord", href: "/dashboard/ong/terreverte", icon: Users },
      { label: "Ma fiche ONG", href: "/profil", icon: UserRound },
      { label: "Mon réseau", href: "/reseau", icon: Users },
      { label: "Marketplace", href: "/marketplace", icon: Store },
      { label: "Appels & projets", href: "/appels-offres", icon: Megaphone },
      { label: "Messagerie", href: "/messagerie", icon: MessageSquare, badge: "3" },
      { label: "Notifications", href: "/notifications", icon: Bell, badge: "5" },
      { label: "Ressources", href: "/documents", icon: FolderOpen },
      { label: "Banque & financement", href: "/banque", icon: Landmark },
      { label: "Assurance", href: "/assurance", icon: ShieldCheck },
      { label: "Emploi & bénévoles", href: "/emploi", icon: Briefcase },
    ],
  },
};

export const PROFILE_SIDEBAR_LIST = Object.entries(PROFILE_SIDEBARS).map(
  ([slug, sidebar]) => ({ slug: slug as ProfileSlug, ...sidebar })
);

export function resolveProfileSlug(pathname: string): ProfileSlug | null {
  const seg = pathname.split("/").filter(Boolean);
  if (seg[0] === "dashboard" && seg[1]) {
    const slug = seg[1] as ProfileSlug;
    if (PROFILE_SIDEBARS[slug]) return slug;
  }
  return null;
}
