import Link from "next/link";
import {
  LayoutDashboard,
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
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: "Tableau de bord",
    text: "Un aperçu clair de votre activité, de vos annonces et des recommandations de l&apos;IA.",
  },
  {
    icon: Users,
    title: "Réseau professionnel",
    text: "Recherchez et connectez-vous avec producteurs, coopératives, acheteurs et partenaires.",
  },
  {
    icon: Store,
    title: "Marketplace",
    text: "Publiez et découvrez produits agricoles, équipements, intrants et services.",
  },
  {
    icon: Megaphone,
    title: "Appels d&apos;offres",
    text: "Accédez aux marchés, appels à projets, concours et offres d&apos;emploi.",
  },
  {
    icon: MessageSquare,
    title: "Messagerie",
    text: "Échangez en privé ou en groupe avec l&apos;ensemble de l&apos;écosystème BENA.",
  },
  {
    icon: Bell,
    title: "Notifications",
    text: "Restez informé en temps réel des messages, offres et réponses à vos candidatures.",
  },
  {
    icon: FolderOpen,
    title: "Documents",
    text: "Centralisez RCCM, NIF, certificats et autres pièces de votre activité.",
  },
  {
    icon: Landmark,
    title: "Module Banque",
    text: "Les banques publient leurs offres et reçoivent vos demandes de financement.",
  },
  {
    icon: ShieldCheck,
    title: "Module Assurance",
    text: "Souscrivez une couverture et suivez vos sinistres directement sur la plateforme.",
  },
  {
    icon: Truck,
    title: "Module Transport",
    text: "Comparez les offres de transport et sélectionnez le transporteur adapté.",
  },
  {
    icon: Briefcase,
    title: "Module Emploi",
    text: "Les entreprises publient emplois et stages, les talents déposent leur CV.",
  },
  {
    icon: Sparkles,
    title: "Intelligence artificielle",
    text: "L&apos;IA recommande partenaires, financements et opportunités adaptés à votre profil.",
  },
];

export const metadata = {
  title: "Fonctionnalités — BENA",
  description:
    "Découvrez toutes les fonctionnalités de la plateforme numérique agricole BENA.",
};

export default function FonctionnalitesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6">
      <section className="text-center">
        <Badge className="mb-4" variant="secondary">La plateforme</Badge>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Tout l&apos;écosystème agricole en un seul lieu
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          BENA réunit les outils essentiels pour connecter, financer et faire
          grandir votre activité agricole.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <Card key={f.title} className="bena-card-hover">
            <CardContent className="p-5">
              <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <f.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-2xl bg-bena-gradient p-8 text-white sm:p-12">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Prêt à démarrer ?</h2>
            <p className="mt-2 flex items-center gap-2 text-white/90">
              <CheckCircle2 className="size-5" /> Inscription gratuite · Vérification en 48 h
            </p>
          </div>
          <Button asChild size="lg" variant="secondary" className="font-semibold">
            <Link href="/auth/inscription">Créer un compte <ArrowRight className="ml-2 size-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
