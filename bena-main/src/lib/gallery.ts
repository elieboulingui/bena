export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: "/images/agri-01.jpg", alt: "Champ de maïs au lever du jour", caption: "Maïs — Plateau Central" },
  { src: "/images/agri-02.jpg", alt: "Parcelles maraîchères", caption: "Maraîchage — Ouagadougou" },
  { src: "/images/agri-03.jpg", alt: "Culture en plein champ", caption: "Grandes cultures" },
  { src: "/images/agri-04.jpg", alt: "Exploitation familiale", caption: "Exploitation familiale" },
  { src: "/images/agri-05.jpg", alt: "Verger de mangues", caption: "Mangue — Banfora" },
  { src: "/images/agri-06.jpg", alt: "Riziculture inondée", caption: "Riziculture — Bama" },
  { src: "/images/agri-07.jpg", alt: "Plantation de coton", caption: "Coton — Bobo-Dioulasso" },
  { src: "/images/agri-08.jpg", alt: "Coopérative en récolte", caption: "Récolte collective" },
  { src: "/images/agri-09.jpg", alt: "Semis en pleine terre", caption: "Semis & repiquage" },
  { src: "/images/agri-10.jpg", alt: "Marché local de produits frais", caption: "Marché local" },
  { src: "/images/agri-11.jpg", alt: "Irrigation de la parcelle", caption: "Irrigation" },
  { src: "/images/agri-12.jpg", alt: "Stockage des récoltes", caption: "Post-récolte" },
];

export const HERO_PHOTOS: GalleryPhoto[] = GALLERY_PHOTOS.slice(0, 4);
