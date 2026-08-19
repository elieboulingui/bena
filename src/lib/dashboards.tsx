import {
  Wheat,
  Store,
  Users,
  Truck,
  Landmark,
  ShieldCheck,
  Briefcase,
  Sparkles,
  Leaf,
  Bell,
  TrendingUp,
  GraduationCap,
  Building2,
  FlaskConical,
  HeartHandshake,
  Coins,
  Flag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ProfileType } from "@/lib/mock-data";

export type ProfileSlug =
  | "producteur"
  | "cooperative"
  | "organisation-agricole"
  | "agro-business"
  | "fournisseur"
  | "transporteur"
  | "assurance"
  | "banque"
  | "microfinance"
  | "investisseur"
  | "etudiant"
  | "chercheur"
  | "institution-publique"
  | "entreprise"
  | "ong"
  | "admin";

export type DashboardSectionKey =
  | "annonces"
  | "offres"
  | "credit"
  | "flotte"
  | "contrats"
  | "dossiers"
  | "investissements"
  | "candidatures"
  | "recherche"
  | "accompagnement"
  | "appels"
  | "partenaires";

export type ProfileDashboardMeta = {
  slug: ProfileSlug;
  label: string;
  profileType: ProfileType;
  memberSlug: string;
  tagline: string;
  primaryAction: { label: string; href: string };
  stats: { label: string; value: string; note: string; icon: LucideIcon }[];
  sections: DashboardSectionKey[];
};

export const PROFILE_DASHBOARDS: Record<ProfileSlug, ProfileDashboardMeta> = {
  producteur: {
    slug: "producteur",
    label: "Producteur",
    profileType: "Producteur",
    memberSlug: "amadou",
    tagline: "Vendez vos récoltes, trouvez des acheteurs et suivez vos partenaires.",
    primaryAction: { label: "Publier une annonce", href: "/marketplace" },
    stats: [
      { label: "Mes annonces", value: "6", note: "+2 cette semaine", icon: Store },
      { label: "Acheteurs", value: "18", note: "7 nouveaux", icon: Users },
      { label: "Messages", value: "12", note: "3 non lus", icon: Bell },
      { label: "Opportunités", value: "24", note: "4 match IA", icon: TrendingUp },
    ],
    sections: ["annonces", "partenaires"],
  },
  cooperative: {
    slug: "cooperative",
    label: "Coopérative",
    profileType: "Coopérative",
    memberSlug: "coopespoir",
    tagline: "Organisez les ventes collectives et la mise en marché de vos membres.",
    primaryAction: { label: "Publier une annonce", href: "/marketplace" },
    stats: [
      { label: "Membres", value: "240", note: "+12 ce mois", icon: Users },
      { label: "Annonces", value: "9", note: "+3 cette semaine", icon: Store },
      { label: "Volumes vendus", value: "86 t", note: "+14 t", icon: Wheat },
      { label: "Opportunités", value: "31", note: "6 match IA", icon: TrendingUp },
    ],
    sections: ["annonces", "partenaires"],
  },
  "organisation-agricole": {
    slug: "organisation-agricole",
    label: "Organisation agricole",
    profileType: "Organisation agricole",
    memberSlug: "federationriz",
    tagline: "Fédérez les producteurs et portez la voix de la filière.",
    primaryAction: { label: "Voir les appels", href: "/appels-offres" },
    stats: [
      { label: "Adhérents", value: "1 320", note: "+40 ce mois", icon: Users },
      { label: "Appels", value: "4", note: "2 ouverts", icon: Bell },
      { label: "Récoltes suivies", value: "210 t", note: "+12 t", icon: Wheat },
      { label: "Partenaires", value: "18", note: "3 nouveaux", icon: TrendingUp },
    ],
    sections: ["appels", "partenaires"],
  },
  "agro-business": {
    slug: "agro-business",
    label: "Agro-business",
    profileType: "Agro-business",
    memberSlug: "fatoukone",
    tagline: "Transformez, commercialisez et élargissez votre réseau d'approvisionnement.",
    primaryAction: { label: "Publier une offre", href: "/marketplace" },
    stats: [
      { label: "Mes offres", value: "9", note: "+3 cette semaine", icon: Store },
      { label: "Commandes", value: "14", note: "5 en attente", icon: Briefcase },
      { label: "Messages", value: "21", note: "6 non lus", icon: Bell },
      { label: "Demandes", value: "11", note: "3 match IA", icon: TrendingUp },
    ],
    sections: ["offres", "partenaires"],
  },
  fournisseur: {
    slug: "fournisseur",
    label: "Fournisseur",
    profileType: "Fournisseur",
    memberSlug: "agrifert",
    tagline: "Diffusez vos intrants, semences et équipements à tous les producteurs.",
    primaryAction: { label: "Publier une offre", href: "/marketplace" },
    stats: [
      { label: "Mes offres", value: "9", note: "+3 cette semaine", icon: Store },
      { label: "Commandes", value: "14", note: "5 en attente", icon: Briefcase },
      { label: "Stock produits", value: "3 200", note: "12 références", icon: Leaf },
      { label: "Demandes", value: "11", note: "3 match IA", icon: TrendingUp },
    ],
    sections: ["offres", "partenaires"],
  },
  transporteur: {
    slug: "transporteur",
    label: "Transporteur",
    profileType: "Transporteur",
    memberSlug: "transroute",
    tagline: "Proposez vos capacités de transport et répondez aux demandes.",
    primaryAction: { label: "Voir les demandes", href: "/transport" },
    stats: [
      { label: "Véhicules", value: "8", note: "6 disponibles", icon: Truck },
      { label: "Courses", value: "12", note: "4 en cours", icon: Briefcase },
      { label: "Messages", value: "9", note: "1 non lu", icon: Bell },
      { label: "Demandes", value: "16", note: "6 match IA", icon: TrendingUp },
    ],
    sections: ["flotte", "partenaires"],
  },
  assurance: {
    slug: "assurance",
    label: "Assurance",
    profileType: "Assurance",
    memberSlug: "assuragri",
    tagline: "Couvrez les récoltes et équipements de l'écosystème agricole.",
    primaryAction: { label: "Gérer les contrats", href: "/assurance" },
    stats: [
      { label: "Contrats", value: "33", note: "+4 cette semaine", icon: ShieldCheck },
      { label: "Sinistres", value: "5", note: "2 ouverts", icon: Briefcase },
      { label: "Messages", value: "11", note: "2 non lus", icon: Bell },
      { label: "Risques IA", value: "7", note: "3 alertes", icon: TrendingUp },
    ],
    sections: ["contrats", "dossiers"],
  },
  banque: {
    slug: "banque",
    label: "Banque",
    profileType: "Banque",
    memberSlug: "banquedufaso",
    tagline: "Instruisez les demandes de financement et proposez vos offres.",
    primaryAction: { label: "Voir les demandes", href: "/banque" },
    stats: [
      { label: "Demandes reçues", value: "27", note: "8 à instruire", icon: Landmark },
      { label: "Dossiers actifs", value: "15", note: "3 validés", icon: Briefcase },
      { label: "Messages", value: "19", note: "4 non lus", icon: Bell },
      { label: "Financements IA", value: "9", note: "5 match", icon: Coins },
    ],
    sections: ["credit", "dossiers"],
  },
  microfinance: {
    slug: "microfinance",
    label: "Microfinance",
    profileType: "Microfinance",
    memberSlug: "microcredi",
    tagline: "Accompagnez les petits producteurs avec du crédit de proximité.",
    primaryAction: { label: "Voir les demandes", href: "/banque" },
    stats: [
      { label: "Crédits actifs", value: "64", note: "12 en cours", icon: Landmark },
      { label: "Demandes", value: "9", note: "4 à instruire", icon: Briefcase },
      { label: "Messages", value: "7", note: "1 non lu", icon: Bell },
      { label: "Réalisations", value: "120 M", note: "+8 M", icon: Coins },
    ],
    sections: ["credit", "dossiers"],
  },
  investisseur: {
    slug: "investisseur",
    label: "Investisseur",
    profileType: "Investisseur",
    memberSlug: "kapitalvert",
    tagline: "Identifiez les meilleures opportunités de la filière agricole.",
    primaryAction: { label: "Voir les opportunités", href: "/appels-offres" },
    stats: [
      { label: "Projets suivis", value: "22", note: "5 nouveaux", icon: TrendingUp },
      { label: "Tickets actifs", value: "7", note: "3 en closing", icon: Coins },
      { label: "Rencontres", value: "14", note: "4 planifiées", icon: Users },
      { label: "ROI moyen", value: "11 %", note: "stable", icon: Sparkles },
    ],
    sections: ["investissements", "partenaires"],
  },
  etudiant: {
    slug: "etudiant",
    label: "Étudiant",
    profileType: "Étudiant",
    memberSlug: "amaratraore",
    tagline: "Accédez aux ressources, offres et à la communauté de recherche.",
    primaryAction: { label: "Voir les offres", href: "/emploi" },
    stats: [
      { label: "Candidatures", value: "3", note: "1 en cours", icon: Briefcase },
      { label: "Documents", value: "48", note: "12 favoris", icon: Leaf },
      { label: "Messages", value: "7", note: "0 non lu", icon: Bell },
      { label: "Offres", value: "19", note: "2 match IA", icon: TrendingUp },
    ],
    sections: ["candidatures", "recherche"],
  },
  chercheur: {
    slug: "chercheur",
    label: "Chercheur",
    profileType: "Chercheur",
    memberSlug: "inoussa",
    tagline: "Partagez vos travaux et échangez avec le terrain.",
    primaryAction: { label: "Voir les offres", href: "/emploi" },
    stats: [
      { label: "Publications", value: "14", note: "2 en relecture", icon: FlaskConical },
      { label: "Essais terrain", value: "6", note: "3 en cours", icon: Leaf },
      { label: "Messages", value: "9", note: "0 non lu", icon: Bell },
      { label: "Offres", value: "19", note: "2 match IA", icon: TrendingUp },
    ],
    sections: ["recherche", "candidatures"],
  },
  "institution-publique": {
    slug: "institution-publique",
    label: "Institution publique",
    profileType: "Institution publique" as ProfileType,
    memberSlug: "minagri",
    tagline: "Pilotez les politiques publiques et suivez les indicateurs de la filière.",
    primaryAction: { label: "Voir les indicateurs", href: "/dashboard/institution-publique" },
    stats: [
      { label: "Projets", value: "8", note: "3 en cours", icon: Building2 },
      { label: "Partenaires", value: "24", note: "5 nouveaux", icon: Users },
      { label: "Messages", value: "14", note: "2 non lus", icon: Bell },
      { label: "Rapports", value: "12", note: "2 à valider", icon: Flag },
    ],
    sections: ["accompagnement", "partenaires"],
  },
  entreprise: {
    slug: "entreprise",
    label: "Entreprise",
    profileType: "Entreprise" as ProfileType,
    memberSlug: "benagroup",
    tagline: "Pilotez les appels, accompagnez les acteurs et suivez l'impact.",
    primaryAction: { label: "Publier un appel", href: "/appels-offres" },
    stats: [
      { label: "Appels publiés", value: "4", note: "2 ouverts", icon: Building2 },
      { label: "Bénéficiaires", value: "210", note: "+15 cette semaine", icon: Users },
      { label: "Messages", value: "16", note: "3 non lus", icon: Bell },
      { label: "Projets IA", value: "6", note: "3 match", icon: Sparkles },
    ],
    sections: ["appels", "accompagnement"],
  },
  ong: {
    slug: "ong",
    label: "ONG",
    profileType: "ONG",
    memberSlug: "terreverte",
    tagline: "Soutenez le développement rural et l'accompagnement de proximité.",
    primaryAction: { label: "Voir les appels", href: "/appels-offres" },
    stats: [
      { label: "Projets", value: "11", note: "3 en cours", icon: HeartHandshake },
      { label: "Bénéficiaires", value: "480", note: "+30 ce mois", icon: Users },
      { label: "Partenaires", value: "26", note: "5 nouveaux", icon: TrendingUp },
      { label: "Messages", value: "13", note: "2 non lus", icon: Bell },
    ],
    sections: ["accompagnement", "partenaires"],
  },
  admin: {
    slug: "admin",
    label: "Administration",
    profileType: "Administration" as ProfileType,
    memberSlug: "admin",
    tagline: "Validez les comptes, modérez la plateforme et pilotez l'activité nationale.",
    primaryAction: { label: "Voir les signalements", href: "/dashboard/admin" },
    stats: [
      { label: "Utilisateurs", value: "12 480", note: "+8,2 %", icon: Users },
      { label: "Annonces actives", value: "3 215", note: "+124", icon: Bell },
      { label: "En attente", value: "3", note: "à valider", icon: ShieldCheck },
      { label: "Signalements", value: "2", note: "ouverts", icon: Flag },
    ],
    sections: ["partenaires"],
  },
};

export const PROFILE_SLUG_LIST = Object.keys(PROFILE_DASHBOARDS) as ProfileSlug[];

export function getDashboardBySlug(slug: string): ProfileDashboardMeta | undefined {
  return (PROFILE_DASHBOARDS as Record<string, ProfileDashboardMeta>)[slug];
}

export function dashboardPath(base: string, path = ""): string {
  const cleanBase = base.replace(/\/+$/, "");
  const cleanPath = path.replace(/^\/+/, "");
  return cleanPath ? `${cleanBase}/${cleanPath}` : cleanBase;
}
