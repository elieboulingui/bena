import Link from "next/link";
import {
  ArrowRight,
  Leaf,
  Store,
  Users,
  Truck,
  Landmark,
  ShieldCheck,
  Sparkles,
  MapPin,
  Quote,
  Sprout,
  Network,
  Megaphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PhotoGallery } from "@/components/shared/photo-gallery";
import { ListingCard } from "@/components/shared/listing-card";
import { PLATFORM_STATS, LISTINGS, TENDERS, PARTNERS, TESTIMONIALS } from "@/lib/mock-data";

const FEATURES = [
  { icon: Store, title: "Marketplace", text: "Achetez et vendez produits, intrants, semences et équipements." },
  { icon: Megaphone, title: "Appels d&apos;offres", text: "Publiez et répondez à des marchés et appels à projets." },
  { icon: Users, title: "Réseau pro", text: "Connectez-vous avec l&apos;écosystème agricole national." },
  { icon: Truck, title: "Transport", text: "Organisez votre logistique et comparez les offres." },
  { icon: Landmark, title: "Banque", text: "Accédez à des offres de financement adaptées." },
  { icon: ShieldCheck, title: "Assurance", text: "Protégez vos récoltes et vos équipements." },
  { icon: Sparkles, title: "IA BENA", text: "Recommandations intelligentes de partenaires et financements." },
  { icon: MapPin, title: "Carte agricole", text: "Cartographiez vos exploitations et zones de production." },
];

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-bena-gradient text-white">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div className="relative">
            <Badge className="mb-4 bg-white/15 text-white hover:bg-white/20">Plateforme numérique agricole</Badge>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Connectons l&apos;agriculture pour la nourrir demain.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/90">
              BENA réunit producteurs, coopératives, acheteurs, fournisseurs, banques et institutions
              pour organiser les marchés agricoles et faire grandir vos exploitations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary" className="font-semibold">
                <Link href="/auth/inscription">Créer un compte <ArrowRight className="ml-2 size-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">
                <Link href="/auth/connexion">Se connecter</Link>
              </Button>
            </div>
          </div>
          <div className="relative grid grid-cols-2 gap-4">
            {PLATFORM_STATS.map((s) => (
              <Card key={s.label} className="border-white/20 bg-white/10 text-white backdrop-blur">
                <CardContent className="p-4">
                  <p className="text-3xl font-bold">{s.value}</p>
                  <p className="mt-1 text-sm font-medium text-white/90">{s.label}</p>
                  <p className="text-xs text-white/70">{s.note}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Un écosystème complet</h2>
          <p className="mt-2 text-muted-foreground">Tous les outils pour développer votre activité agricole.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
        </div>
      </section>

      {/* Marketplace preview */}
      <section className="bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Marketplace</h2>
              <p className="mt-2 text-muted-foreground">Dernières annonces de l&apos;écosystème.</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/marketplace">Voir tout <ArrowRight className="ml-2 size-4" /></Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LISTINGS.slice(0, 3).map((l) => (
              <ListingCard key={l.id} listing={{ ...l, icon: undefined }} />
            ))}
          </div>
        </div>
      </section>

      {/* Opportunités / appels d&apos;offres */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Opportunités</h2>
            <p className="mt-2 text-muted-foreground">Appels d&apos;offres et marchés ouverts.</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/appels-offres">Tout voir <ArrowRight className="ml-2 size-4" /></Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {TENDERS.slice(0, 2).map((t) => (
            <Card key={t.id} className="bena-card-hover">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <Badge>{t.type}</Badge>
                  <span className="text-xs text-muted-foreground">Échéance : {t.deadline}</span>
                </div>
                <h3 className="mt-3 font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
                <p className="mt-3 text-xs font-medium text-primary">{t.organization} · {t.region}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Galerie photo */}
      <section className="bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight">BENA sur le terrain</h2>
            <p className="mt-2 text-muted-foreground">
              Des exploitations, des coopératives et des récoltes de toute la chaîne agricole.
            </p>
          </div>
          <PhotoGallery />
        </div>
      </section>

      {/* Témoignages */}
      <section className="bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="mb-10 text-center text-3xl font-bold tracking-tight">Ils utilisent BENA</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name}>
                <CardContent className="p-5">
                  <Quote className="size-6 text-primary/40" />
                  <p className="mt-2 text-sm">{t.text}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <span className={`grid size-10 place-items-center rounded-full text-sm font-bold text-white ${t.color}`}>{t.initials}</span>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="mb-8 text-center text-2xl font-bold tracking-tight">Partenaires officiels</h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {PARTNERS.map((p) => (
            <div key={p.name} className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium">
              <Network className="size-4 text-primary" /> {p.name}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6">
        <Card className="overflow-hidden border-0 bg-bena-gradient text-white">
          <CardContent className="flex flex-col items-center gap-4 p-10 text-center">
            <Sprout className="size-10" />
            <h2 className="text-2xl font-bold sm:text-3xl">Rejoignez l&apos;écosystème agricole BENA</h2>
            <p className="max-w-xl text-white/90">Créez votre compte en quelques minutes et accédez à la marketplace, au réseau et à l&apos;accompagnement BENA Services.</p>
            <Button asChild size="lg" variant="secondary" className="font-semibold">
              <Link href="/auth/inscription">Commencer maintenant <ArrowRight className="ml-2 size-4" /></Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
