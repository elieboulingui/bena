"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import {
  Megaphone,
  Search,
  MapPin,
  CalendarClock,
  Users,
  ArrowRight,
  LogIn,
  Building2,
  WalletCards,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { TENDERS } from "@/lib/mock-data";

const TYPES = [
  "Tous",
  "Appel d'offres",
  "Marché",
  "Appel à projets",
  "Recrutement",
];

export default function TendersPage() {
  const [query, setQuery] = useState("");

  const [type, setType] = useState("Tous");

  const [openId, setOpenId] = useState<string | null>(null);

  const results = useMemo(
    () =>
      TENDERS.filter((t) => {
        const content = `${t.title}
          ${t.organization}
          ${t.region}
          ${t.description}`.toLowerCase();

        const matchQuery = content.includes(query.toLowerCase());

        const matchType = type === "Tous" || t.type === type;

        return matchQuery && matchType;
      }),
    [query, type],
  );

  const open = TENDERS.find((t) => t.id === openId) ?? null;

  return (
    <main
      className="
      mx-auto
      w-full
      max-w-7xl
      space-y-20
      px-5
      py-10
      sm:px-8
      "
    >
      {/* ================= HERO ================= */}

      <section
        className="
        relative
        min-h-[650px]
        overflow-hidden
        rounded-[45px]
        "
      >
        <Image
          src="/images/oportunité.png"
          alt="Opportunités agricoles BENA"
          fill
          priority
          sizes="100vw"
          className="
          object-contain
          object-center
          "
        />

        <div
          className="
          absolute
          inset-0
          bg-gradient-to-r
          from-black/70
          via-black/45
          to-black/20
          "
        />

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
              <Megaphone
                className="
                mr-2
                size-4
                "
              />
              Opportunités BENA
            </Badge>

            <h1
              className="
              max-w-4xl
              text-4xl
              font-black
              leading-tight
              tracking-tight
              text-white
              sm:text-5xl
              lg:text-6xl
              "
            >
              Découvrez les opportunités qui développent
              <span
                className="
                block
                text-emerald-400
                "
              >
                l&apos;agriculture africaine
              </span>
            </h1>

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
              Marchés publics, appels à projets, financements et collaborations
              pour les acteurs agricoles de l&apos;écosystème BENA.
            </p>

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
                font-bold
                shadow-xl
                hover:bg-emerald-600
                "
              >
                <Link href="/auth/connexion">
                  <LogIn
                    className="
                    mr-2
                    size-5
                    "
                  />
                  Se connecter pour postuler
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
                font-bold
                text-white
                backdrop-blur-md
                hover:bg-white
                hover:text-black
                "
              >
                <Link href="/auth/inscription">Créer un compte</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATISTIQUES ================= */}

      <section
        className="
        grid
        gap-6
        sm:grid-cols-2
        lg:grid-cols-4
        "
      >
        {[
          {
            icon: Megaphone,
            value: "250+",
            title: "Opportunités publiées",
          },

          {
            icon: Building2,
            value: "80+",
            title: "Organisations partenaires",
          },

          {
            icon: WalletCards,
            value: "15M FCFA",
            title: "Financements disponibles",
          },

          {
            icon: TrendingUp,
            value: "1200+",
            title: "Candidats inscrits",
          },
        ].map((item) => (
          <Card
            key={item.title}
            className="
            rounded-[30px]
            border-0
            bg-gradient-to-br
            from-emerald-50
            via-white
            to-green-100
            shadow-lg
            transition-all
            duration-300
            hover:-translate-y-2
            "
          >
            <CardContent
              className="
              flex
              items-center
              gap-5
              p-7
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
                <item.icon
                  className="
                  size-7
                  "
                />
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
                  {item.title}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
      {/* ================= RECHERCHE & FILTRES ================= */}

      <section
        className="
        space-y-6
        "
      >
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
            {/* Recherche */}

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
                placeholder="Rechercher une opportunité, une organisation..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="
                h-14
                rounded-2xl
                pl-14
                text-base
                "
              />
            </div>

            {/* TYPES */}

            <div
              className="
              flex
              flex-wrap
              gap-3
              "
            >
              {TYPES.map((item) => (
                <Button
                  key={item}
                  size="lg"
                  variant={type === item ? "default" : "outline"}
                  onClick={() => setType(item)}
                  className={
                    type === item
                      ? "rounded-full bg-bena-gradient px-7 shadow-lg"
                      : "rounded-full px-7"
                  }
                >
                  {item}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <div
        className="
  grid
  gap-6
  md:grid-cols-2
  xl:grid-cols-3
  "
      >
        {results.map((t) => (
          <Card
            key={t.id}
            className="
      group
      flex
      h-full
      flex-col
      overflow-hidden
      rounded-[28px]
      border
      border-emerald-100
      bg-white
      shadow-md
      transition-all
      duration-300
      hover:-translate-y-2
      hover:border-emerald-300
      hover:shadow-2xl
      "
          >
            {/* Barre supérieure */}

            <div
              className="
        h-1.5
        bg-bena-gradient
        "
            />

            <CardContent
              className="
        flex
        h-full
        flex-col
        p-6
        "
            >
              {/* HEADER */}

              <div
                className="
          flex
          items-start
          justify-between
          gap-3
          "
              >
                <Badge
                  className="
            rounded-full
            border-0
            bg-emerald-100
            px-3
            py-1
            text-xs
            font-semibold
            text-emerald-700
            "
                >
                  {t.type}
                </Badge>

                <div
                  className="
            flex
            items-center
            gap-1.5
            rounded-full
            bg-orange-50
            px-3
            py-1
            text-[11px]
            font-medium
            text-orange-700
            "
                >
                  <CalendarClock className="size-3.5" />
                  {t.deadline}
                </div>
              </div>

              {/* TITRE */}

              <button
                onClick={() => setOpenId(t.id)}
                className="
          mt-5
          text-left
          text-lg
          font-black
          leading-snug
          line-clamp-2
          transition-colors
          hover:text-emerald-600
          "
              >
                {t.title}
              </button>

              {/* DESCRIPTION */}

              <p
                className="
          mt-3
          line-clamp-2
          text-sm
          leading-6
          text-muted-foreground
          "
              >
                {t.description}
              </p>

              {/* INFORMATIONS */}

              <div
                className="
          mt-5
          rounded-2xl
          border
          border-emerald-100
          bg-gradient-to-br
          from-emerald-50
          via-white
          to-green-50
          p-4
          "
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className="
                flex
                items-center
                gap-2
                text-xs
                text-muted-foreground
                "
                    >
                      <Building2 className="size-4 text-emerald-600" />
                      Organisation
                    </span>

                    <span
                      className="
                max-w-[55%]
                truncate
                text-right
                text-sm
                font-semibold
                "
                    >
                      {t.organization}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span
                      className="
                flex
                items-center
                gap-2
                text-xs
                text-muted-foreground
                "
                    >
                      <MapPin className="size-4 text-emerald-600" />
                      Région
                    </span>

                    <span className="text-sm font-medium">{t.region}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span
                      className="
                flex
                items-center
                gap-2
                text-xs
                text-muted-foreground
                "
                    >
                      <WalletCards className="size-4 text-emerald-600" />
                      Budget
                    </span>

                    <span
                      className="
                text-sm
                font-bold
                text-emerald-700
                "
                    >
                      {t.budget ?? "Non précisé"}
                    </span>
                  </div>
                </div>
              </div>

              {/* FOOTER */}

              <div
                className="
          mt-5
          flex
          items-center
          justify-between
          border-t
          border-emerald-100
          pt-5
          "
              >
                <span
                  className="
            flex
            items-center
            gap-2
            text-xs
            text-muted-foreground
            "
                >
                  <Users className="size-4 text-emerald-600" />
                  {t.applicants} candidat(s)
                </span>

                <Button
                  size="sm"
                  onClick={() => setOpenId(t.id)}
                  className="
            rounded-xl
            bg-bena-gradient
            px-4
            font-semibold
            shadow-md
            transition-all
            hover:scale-105
            hover:shadow-xl
            "
                >
                  Voir
                  <ArrowRight
                    className="
              ml-2
              size-4
              "
                  />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {results.length === 0 && (
          <Card
            className="
      md:col-span-2
      xl:col-span-3
      rounded-[28px]
      border-2
      border-dashed
      border-emerald-200
      "
          >
            <CardContent
              className="
        flex
        flex-col
        items-center
        justify-center
        gap-4
        py-20
        text-center
        "
            >
              <Megaphone
                className="
          size-12
          text-emerald-600
          "
              />

              <h3
                className="
          text-2xl
          font-bold
          "
              >
                Aucune opportunité trouvée
              </h3>

              <p
                className="
          max-w-md
          text-muted-foreground
          "
              >
                Essayez de modifier vos critères de recherche ou sélectionnez
                une autre catégorie.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* ================= MODAL DETAILS ================= */}

      <Dialog
        open={Boolean(open)}
        onOpenChange={(value) => {
          if (!value) {
            setOpenId(null);
          }
        }}
      >
        <DialogContent
          className="
          max-h-[90vh]
          overflow-y-auto
          rounded-[32px]
          sm:max-w-xl
          "
        >
          {open && (
            <>
              <DialogHeader>
                <DialogTitle
                  className="
                  text-2xl
                  font-black
                  "
                >
                  {open.title}
                </DialogTitle>

                <DialogDescription>
                  {open.organization} • {open.region}
                </DialogDescription>
              </DialogHeader>

              <div
                className="
                space-y-6
                "
              >
                <p
                  className="
                  leading-relaxed
                  text-muted-foreground
                  "
                >
                  {open.description}
                </p>

                <div
                  className="
                  grid
                  gap-4
                  rounded-3xl
                  bg-muted/40
                  p-5
                  sm:grid-cols-2
                  "
                >
                  <div>
                    <p className="text-xs text-muted-foreground">Type</p>

                    <p className="font-bold">{open.type}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Échéance</p>

                    <p className="font-bold">{open.deadline}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Budget</p>

                    <p className="font-bold">{open.budget ?? "Non précisé"}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      Participants
                    </p>

                    <p className="font-bold">{open.applicants}</p>
                  </div>
                </div>

                <div>
                  <h4
                    className="
                    mb-3
                    font-bold
                    "
                  >
                    Critères d&apos;éligibilité
                  </h4>

                  <ul
                    className="
                    list-disc
                    space-y-2
                    pl-5
                    text-sm
                    text-muted-foreground
                    "
                  >
                    <li>Profil BENA vérifié</li>

                    <li>Documents administratifs conformes</li>

                    <li>Capacité technique et financière</li>
                  </ul>
                </div>
              </div>

              <DialogFooter>
                <Button
                  asChild
                  size="lg"
                  className="
                  rounded-2xl
                  bg-bena-gradient
                  "
                >
                  <Link href="/auth/connexion">
                    <LogIn className="mr-2 size-5" />
                    Se connecter pour postuler
                  </Link>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
