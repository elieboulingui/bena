"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import {
  Store,
  Search,
  MapPin,
  Wheat,
  Package,
  TrendingUp,
  Eye,
  ShoppingCart,
  LogIn,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import { LISTINGS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "Tous",
  "Produit agricole",
  "Intrant",
  "Semence",
  "Équipement",
  "Service",
];

const REGIONS = [
  "Toutes",
  "Plateau Central",
  "Bobo-Dioulasso",
  "Bama",
  "Ouagadougou",
  "Koudougou",
];

export default function MarketplacePage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("Tous");
  const [region, setRegion] = useState("Toutes");

  const results = useMemo(
    () =>
      LISTINGS.filter((listing) => {
        const content = `${listing.title}
          ${listing.seller}
          ${listing.location}
          ${listing.category}`.toLowerCase();

        const matchQuery = content.includes(query.toLowerCase());

        const matchCategory = cat === "Tous" || listing.category === cat;

        const matchRegion = region === "Toutes" || listing.location === region;

        return matchQuery && matchCategory && matchRegion;
      }),
    [query, cat, region],
  );

  return (
    <main
      className="
      mx-auto
      w-full
      max-w-7xl
      space-y-12
      px-5
      py-10
      sm:px-8
      "
    >
      {/* ================= HERO ================= */}
      {/* ================= HERO ================= */}

      <section
        className="
  relative
  min-h-[650px]
  overflow-hidden
  rounded-[45px]
  "
      >
        {/* IMAGE ARRIERE PLAN */}

        <Image
          src="/images/marquette.jpg"
          alt="Marketplace agricole BENA"
          fill
          priority
          sizes="100vw"
          className="
    object-cover
    object-center
    "
        />

        {/* OVERLAY LEGER POUR LISIBILITE */}

        <div
          className="
    absolute
    inset-0
    bg-gradient-to-r
    from-black/60
    via-black/35
    to-black/10
    "
        />

        {/* CONTENU */}

        <div
          className="
    relative
    z-10
    flex
    min-h-[650px]
    items-center
    "
        >
          <div
            className="
      max-w-4xl
      px-8
      py-20
      sm:px-12
      lg:px-16
      "
          >
            {/* BADGE */}

            <Badge
              className="
        mb-6
        rounded-full
        bg-white/20
        px-5
        py-2
        text-white
        backdrop-blur-md
        "
            >
              <Store className="mr-2 size-4" />
              Marketplace BENA
            </Badge>

            {/* TITRE */}

            <h1
              className="
        max-w-3xl
        text-4xl
        font-black
        leading-tight
        tracking-tight
        text-white
        sm:text-5xl
        lg:text-6xl
        "
            >
              Achetez et vendez
              <span
                className="
          block
          text-emerald-400
          "
              >
                les meilleurs produits agricoles
              </span>
            </h1>

            {/* DESCRIPTION */}

            <p
              className="
        mt-6
        max-w-2xl
        text-lg
        leading-relaxed
        text-white/90
        md:text-xl
        "
            >
              Une marketplace agricole moderne qui connecte producteurs,
              coopératives, fournisseurs et acheteurs partout dans
              l&apos;écosystème BENA.
            </p>

            {/* BOUTONS */}

            <div
              className="
        mt-10
        flex
        flex-wrap
        gap-5
        "
            >
              <Button
                asChild
                size="lg"
                className="
          h-14
          rounded-2xl
          bg-emerald-500
          px-9
          text-base
          font-bold
          shadow-xl
          transition-all
          hover:scale-105
          hover:bg-emerald-600
          "
              >
                <Link href="/auth/connexion">
                  <LogIn className="mr-2 size-5" />
                  Acheter en tant que membre
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="
          h-14
          rounded-2xl
          border-white/40
          bg-white/10
          px-9
          text-base
          font-bold
          text-white
          backdrop-blur-md
          transition-all
          hover:scale-105
          hover:bg-white
          hover:text-black
          "
              >
                <Link href="/auth/inscription">Vendre sur BENA</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= RECHERCHE ================= */}

      <section>
        <Card
          className="
          rounded-[35px]
          border-0
          shadow-xl
          "
        >
          <CardContent
            className="
            space-y-6
            p-6
            md:p-8
            "
          >
            <div
              className="
              relative
              "
            >
              <Search
                className="
                absolute
                left-5
                top-1/2
                size-5
                -translate-y-1/2
                text-muted-foreground
                "
              />

              <Input
                placeholder="
                Rechercher un produit, un vendeur...
                "
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="
                h-14
                rounded-2xl
                pl-14
                text-lg
                "
              />
            </div>

            <div
              className="
              flex
              flex-wrap
              gap-3
              "
            >
              {CATEGORIES.map((item) => (
                <Button
                  key={item}
                  size="lg"
                  variant={cat === item ? "default" : "outline"}
                  onClick={() => setCat(item)}
                  className={cn(
                    "rounded-full px-6 py-2 text-sm font-medium transition-all",
                    cat === item && "bg-bena-gradient text-white shadow-lg",
                  )}
                >
                  {item}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
      {/* ================= FILTRES REGIONS ================= */}

      <section>
        <div
          className="
          flex
          flex-wrap
          gap-3
          "
        >
          {REGIONS.map((item) => (
            <Button
              key={item}
              size="lg"
              variant={region === item ? "default" : "outline"}
              onClick={() => setRegion(item)}
              className={cn(
                "rounded-full px-6 py-3 transition-all duration-300",
                region === item && "bg-bena-gradient text-white",
              )}
            >
              <MapPin className="mr-2 size-4" />

              {item}
            </Button>
          ))}
        </div>
      </section>

      {/* ================= STATISTIQUES ================= */}

      <section
        className="
        grid
        gap-5
        sm:grid-cols-2
        lg:grid-cols-4
        "
      >
        {[
          {
            icon: Package,
            value: "12 500+",
            label: "Produits disponibles",
          },

          {
            icon: Wheat,
            value: "1 800+",
            label: "Producteurs actifs",
          },

          {
            icon: TrendingUp,
            value: "95%",
            label: "Transactions réussies",
          },

          {
            icon: ShoppingCart,
            value: "24/7",
            label: "Marketplace ouverte",
          },
        ].map((item) => (
          <Card
            key={item.label}
            className="
            rounded-3xl
            border-0
            bg-gradient-to-br
            from-emerald-50
            via-white
            to-green-100
            shadow-sm
            "
          >
            <CardContent
              className="
              flex
              items-center
              gap-4
              p-6
              "
            >
              <div
                className="
                flex
                size-14
                items-center
                justify-center
                rounded-2xl
                bg-emerald-600
                text-white
                "
              >
                <item.icon className="size-7" />
              </div>

              <div>
                <p
                  className="
                  text-2xl
                  font-black
                  "
                >
                  {item.value}
                </p>

                <p
                  className="
                  text-sm
                  text-muted-foreground
                  "
                >
                  {item.label}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* ================= PRODUITS ================= */}

      <section>
        <div
          className="
          mb-8
          flex
          items-center
          justify-between
          "
        >
          <div>
            <Badge
              className="
              mb-3
              rounded-full
              bg-emerald-100
              text-emerald-700
              "
            >
              Produits agricoles
            </Badge>

            <h2
              className="
              text-3xl
              font-black
              tracking-tight
              sm:text-4xl
              "
            >
              Découvrez les annonces disponibles
            </h2>
          </div>
        </div>

        <div
          className="
          grid
          gap-8
          sm:grid-cols-2
          lg:grid-cols-3
          "
        >
          {results.map((listing) => (
            <article
              key={listing.id}
              className="
              group
              relative
              h-[480px]
              overflow-hidden
              rounded-[35px]
              shadow-xl
              transition-all
              duration-500
              hover:-translate-y-3
              hover:shadow-2xl
              "
            >
              {/* IMAGE PRODUIT */}

              {listing.image ? (
                <Image
                  src={listing.image}
                  alt={listing.title}
                  fill
                  className="
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-110
                  "
                />
              ) : (
                <div
                  className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-emerald-200
                  to-green-50
                  "
                />
              )}

              {/* OVERLAY */}

              <div
                className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/90
                via-black/30
                to-transparent
                "
              />

              {/* CATEGORIE */}

              <div
                className="
                absolute
                left-6
                top-6
                "
              >
                <Badge
                  className="
                  rounded-full
                  bg-white/90
                  text-emerald-700
                  "
                >
                  {listing.category}
                </Badge>
              </div>

              {/* PRIX */}

              <div
                className="
                absolute
                right-6
                top-6
                rounded-2xl
                bg-emerald-600
                px-5
                py-3
                text-white
                shadow-xl
                "
              >
                <p
                  className="
                  text-xl
                  font-black
                  "
                >
                  {listing.price}
                </p>

                <p
                  className="
                  text-xs
                  text-white/80
                  "
                >
                  {listing.unit}
                </p>
              </div>

              {/* CONTENU */}

              <div
                className="
                absolute
                bottom-0
                left-0
                right-0
                p-7
                text-white
                "
              >
                <p
                  className="
                  text-xs
                  uppercase
                  tracking-[3px]
                  text-white/70
                  "
                >
                  {listing.sellerType}
                </p>

                <h3
                  className="
                  mt-3
                  text-2xl
                  font-black
                  "
                >
                  {listing.title}
                </h3>

                <p
                  className="
                  mt-2
                  flex
                  items-center
                  gap-2
                  text-sm
                  text-white/80
                  "
                >
                  <MapPin className="size-4" />

                  {listing.location}
                </p>

                <p
                  className="
                  mt-2
                  text-sm
                  text-white/80
                  "
                >
                  Vendeur : {listing.seller}
                </p>

                <Button
                  asChild
                  size="lg"
                  className="
                  mt-6
                  h-14
                  w-full
                  rounded-2xl
                  bg-white
                  text-emerald-700
                  font-bold
                  hover:bg-emerald-50
                  "
                >
                  <Link href={`/marketplace/${listing.id}`}>
                    <Eye className="mr-2 size-5" />
                    Voir le produit
                    <ArrowRight
                      className="
                      ml-auto
                      size-5
                      "
                    />
                  </Link>
                </Button>
              </div>
            </article>
          ))}

          {results.length === 0 && (
            <Card
              className="
              col-span-full
              rounded-3xl
              "
            >
              <CardContent
                className="
                p-10
                text-center
                text-muted-foreground
                "
              >
                Aucun produit trouvé.
              </CardContent>
            </Card>
          )}
        </div>
      </section>
      {/* ================= FILTRES REGIONS ================= */}

      <section>
        <div
          className="
          flex
          flex-wrap
          gap-3
          "
        >
          {REGIONS.map((item) => (
            <Button
              key={item}
              size="lg"
              variant={region === item ? "default" : "outline"}
              onClick={() => setRegion(item)}
              className={cn(
                "rounded-full px-6 py-2 text-sm font-medium transition-all",
                region === item && "bg-bena-gradient text-white shadow-lg",
              )}
            >
              <MapPin className="mr-2 size-4" />

              {item}
            </Button>
          ))}
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}

      <section
        className="
        overflow-hidden
        rounded-[40px]
        bg-gradient-to-r
        from-emerald-700
        to-green-600
        "
      >
        <div
          className="
          flex
          flex-col
          items-center
          gap-6
          px-8
          py-14
          text-center
          text-white
          md:px-16
          "
        >
          <Badge
            className="
            rounded-full
            bg-white/20
            px-5
            py-2
            text-white
            backdrop-blur-xl
            "
          >
            Rejoignez BENA
          </Badge>

          <h2
            className="
            max-w-3xl
            text-3xl
            font-black
            leading-tight
            sm:text-5xl
            "
          >
            Développez votre activité agricole avec la marketplace BENA
          </h2>

          <p
            className="
            max-w-2xl
            text-lg
            text-white/80
            "
          >
            Publiez vos produits, trouvez de nouveaux clients et participez à la
            transformation numérique de l&apos;agriculture.
          </p>

          <Button
            asChild
            size="lg"
            variant="secondary"
            className="
            h-14
            rounded-2xl
            px-10
            text-base
            font-bold
            "
          >
            <Link href="/auth/inscription">
              Créer mon compte
              <ArrowRight
                className="
                ml-3
                size-5
                "
              />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
