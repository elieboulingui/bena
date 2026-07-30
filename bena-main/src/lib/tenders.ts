export type Tender = {
  id: number;
  type: string;
  title: string;
  description: string;
  organization: string;
  deadline: string;
  region: string;
};

export const TENDERS: Tender[] = [
  {
    id: 1,
    type: "Appel d'offres",
    title: "Fourniture de semences certifiées",
    description:
      "Recherche de producteurs pour la fourniture de semences destinées à la campagne agricole 2026.",
    organization: "Ministère de l'Agriculture",
    deadline: "30 août 2026",
    region: "Atlantique",
  },
  {
    id: 2,
    type: "Subvention",
    title: "Programme d'appui aux coopératives",
    description:
      "Financement destiné aux coopératives agricoles afin d'améliorer leur production.",
    organization: "BENA",
    deadline: "15 septembre 2026",
    region: "Borgou",
  },
  {
    id: 3,
    type: "Formation",
    title: "Formation sur l'agriculture intelligente",
    description:
      "Formation gratuite sur les nouvelles technologies agricoles et l'irrigation moderne.",
    organization: "FAO",
    deadline: "05 octobre 2026",
    region: "Ouémé",
  },
  {
    id: 4,
    type: "Partenariat",
    title: "Recherche de fournisseurs de maïs",
    description:
      "Entreprise agroalimentaire recherchant des producteurs de maïs pour un contrat annuel.",
    organization: "AgroFood Bénin",
    deadline: "20 octobre 2026",
    region: "Zou",
  },
  {
    id: 5,
    type: "Financement",
    title: "Microcrédit pour producteurs",
    description:
      "Programme de financement destiné aux jeunes entrepreneurs agricoles.",
    organization: "Banque Agricole",
    deadline: "31 octobre 2026",
    region: "Mono",
  },
];
