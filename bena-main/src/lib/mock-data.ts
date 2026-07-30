import {
  Wheat,
  Store,
  Truck,
  Landmark,
  ShieldCheck,
  Users,
  Briefcase,
  Sparkles,
  Leaf,
  Bell,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ReactNode } from "react";
import { StaticImageData } from "next/image";

export type Member = {
  id: string;
  slug: string;
  name: string;
  type: string;
  activity: string;
  region: string;
  address: string;
  phone: string;
  avatarColor: string;
  initials: string;
  online?: boolean;
  verified?: boolean;
};

export const MEMBERS: Member[] = [
  {
    id: "m1",
    slug: "coopespoir",
    name: "Coopérative Espoir",
    type: "Coopérative",
    activity: "Maïs, soja, arachide",
    region: "Plateau Central",
    address: "Marché agricole de Ziniaré, Plateau Central",
    phone: "70 11 22 33",
    avatarColor: "bg-emerald-600",
    initials: "CE",
    online: true,
    verified: true,
  },
  {
    id: "m2",
    slug: "amadou",
    name: "Amadou Traoré",
    type: "Producteur",
    activity: "Maraîchage",
    region: "Ouagadougou",
    address: "Zone maraîchère de Ouaga 2000, Ouagadougou",
    phone: "70 44 55 66",
    avatarColor: "bg-amber-600",
    initials: "AT",
    online: true,
  },
  {
    id: "m3",
    slug: "agrifert",
    name: "AgriFert SA",
    type: "Fournisseur",
    activity: "Engrais & intrants",
    region: "Bobo-Dioulasso",
    address: "Avenue de la Révolution, Bobo-Dioulasso",
    phone: "70 77 88 99",
    avatarColor: "bg-sky-600",
    initials: "AF",
    verified: true,
  },
  {
    id: "m4",
    slug: "banquedufaso",
    name: "Banque du Faso",
    type: "Banque",
    activity: "Crédit agricole",
    region: "National",
    address: "Siège national, Ouagadougou",
    phone: "70 00 11 22",
    avatarColor: "bg-indigo-600",
    initials: "BF",
    verified: true,
  },
  {
    id: "m5",
    slug: "transroute",
    name: "TransRoute Plus",
    type: "Transporteur",
    activity: "Fret & logistique",
    region: "Ouagadougou",
    address: "Gare de frêt de Ouagadougou",
    phone: "70 33 44 55",
    avatarColor: "bg-rose-600",
    initials: "TR",
    online: true,
  },
  {
    id: "m6",
    slug: "assuragri",
    name: "AssurAgri",
    type: "Assurance",
    activity: "Couverture récolte",
    region: "National",
    address: "Siège national, Ouagadougou",
    phone: "70 66 77 88",
    avatarColor: "bg-teal-600",
    initials: "AA",
    verified: true,
  },
  {
    id: "m7",
    slug: "federationriz",
    name: "Fédération Riz",
    type: "Organisation agricole",
    activity: "Riziculture",
    region: "Commune de Bama",
    address: "Siège de la Fédération, Bama",
    phone: "70 99 00 11",
    avatarColor: "bg-lime-600",
    initials: "FR",
  },
  {
    id: "m8",
    slug: "fatoukone",
    name: "Fatou Koné",
    type: "Agro-business",
    activity: "Transformation mangue",
    region: "Bobo-Dioulasso",
    address: "Zone de transformation de Tounouma, Bobo-Dioulasso",
    phone: "70 22 33 44",
    avatarColor: "bg-orange-600",
    initials: "FK",
    online: true,
    verified: true,
  },
  {
    id: "m9",
    slug: "microcredi",
    name: "MicroCredi",
    type: "Microfinance",
    activity: "Microcrédit",
    region: "Koudougou",
    address: "Avenue de la KO, Koudougou",
    phone: "70 55 66 77",
    avatarColor: "bg-cyan-600",
    initials: "MC",
  },
  {
    id: "m10",
    slug: "inoussa",
    name: "Dr. Inoussa",
    type: "Chercheur",
    activity: "Agronomie INERA",
    region: "Ouagadougou",
    address: "Campus de l'INERA, Ouagadougou",
    phone: "70 88 99 00",
    avatarColor: "bg-violet-600",
    initials: "DI",
    online: true,
  },
  {
    id: "m11",
    slug: "kapitalvert",
    name: "Kapital Vert",
    type: "Investisseur",
    activity: "Fonds d'investissement agricole",
    region: "National",
    address: "Immeuble Fondation, Ouagadougou",
    phone: "70 10 20 30",
    avatarColor: "bg-fuchsia-600",
    initials: "KV",
    verified: true,
  },
  {
    id: "m12",
    slug: "amaratraore",
    name: "Amara Traoré",
    type: "Étudiant",
    activity: "Agronomie, université de Dédougou",
    region: "Dédougou",
    address: "Campus de Dédougou",
    phone: "70 40 50 60",
    avatarColor: "bg-pink-600",
    initials: "AT",
  },
  {
    id: "m13",
    slug: "minagri",
    name: "Ministère de l'Agriculture",
    type: "Institution publique",
    activity: "Politique agricole & appuis",
    region: "National",
    address: "Secrétariat général, Ouagadougou",
    phone: "70 70 80 90",
    avatarColor: "bg-blue-600",
    initials: "MA",
    verified: true,
  },
  {
    id: "m14",
    slug: "terreverte",
    name: "ONG Terre Verte",
    type: "ONG",
    activity: "Développement rural",
    region: "National",
    address: "Siège ONG, Ouagadougou",
    phone: "70 60 70 80",
    avatarColor: "bg-teal-600",
    initials: "TV",
    verified: true,
  },
  {
    id: "m15",
    slug: "admin",
    name: "Administrateur BENA",
    type: "Admin",
    activity: "Gestion de la plateforme",
    region: "National",
    address: "Siège BENA, Ouagadougou",
    phone: "70 00 00 00",
    avatarColor: "bg-slate-700",
    initials: "AD",
    verified: true,
    online: true,
  },
];

export type Post = {
  id: string;
  author: string;
  type: string;
  initials: string;
  avatarColor: string;
  time: string;
  content: string;
  tag?: string;
  likes: number;
  comments: number;
  shares: number;
};

export const POSTS: Post[] = [
  {
    id: "p1",
    author: "Coopérative Espoir",
    type: "Coopérative",
    initials: "CE",
    avatarColor: "bg-emerald-600",
    time: "il y a 2 h",
    content:
      "Récolte exceptionnelle de maïs cette saison ! Nous ouvrons une vente collective de 40 tonnes. Les acheteurs intéressés peuvent nous contacter via la messagerie. 🌽",
    tag: "Récolte",
    likes: 128,
    comments: 24,
    shares: 12,
  },
  {
    id: "p2",
    author: "Dr. Inoussa",
    type: "Chercheur",
    initials: "DI",
    avatarColor: "bg-violet-600",
    time: "il y a 5 h",
    content:
      "Nouvelle fiche technique disponible : gestion intégrée des ravageurs du cotonnier. Réduisez vos pertes de 30 % en suivant ces 5 étapes clés. Disponible dans le centre documentaire.",
    tag: "Conseil",
    likes: 96,
    comments: 18,
    shares: 30,
  },
  {
    id: "p3",
    author: "Fatou Koné",
    type: "Agro-business",
    initials: "FK",
    avatarColor: "bg-orange-600",
    time: "il y a 1 j",
    content:
      "Notre unité de transformation de mangue cherche 20 tonnes de mangues Kent pour la campagne d'export. Partenariat long terme possible avec garantie de rachat. 🥭",
    tag: "Besoin",
    likes: 74,
    comments: 15,
    shares: 9,
  },
  {
    id: "p4",
    author: "Amadou Traoré",
    type: "Producteur",
    initials: "AT",
    avatarColor: "bg-amber-600",
    time: "il y a 1 j",
    content:
      "Besoin de conseil : mes plants de tomate jaunissent. Quelqu'un a déjà rencontré ce problème après la pluie ? Merci d'avance la communauté 🙏",
    tag: "Difficulté",
    likes: 41,
    comments: 33,
    shares: 2,
  },
];

export type Listing = {
  id: string;
  title: string;
  category: string;

  price: string;
  unit: string;
  quantity: string;
  availability: string;

  location: string;

  seller: string;
  sellerType: string;

  initials: string;
  avatarColor: string;

  icon: LucideIcon;

  description?: ReactNode;

  image?: string | StaticImageData;
};

export const LISTINGS: Listing[] = [
  {
    id: "l1",

    title: "Maïs grain premium",

    category: "Produit agricole",

    price: "180",

    unit: "FCFA / kg",

    quantity: "40 tonnes",

    availability: "Disponible",

    location: "Plateau Central",

    seller: "Coopérative Espoir",

    sellerType: "Coopérative",

    initials: "CE",

    avatarColor: "bg-emerald-600",

    icon: Wheat,

    image: "/images/products/produit1.jpeg",

    description:
      "Production certifiée provenant des exploitations de la Coopérative Espoir.",
  },

  {
    id: "l2",

    title: "Engrais NPK 15-15-15",

    category: "Intrants",

    price: "5 200",

    unit: "FCFA / sac",

    quantity: "1000 sacs",

    availability: "Disponible",

    location: "Bobo-Dioulasso",

    seller: "AgriFert SA",

    sellerType: "Fournisseur",

    initials: "AF",

    avatarColor: "bg-sky-600",

    icon: Store,

    image: "/images/products/produit2.jpg",

    description:
      "Engrais haute performance recommandé pour les cultures céréalières.",
  },

  {
    id: "l3",

    title: "Semences de riz NERICA",

    category: "Semence",

    price: "1 800",

    unit: "FCFA / kg",

    quantity: "500 kg",

    availability: "Stock limité",

    location: "Bama",

    seller: "Fédération Riz",

    sellerType: "Organisation agricole",

    initials: "FR",

    avatarColor: "bg-lime-600",

    icon: Leaf,

    image: "/images/products/produit3.jpeg",

    description:
      "Semences certifiées NERICA offrant un excellent rendement agricole.",
  },

  {
    id: "l4",

    title: "Mangues Kent",

    category: "Produit agricole",

    price: "250",

    unit: "FCFA / kg",

    quantity: "20 tonnes",

    availability: "Sur commande",

    location: "Bobo-Dioulasso",

    seller: "Fatou Koné",

    sellerType: "Agro-business",

    initials: "FK",

    avatarColor: "bg-orange-600",

    icon: Wheat,

    image: "/images/products/produit4.jpeg",

    description:
      "Mangues destinées à l'exportation et à la transformation industrielle.",
  },

  {
    id: "l5",

    title: "Camion frigorifique",

    category: "Transport",

    price: "120 000",

    unit: "FCFA",

    quantity: "3 véhicules",

    availability: "Disponible",

    location: "Ouagadougou",

    seller: "TransRoute Plus",

    sellerType: "Transporteur",

    initials: "TR",

    avatarColor: "bg-rose-600",

    icon: Truck,

    image: "/images/products/produit5.jpeg",

    description:
      "Transport sous température contrôlée partout au Burkina Faso.",
  },

  {
    id: "l6",

    title: "Pulvérisateur portable",

    category: "Équipement",

    price: "22 000",

    unit: "FCFA",

    quantity: "150 unités",

    availability: "Disponible",

    location: "Koudougou",

    seller: "AgriFert SA",

    sellerType: "Fournisseur",

    initials: "AF",

    avatarColor: "bg-sky-600",

    icon: Store,

    image: "/images/products/produit6.jpeg",

    description:
      "Pulvérisateur professionnel adapté aux traitements agricoles.",
  },
];
export type Tender = {
  id: string;
  title: string;
  organization: string;
  category: string;
  region: string;
  deadline: string;
  budget?: string;
  applicants: number;
  type: "Appel d'offres" | "Marché" | "Appel à projets" | "Recrutement";
  description: string;
};

export const TENDERS: Tender[] = [
  {
    id: "t1",
    title: "Fourniture de 2000 sacs d'engrais pour campagne",
    organization: "Ministère de l'Agriculture",
    category: "Intrants",
    region: "National",
    deadline: "30 juil. 2026",
    budget: "12 M FCFA",
    applicants: 12,
    type: "Appel d'offres",
    description:
      "Approvisionnement des coopératives membres du programme national d'appui.",
  },
  {
    id: "t2",
    title: "Étude de faisabilité ferme solaire",
    organization: "ONG Terre Verte",
    category: "Recherche",
    region: "Ouagadougou",
    deadline: "15 août 2026",
    applicants: 5,
    type: "Appel à projets",
    description:
      "Conception d'une unité de production d'énergie pour irrigation.",
  },
  {
    id: "t3",
    title: "Achat groupé de 5 tracteurs",
    organization: "Fédération Riz",
    category: "Équipement",
    region: "Bama",
    deadline: "10 août 2026",
    budget: "85 M FCFA",
    applicants: 8,
    type: "Marché",
    description: "Groupement d'achat pour réduire les coûts de mécanisation.",
  },
  {
    id: "t4",
    title: "Conseiller agricole junior",
    organization: "Coopérative Espoir",
    category: "Emploi",
    region: "Plateau Central",
    deadline: "25 juil. 2026",
    applicants: 21,
    type: "Recrutement",
    description: "Accompagnement technique des producteurs de maïs.",
  },
];

export type Message = {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  type: string;
  last: string;
  time: string;
  unread: number;
  online?: boolean;
};

export const CONVERSATIONS: Message[] = [
  {
    id: "c1",
    name: "Coopérative Espoir",
    initials: "CE",
    avatarColor: "bg-emerald-600",
    type: "Coopérative",
    last: "Parfait, on finalise la vente collective de maïs.",
    time: "09:42",
    unread: 2,
    online: true,
  },
  {
    id: "c2",
    name: "Banque du Faso",
    initials: "BF",
    avatarColor: "bg-indigo-600",
    type: "Banque",
    last: "Votre dossier de crédit a été pré-approuvé.",
    time: "Hier",
    unread: 1,
    online: true,
  },
  {
    id: "c3",
    name: "TransRoute Plus",
    initials: "TR",
    avatarColor: "bg-rose-600",
    type: "Transporteur",
    last: "Le camion part demain à 7h pour Bobo.",
    time: "Hier",
    unread: 0,
    online: true,
  },
  {
    id: "c4",
    name: "Dr. Inoussa",
    initials: "DI",
    avatarColor: "bg-violet-600",
    type: "Chercheur",
    last: "Voici la fiche technique sur le cotonnier.",
    time: "Lun.",
    unread: 0,
  },
];

export const CHAT_SAMPLE = [
  {
    from: "them",
    text: "Bonjour, nous avons 40 t de maïs disponibles pour la vente collective.",
    time: "09:30",
  },
  {
    from: "me",
    text: "Excellente nouvelle ! Quel est le prix au kg ?",
    time: "09:35",
  },
  {
    from: "them",
    text: "180 FCFA/kg livré entrepôt. On peut négocier sur volume.",
    time: "09:38",
  },
  {
    from: "me",
    text: "Parfait, on finalise la vente collective de maïs.",
    time: "09:42",
  },
];

export type Notification = {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "message" | "offre" | "partenaire" | "validation" | "financement";
  read: boolean;
};

export const NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    title: "Nouveau message",
    description: "Banque du Faso vous a envoyé un message.",
    time: "il y a 10 min",
    type: "message",
    read: false,
  },
  {
    id: "n2",
    title: "Nouvelle offre",
    description: "Engrais NPK disponible — 1 000 sacs à Bobo.",
    time: "il y a 1 h",
    type: "offre",
    read: false,
  },
  {
    id: "n3",
    title: "Partenaire recommandé",
    description: "L'IA vous recommande TransRoute Plus pour votre logistique.",
    time: "il y a 3 h",
    type: "partenaire",
    read: false,
  },
  {
    id: "n4",
    title: "Financement accepté",
    description: "Votre demande de microcrédit a été acceptée.",
    time: "il y a 1 j",
    type: "financement",
    read: false,
  },
  {
    id: "n5",
    title: "Compte validé",
    description: "Votre profil a été vérifié par l'administration.",
    time: "il y a 2 j",
    type: "validation",
    read: true,
  },
];

export type Doc = {
  id: string;
  title: string;
  category: string;
  type: string;
  size: string;
};

export const DOCUMENTS: Doc[] = [
  {
    id: "d1",
    title: "Guide de culture du maïs",
    category: "Guide",
    type: "PDF",
    size: "2,4 Mo",
  },
  {
    id: "d2",
    title: "Fiche technique : ravageurs cotonnier",
    category: "Fiche technique",
    type: "PDF",
    size: "1,1 Mo",
  },
  {
    id: "d3",
    title: "Formation : compostage familial",
    category: "Formation",
    type: "Vidéo",
    size: "48 Mo",
  },
  {
    id: "d4",
    title: "Réglementation semences 2026",
    category: "Réglementation",
    type: "PDF",
    size: "880 Ko",
  },
  {
    id: "d5",
    title: "Bonnes pratiques irrigation goutte-à-goutte",
    category: "Fiche technique",
    type: "PDF",
    size: "640 Ko",
  },
];

export type BankOffer = {
  id: string;
  bank: string;
  product: string;
  rate: string;
  amount: string;
  duration: string;
  description: string;
};

export const BANK_OFFERS: BankOffer[] = [
  {
    id: "b1",
    bank: "Banque du Faso",
    product: "Crédit Agri-Saison",
    rate: "6,5 %",
    amount: "5 à 50 M FCFA",
    duration: "12 mois",
    description:
      "Financement de la campagne agricole avec différé de remboursement.",
  },
  {
    id: "b2",
    bank: "MicroCredi",
    product: "Microcrédit Équipement",
    rate: "9 %",
    amount: "0,5 à 5 M FCFA",
    duration: "24 mois",
    description: "Achat de matériel et petit équipement pour producteurs.",
  },
  {
    id: "b3",
    bank: "Banque du Faso",
    product: "Garantie Récolte",
    rate: "Sur mesure",
    amount: "Jusqu'à 100 M",
    duration: "18 mois",
    description: "Ligne de garantie pour coopératives structurées.",
  },
];

export type InsuranceOffer = {
  id: string;
  insurer: string;
  product: string;
  coverage: string;
  premium: string;
  description: string;
};

export const INSURANCE_OFFERS: InsuranceOffer[] = [
  {
    id: "i1",
    insurer: "AssurAgri",
    product: "Assurance Récolte",
    coverage: "Sécheresse, inondation",
    premium: "3 % de la valeur",
    description: "Indemnisation en cas de perte de rendement climatique.",
  },
  {
    id: "i2",
    insurer: "AssurAgri",
    product: "Assurance Matériel",
    coverage: "Vol, panne,bris",
    premium: "2,5 % / an",
    description: "Protection des équipements agricoles.",
  },
];

export type TransportOffer = {
  id: string;
  company: string;
  vehicle: string;
  capacity: string;
  zones: string;
  availability: string;
};

export const TRANSPORT_OFFERS: TransportOffer[] = [
  {
    id: "tr1",
    company: "TransRoute Plus",
    vehicle: "Camion frigorifique",
    capacity: "10 t",
    zones: "Ouaga – Bobo – Banfora",
    availability: "Disponible",
  },
  {
    id: "tr2",
    company: "TransRoute Plus",
    vehicle: "Camion plateau",
    capacity: "20 t",
    zones: "National",
    availability: "Sur demande",
  },
  {
    id: "tr3",
    company: "EcoFret",
    vehicle: "Fourgon isolé",
    capacity: "3 t",
    zones: "Ouagadougou métropole",
    availability: "Disponible",
  },
];

export type Job = {
  id: string;
  title: string;
  company: string;
  type: string;
  location: string;
  posted: string;
  description: string;
};

export const JOBS: Job[] = [
  {
    id: "j1",
    title: "Conseiller agricole junior",
    company: "Coopérative Espoir",
    type: "CDD",
    location: "Plateau Central",
    posted: "il y a 2 j",
    description: "Accompagnement technique des producteurs de maïs et soja.",
  },
  {
    id: "j2",
    title: "Stagiaire agronomie",
    company: "Fédération Riz",
    type: "Stage",
    location: "Bama",
    posted: "il y a 4 j",
    description: "Appui à la recherche rizicole et suivi de parcelles.",
  },
  {
    id: "j3",
    title: "Chauffeur poids lourd",
    company: "TransRoute Plus",
    type: "CDI",
    location: "Ouagadougou",
    posted: "il y a 1 j",
    description: "Transport de marchandises agricoles sur le réseau national.",
  },
];

export type AIRecommendation = {
  id: string;
  kind:
    | "partenaire"
    | "financement"
    | "assurance"
    | "fournisseur"
    | "transporteur";
  title: string;
  detail: string;
  match: number;
  icon: LucideIcon;
};

export const AI_RECOMMENDATIONS: AIRecommendation[] = [
  {
    id: "a1",
    kind: "fournisseur",
    title: "AgriFert SA",
    detail: "Engrais adaptés à votre culture de maïs, prix négociés.",
    match: 94,
    icon: Store,
  },
  {
    id: "a2",
    kind: "transporteur",
    title: "TransRoute Plus",
    detail: "Logistique frigorifique pour vos livraisons Bobo.",
    match: 89,
    icon: Truck,
  },
  {
    id: "a3",
    kind: "financement",
    title: "Crédit Agri-Saison",
    detail: "Financement campagne à 6,5 % chez Banque du Faso.",
    match: 86,
    icon: Landmark,
  },
  {
    id: "a4",
    kind: "assurance",
    title: "Assurance Récolte",
    detail: "Couverture sécheresse proposée par AssurAgri.",
    match: 81,
    icon: ShieldCheck,
  },
  {
    id: "a5",
    kind: "partenaire",
    title: "Fédération Riz",
    detail: "Coopération possible sur ventes collectives.",
    match: 78,
    icon: Users,
  },
];

export const PARTNERS = [
  {
    name: "Ministère de l'Agriculture",
    type: "Institution",
    logo: "/images/partners/ministere.png",
  },
  { name: "INERA", type: "Recherche", logo: "/images/partners/LogoINERA.jpg" },
  {
    name: "Banque du Faso",
    type: "Finance",
    logo: "/images/partners/banque.jpg",
  },
  { name: "ONG Terre Verte", type: "ONG", logo: "/images/partners/ong.jpg" },
  { name: "FENACOM", type: "Coopérative", logo: "/images/partners/fena.png" },
];

export const CROP_MAP = [
  {
    region: "Plateau Central",
    crop: "Maïs",
    coords: { x: 38, y: 30 },
    color: "bg-emerald-500",
  },
  {
    region: "Bobo-Dioulasso",
    crop: "Coton",
    coords: { x: 22, y: 62 },
    color: "bg-lime-500",
  },
  {
    region: "Bama",
    crop: "Riz",
    coords: { x: 26, y: 66 },
    color: "bg-amber-500",
  },
  {
    region: "Ouagadougou",
    crop: "Maraîcher",
    coords: { x: 50, y: 40 },
    color: "bg-sky-500",
  },
  {
    region: "Banfora",
    crop: "Mangue",
    coords: { x: 14, y: 78 },
    color: "bg-orange-500",
  },
  {
    region: "Koudougou",
    crop: "Sésame",
    coords: { x: 40, y: 50 },
    color: "bg-rose-500",
  },
];

export const PROFILE_TYPES_VALUES = [
  "Producteur",
  "Coopérative",
  "Organisation agricole",
  "Agro-business",
  "Fournisseur",
  "Transporteur",
  "Assurance",
  "Banque",
  "Microfinance",
  "Investisseur",
  "Étudiant",
  "Chercheur",
  "Institution publique",
  "ONG",
] as const;

export type ProfileType = (typeof PROFILE_TYPES_VALUES)[number];

export const currentUser = {
  name: "Amadou Traoré",
  type: "Producteur" as ProfileType,
  region: "Ouagadougou",
  phone: "75 12 34 56",
  initials: "AT",
  avatarColor: "bg-amber-600",
};

export function getMemberByType(type: string): Member {
  return (
    MEMBERS.find((m) => m.type === type) ?? {
      id: "admin",
      slug: "admin",
      name: "Administrateur BENA",
      type: "Administration",
      activity: "Pilotage de la plateforme",
      region: "National",
      address: "Siège national, Ouagadougou",
      phone: "70 00 00 00",
      avatarColor: "bg-blue-600",
      initials: "BA",
      verified: true,
    }
  );
}

export type DashboardStat = {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
};

export type ProfileDashboardConfig = {
  welcome: string;
  intro: string;
  stats: DashboardStat[];
  primaryAction: { label: string; href: string };
  highlight: string;
};

const ICONS = {
  Store,
  Users,
  Bell,
  TrendingUp,
  Landmark,
  ShieldCheck,
  Truck,
  Briefcase,
  Sparkles,
  Wheat,
  Leaf,
} as const;

export function getProfileDashboardConfig(
  type: ProfileType,
): ProfileDashboardConfig {
  const base = {
    welcome: `Bonjour ${currentUser.name.split(" ")[0]} 👋`,
    intro:
      "Voici un aperçu de votre activité sur BENA et des recommandations de l'IA.",
    primaryAction: { label: "Analyser mon profil", href: "/profil" },
  };

  switch (type) {
    case "Producteur":
    case "Coopérative":
    case "Organisation agricole":
      return {
        ...base,
        welcome: `Bonjour ${currentUser.name.split(" ")[0]} 👋`,
        intro:
          "Vendez vos récoltes, trouvez des acheteurs et suivez vos partenaires.",
        stats: [
          {
            label: "Mes annonces",
            value: "6",
            note: "+2 cette semaine",
            icon: ICONS.Store,
          },
          {
            label: "Acheteurs",
            value: "18",
            note: "7 nouveaux",
            icon: ICONS.Users,
          },
          {
            label: "Messages",
            value: "12",
            note: "3 non lus",
            icon: ICONS.Bell,
          },
          {
            label: "Opportunités",
            value: "24",
            note: "4 match IA",
            icon: ICONS.TrendingUp,
          },
        ],
        primaryAction: { label: "Publier une annonce", href: "/marketplace" },
        highlight: "marketplace",
      };
    case "Agro-business":
    case "Fournisseur":
      return {
        ...base,
        intro:
          "Gérez vos offres, intrants et approvisionnements de l'écosystème.",
        stats: [
          {
            label: "Mes offres",
            value: "9",
            note: "+3 cette semaine",
            icon: ICONS.Store,
          },
          {
            label: "Commandes",
            value: "14",
            note: "5 en attente",
            icon: ICONS.Briefcase,
          },
          {
            label: "Messages",
            value: "21",
            note: "6 non lus",
            icon: ICONS.Bell,
          },
          {
            label: "Demandes",
            value: "11",
            note: "3 match IA",
            icon: ICONS.TrendingUp,
          },
        ],
        primaryAction: { label: "Publier une offre", href: "/marketplace" },
        highlight: "marketplace",
      };
    case "Banque":
    case "Microfinance":
    case "Investisseur":
      return {
        ...base,
        intro: "Instruisez les demandes de financement et proposez vos offres.",
        stats: [
          {
            label: "Demandes reçues",
            value: "27",
            note: "8 à instruire",
            icon: ICONS.Landmark,
          },
          {
            label: "Dossiers actifs",
            value: "15",
            note: "3 validés",
            icon: ICONS.Briefcase,
          },
          {
            label: "Messages",
            value: "19",
            note: "4 non lus",
            icon: ICONS.Bell,
          },
          {
            label: "Financements IA",
            value: "9",
            note: "5 match",
            icon: ICONS.TrendingUp,
          },
        ],
        primaryAction: { label: "Voir les demandes", href: "/banque" },
        highlight: "banque",
      };
    case "Assurance":
      return {
        ...base,
        intro: "Suivez les déclarations et ouvrez les dossiers de sinistres.",
        stats: [
          {
            label: "Contrats",
            value: "33",
            note: "+4 cette semaine",
            icon: ICONS.ShieldCheck,
          },
          {
            label: "Sinistres",
            value: "5",
            note: "2 ouverts",
            icon: ICONS.Briefcase,
          },
          {
            label: "Messages",
            value: "11",
            note: "2 non lus",
            icon: ICONS.Bell,
          },
          {
            label: "Risques IA",
            value: "7",
            note: "3 alertes",
            icon: ICONS.TrendingUp,
          },
        ],
        primaryAction: { label: "Gérer les contrats", href: "/assurance" },
        highlight: "assurance",
      };
    case "Transporteur":
      return {
        ...base,
        intro: "Proposez vos capacités de transport et répondez aux demandes.",
        stats: [
          {
            label: "Véhicules",
            value: "8",
            note: "6 disponibles",
            icon: ICONS.Truck,
          },
          {
            label: "Courses",
            value: "12",
            note: "4 en cours",
            icon: ICONS.Briefcase,
          },
          { label: "Messages", value: "9", note: "1 non lu", icon: ICONS.Bell },
          {
            label: "Demandes",
            value: "16",
            note: "6 match IA",
            icon: ICONS.TrendingUp,
          },
        ],
        primaryAction: { label: "Voir les demandes", href: "/transport" },
        highlight: "transport",
      };
    case "Étudiant":
    case "Chercheur":
      return {
        ...base,
        intro:
          "Accédez aux ressources, offres et à la communauté de recherche.",
        stats: [
          {
            label: "Candidatures",
            value: "3",
            note: "1 en cours",
            icon: ICONS.Briefcase,
          },
          {
            label: "Documents",
            value: "48",
            note: "12 favoris",
            icon: ICONS.Leaf,
          },
          { label: "Messages", value: "7", note: "0 non lu", icon: ICONS.Bell },
          {
            label: "Offres",
            value: "19",
            note: "2 match IA",
            icon: ICONS.TrendingUp,
          },
        ],
        primaryAction: { label: "Voir les offres", href: "/emploi" },
        highlight: "emploi",
      };
    case "Institution publique":
    case "ONG":
      return {
        ...base,
        intro:
          "Pilotez les appels, accompagnez les acteurs et suivez l'impact.",
        stats: [
          {
            label: "Appels publiés",
            value: "4",
            note: "2 ouverts",
            icon: ICONS.Briefcase,
          },
          {
            label: "Bénéficiaires",
            value: "210",
            note: "+15 cette semaine",
            icon: ICONS.Users,
          },
          {
            label: "Messages",
            value: "16",
            note: "3 non lus",
            icon: ICONS.Bell,
          },
          {
            label: "Projets IA",
            value: "6",
            note: "3 match",
            icon: ICONS.TrendingUp,
          },
        ],
        primaryAction: { label: "Publier un appel", href: "/appels-offres" },
        highlight: "appels-offres",
      };
    default:
      return {
        ...base,
        stats: [
          {
            label: "Mes annonces",
            value: "6",
            note: "+2 cette semaine",
            icon: ICONS.Store,
          },
          {
            label: "Partenaires",
            value: "18",
            note: "7 nouveaux",
            icon: ICONS.Users,
          },
          {
            label: "Messages",
            value: "12",
            note: "3 non lus",
            icon: ICONS.Bell,
          },
          {
            label: "Opportunités",
            value: "24",
            note: "4 match IA",
            icon: ICONS.TrendingUp,
          },
        ],
        highlight: "marketplace",
      };
  }
}

export const PLATFORM_STATS = [
  { label: "Membres", value: "12 480", note: "+8,2 % ce mois" },
  { label: "Coopératives", value: "640", note: "12 régions" },
  { label: "Transactions", value: "3 215", note: "2,4 Mds FCFA" },
  {
    label: "Exploitations cartographiées",
    value: "9 870",
    note: "+312 cette semaine",
  },
];

export const TESTIMONIALS = [
  {
    name: "Coopérative Espoir",
    role: "Plateau Central",
    text: "Grâce aux ventes collectives, nous avons doublé notre volume de maïs vendu.",
    color: "bg-emerald-600",
    initials: "CE",
  },
  {
    name: "Fatou Koné",
    role: "Agro-business",
    text: "J'ai trouvé mes fournisseurs de mangues en 48h via la marketplace.",
    color: "bg-orange-600",
    initials: "FK",
  },
  {
    name: "Amadou Traoré",
    role: "Producteur",
    text: "L'IA m'a recommandé le bon financement pour ma campagne.",
    color: "bg-amber-600",
    initials: "AT",
  },
];

export type NewsItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  author: string;
  color: string;
  initials: string;
  image: string;
};

export const NEWS: NewsItem[] = [
  {
    id: "n1",
    title:
      "BENA ouvre 120 nouvelles offres de matériel agricole subventionné à travers 12 régions",
    category: "Opportunités agricoles",
    date: "30 Juillet 2026",
    excerpt:
      "BENA ouvre 120 nouvelles offres de matériel agricole subventionné à travers 12 régions. Le Bureau National de l’Agriculture (BENA) a annoncé ce mercredi le lancement de 120 nouvelles offres de matériel agricole subventionné, réparties dans 12 régions du pays. Cette initiative s’inscrit dans le cadre du programme national de modernisation des exploitations agricoles, visant à soutenir les producteurs locaux et à renforcer la sécurité alimentaire. Selon le communiqué officiel, les équipements proposés incluent des tracteurs, motopompes, semoirs, pulvérisateurs et kits d’irrigation. Les subventions couvrent entre 40 % et 60 % du coût total, afin de rendre ces outils accessibles aux petits exploitants et aux coopératives rurales.",
    author: "BENA",
    initials: "BN",
    color: "bg-emerald-600",
    image: "/images/news/bena-platform.jpeg",
  },
  {
    id: "n2",
    title: "Record de transactions sur la marketplace",
    category: "Marché",
    date: "8 juil. 2026",
    excerpt:
      "Plus de 2,4 milliards FCFA échangés ce trimestre entre producteurs et acheteurs.",
    author: "Rédaction",
    color: "bg-sky-600",
    initials: "RE",
    image: "/images/news/bena-platform.jpeg",
  },
  {
    id: "n3",
    title: "Nouveau partenariat avec le Ministère de l'Agriculture",
    category: "Partenariat",
    date: "3 juil. 2026",
    excerpt:
      "Un accord-cadre pour digitaliser les subventions et appuis aux coopératives.",
    author: "BENA",
    color: "bg-blue-600",
    initials: "BE",
    image: "/images/news/bena-platform.jpeg",
  },
  {
    id: "n4",
    title: "Webinaire : financement des campagnes agricoles",
    category: "Événement",
    date: "28 juin 2026",
    excerpt:
      "Banques et microfinances partagent leurs solutions de crédit lors d'un live BENA.",
    author: "Communauté",
    color: "bg-indigo-600",
    initials: "CO",
    image: "/images/news/bena-platform.jpeg",
  },
  {
    id: "n5",
    title: "L'IA BENA recommande désormais des assureurs",
    category: "Innovation",
    date: "20 juin 2026",
    excerpt:
      "Les producteurs reçoivent des couvertures sur mesure selon leur exploitation.",
    author: "R&D",
    color: "bg-violet-600",
    initials: "RD",
    image: "/images/news/bena-platform.jpeg",
  },
  {
    id: "n6",
    title: "Témoignage : une coopérative double ses ventes",
    category: "Terrain",
    date: "15 juin 2026",
    excerpt:
      "Retour d'expérience de la Coopérative Espoir sur les ventes groupées.",
    author: "Terrain",
    color: "bg-amber-600",
    initials: "TE",
    image: "/images/news/bena-platform.jpeg",
  },
];

export type SearchResult = {
  id: string;
  title: string;
  category: string;
  meta: string;
  href: string;
};

export const SEARCH_RESULTS_BY_PROFILE: Record<string, SearchResult[]> = {
  producteur: [
    {
      id: "s1",
      title: "Prix du maïs — Marché de Ouagadougou",
      category: "Marché",
      meta: "975 FCFA / kg · +2,1 %",
      href: "/dashboard/producteur/marche",
    },
    {
      id: "s2",
      title: "Intrants : Engrais NPK 15-15-15",
      category: "Fournisseur",
      meta: "AgriFert SA · Bobo-Dioulasso",
      href: "/dashboard/producteur/vente",
    },
    {
      id: "s3",
      title: "Formation : Techniques de maraîchage",
      category: "Ressource",
      meta: "INERA · 12 juil.",
      href: "/dashboard/producteur/mes-cultures",
    },
    {
      id: "s4",
      title: "Annonce : Demande de 5 t de soja",
      category: "Annonce",
      meta: "Coopérative Espoir",
      href: "/dashboard/producteur/annonces",
    },
  ],
  cooperative: [
    {
      id: "s1",
      title: "Ventes groupées — Campagne maïs 2026",
      category: "Vente",
      meta: "12 membres · 48 t",
      href: "/dashboard/cooperative/ventes-groupees",
    },
    {
      id: "s2",
      title: "Membre : Amadou Traoré",
      category: "Membre",
      meta: "Maraîchage · Ouagadougou",
      href: "/dashboard/cooperative/membres",
    },
    {
      id: "s3",
      title: "Annonce collective : Matériel de récolte",
      category: "Annonce",
      meta: "3 réponses",
      href: "/dashboard/cooperative/annonces-collectives",
    },
    {
      id: "s4",
      title: "Partenaire : Banque du Faso",
      category: "Partenaire",
      meta: "Crédit agricole",
      href: "/dashboard/cooperative/partenaires",
    },
  ],
  banque: [
    {
      id: "s1",
      title: "Dossier CR-2026-014 — Coopérative Espoir",
      category: "Dossier",
      meta: "12 M FCFA · En instruction",
      href: "/dashboard/banque/dossiers",
    },
    {
      id: "s2",
      title: "Offre Crédit récolte saisonnière",
      category: "Crédit",
      meta: "Taux 6,5 % · 12 mois",
      href: "/dashboard/banque/credit",
    },
    {
      id: "s3",
      title: "Client : AgriFert SA",
      category: "Client",
      meta: "Fournisseur · Bobo",
      href: "/dashboard/banque/clients",
    },
    {
      id: "s4",
      title: "Remboursement échu — 18 juil.",
      category: "Échéance",
      meta: "2,1 M FCFA",
      href: "/dashboard/banque/commandes",
    },
  ],
  fournisseur: [
    {
      id: "s1",
      title: "Produit : Engrais NPK 15-15-15",
      category: "Produit",
      meta: "Stock 1 200 sacs",
      href: "/dashboard/fournisseur/produits",
    },
    {
      id: "s2",
      title: "Offre d'intrants — Coopérative Espoir",
      category: "Offre",
      meta: "Demande 48 t",
      href: "/dashboard/fournisseur/offres-intrants",
    },
    {
      id: "s3",
      title: "Commande #CMD-229 — Amadou Traoré",
      category: "Commande",
      meta: "En préparation",
      href: "/dashboard/fournisseur/commandes",
    },
    {
      id: "s4",
      title: "Partenaire : Banque du Faso",
      category: "Partenaire",
      meta: "Financement clients",
      href: "/dashboard/fournisseur/partenaires",
    },
  ],
  assurance: [
    {
      id: "s1",
      title: "Contrat MR-2026-008 — Fédération Riz",
      category: "Contrat",
      meta: "Couverture récolte · Active",
      href: "/dashboard/assurance/contrats",
    },
    {
      id: "s2",
      title: "Dossier sinistre DS-114",
      category: "Dossier",
      meta: "En expertise",
      href: "/dashboard/assurance/dossiers",
    },
    {
      id: "s3",
      title: "Produit : Assurance sécheresse",
      category: "Produit",
      meta: "Dès 0,5 ha",
      href: "/dashboard/assurance/documents",
    },
    {
      id: "s4",
      title: "Commande #CMD-874 — Coopérative Espoir",
      category: "Commande",
      meta: "Souscription",
      href: "/dashboard/assurance/commandes",
    },
  ],
  investisseur: [
    {
      id: "s1",
      title: "Projet : Mécanisation du riz (Bama)",
      category: "Projet",
      meta: "480 M FCFA · Ouvert",
      href: "/dashboard/investisseur/projets",
    },
    {
      id: "s2",
      title: "Investissement : Serres solaires",
      category: "Investissement",
      meta: "ROI 14 % · 36 mois",
      href: "/dashboard/investisseur/investissements",
    },
    {
      id: "s3",
      title: "Portefeuille — 6 positions actives",
      category: "Portefeuille",
      meta: "1,2 Mds FCFA",
      href: "/dashboard/investisseur/portefeuille",
    },
    {
      id: "s4",
      title: "Partenaire : MicroCredi",
      category: "Partenaire",
      meta: "Co-financement",
      href: "/dashboard/investisseur/partenaires",
    },
  ],
  microfinance: [
    {
      id: "s1",
      title: "Tontine « Récolte » — Groupe n°7",
      category: "Tontine",
      meta: "14 membres · 2,8 M",
      href: "/dashboard/microfinance/tontines",
    },
    {
      id: "s2",
      title: "Crédit de proximité — Amadou Traoré",
      category: "Crédit",
      meta: "350 k FCFA · Actif",
      href: "/dashboard/microfinance/credit-proximite",
    },
    {
      id: "s3",
      title: "Dossier DP-330 — Coopérative Espoir",
      category: "Dossier",
      meta: "En validation",
      href: "/dashboard/microfinance/dossiers",
    },
    {
      id: "s4",
      title: "Remboursement échu — 18 juil.",
      category: "Échéance",
      meta: "180 k FCFA",
      href: "/dashboard/microfinance/remboursements",
    },
  ],
  transporteur: [
    {
      id: "s1",
      title: "Tournée T-2026-031 — Ouaga → Bobo",
      category: "Tournée",
      meta: "18 t · Planifiée",
      href: "/dashboard/transporteur/tournees",
    },
    {
      id: "s2",
      title: "Facture FAC-118 — AgriFert SA",
      category: "Facturation",
      meta: "1,2 M FCFA · À régler",
      href: "/dashboard/transporteur/facturation",
    },
    {
      id: "s3",
      title: "Flotte : Camion Frozen 12 t",
      category: "Flotte",
      meta: "Disponible",
      href: "/dashboard/transporteur/flotte",
    },
    {
      id: "s4",
      title: "Partenaire : Coopérative Espoir",
      category: "Partenaire",
      meta: "Logistique maïs",
      href: "/dashboard/transporteur/partenaires",
    },
  ],
  chercheur: [
    {
      id: "s1",
      title: "Étude : Rendement du riz en zone semi-aride",
      category: "Étude",
      meta: "INERA · 2025",
      href: "/dashboard/chercheur/etudes",
    },
    {
      id: "s2",
      title: "Dataset : Sols du Plateau Central",
      category: "Dataset",
      meta: "2 400 relevés",
      href: "/dashboard/chercheur/datasets",
    },
    {
      id: "s3",
      title: "Publication : Mécanisation et rendement",
      category: "Publication",
      meta: "Revue Agronomie 2026",
      href: "/dashboard/chercheur/publications",
    },
    {
      id: "s4",
      title: "Candidature stage — Amara Traoré",
      category: "Candidature",
      meta: "À examiner",
      href: "/dashboard/chercheur/candidatures",
    },
  ],
  etudiant: [
    {
      id: "s1",
      title: "Mémoire : Irrigation goutte-à-goutte",
      category: "Mémoire",
      meta: "À rédiger",
      href: "/dashboard/etudiant/memoire",
    },
    {
      id: "s2",
      title: "Ressource : Guide agronomie tropicale",
      category: "Ressource",
      meta: "PDF · 84 p.",
      href: "/dashboard/etudiant/ressources",
    },
    {
      id: "s3",
      title: "Bibliothèque — 312 ouvrages",
      category: "Bibliothèque",
      meta: "24 emprunts",
      href: "/dashboard/etudiant/bibliotheque",
    },
    {
      id: "s4",
      title: "Candidature stage — Coopérative Espoir",
      category: "Candidature",
      meta: "Acceptée",
      href: "/dashboard/etudiant/candidatures",
    },
  ],
  "organisation-agricole": [
    {
      id: "s1",
      title: "Appel : Mécanisation 2026",
      category: "Appel",
      meta: "120 offres",
      href: "/dashboard/organisation-agricole/appels",
    },
    {
      id: "s2",
      title: "Annonce collective : Semences certifiées",
      category: "Annonce",
      meta: "9 réponses",
      href: "/dashboard/organisation-agricole/annonces-collectives",
    },
    {
      id: "s3",
      title: "Partenaire : Ministère de l'Agriculture",
      category: "Partenaire",
      meta: "Subventions",
      href: "/dashboard/organisation-agricole/partenaires",
    },
    {
      id: "s4",
      title: "Commande #CMD-552 — Fédération Riz",
      category: "Commande",
      meta: "En transit",
      href: "/dashboard/organisation-agricole/commandes",
    },
  ],
  "institution-publique": [
    {
      id: "s1",
      title: "Appel public : Subvention mécanisation",
      category: "Appel",
      meta: "Clôture 30 juil.",
      href: "/dashboard/institution-publique/appels-publics",
    },
    {
      id: "s2",
      title: "Accompagnement — Coopérative Espoir",
      category: "Accompagnement",
      meta: "Suivi mensuel",
      href: "/dashboard/institution-publique/accompagnement",
    },
    {
      id: "s3",
      title: "Document : Cadre de subvention 2026",
      category: "Document",
      meta: "PDF · à jour",
      href: "/dashboard/institution-publique/documents",
    },
    {
      id: "s4",
      title: "Commande #CMD-090 — Fédération Riz",
      category: "Commande",
      meta: "Validée",
      href: "/dashboard/institution-publique/commandes",
    },
  ],
  "agro-business": [
    {
      id: "s1",
      title: "Offre : Mangues Kent (transformées)",
      category: "Offre",
      meta: "5 t · Dispo",
      href: "/dashboard/agro-business/offres",
    },
    {
      id: "s2",
      title: "Commande #CMD-331 — ONG Terre Verte",
      category: "Commande",
      meta: "En préparation",
      href: "/dashboard/agro-business/commandes",
    },
    {
      id: "s3",
      title: "Partenaire : TransRoute Plus",
      category: "Partenaire",
      meta: "Logistique froid",
      href: "/dashboard/agro-business/partenaires",
    },
    {
      id: "s4",
      title: "Document : Certificat HACCP",
      category: "Document",
      meta: "À renouveler",
      href: "/dashboard/agro-business/documents",
    },
  ],
  ong: [
    {
      id: "s1",
      title: "Bénéficiaire : Groupement de Bama",
      category: "Bénéficiaire",
      meta: "42 exploitations",
      href: "/dashboard/ong/beneficiaires",
    },
    {
      id: "s2",
      title: "Reporting T2 2026 — Reconnaissance",
      category: "Reporting",
      meta: "À soumettre",
      href: "/dashboard/ong/reporting",
    },
    {
      id: "s3",
      title: "Projet : Sécurité alimentaire",
      category: "Projet",
      meta: "3 zones",
      href: "/dashboard/ong",
    },
  ],
  admin: [
    {
      id: "s1",
      title: "Utilisateur : 12 480 membres",
      category: "Utilisateur",
      meta: "640 coopératives",
      href: "/dashboard/admin/utilisateurs",
    },
    {
      id: "s2",
      title: "Validation : Dossier banque #114",
      category: "Validation",
      meta: "En attente",
      href: "/dashboard/admin/validation",
    },
    {
      id: "s3",
      title: "Statistiques plateforme",
      category: "Statistique",
      meta: "MAJ temps réel",
      href: "/dashboard/admin",
    },
  ],
};
