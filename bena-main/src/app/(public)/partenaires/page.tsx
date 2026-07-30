import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Landmark,
  Network,
  ShieldCheck,
  Sprout,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import Image from "next/image";

const CATEGORIES = [
  {
    icon: Sprout,
    title: "Producteurs",
    text: "Exploitants agricoles, coopératives et organisations rurales.",
  },
  {
    icon: Building2,
    title: "Entreprises",
    text: "Transformateurs, distributeurs, fournisseurs d'intrants et agro-industries.",
  },
  {
    icon: Landmark,
    title: "Finance",
    text: "Banques, microfinances et organismes de financement agricole.",
  },
  {
    icon: ShieldCheck,
    title: "Institutions",
    text: "Ministères, ONG, assurances et partenaires techniques.",
  },
];

export const metadata = {
  title: "Partenaires — BENA",
  description:
    "Découvrez les partenaires qui participent au développement de l'écosystème agricole BENA.",
};
const PARTNERS_DETAILS = [
  {
    name: "Ministère de l'Agriculture",
    description: "Institution publique chargée du développement agricole",
    logo: "/images/partners/ministere.png",
  },
  {
    name: "INERA",
    description: "Institut National de Recherche Agricole",
    logo: "/images/partners/LogoINERA.jpg",
  },
  {
    name: "Banque du Faso",
    description: "Partenaire financier pour les acteurs agricoles",
    logo: "/images/partners/banque.jpg",
  },
  {
    name: "ONG Terre Verte",
    description: "Organisation engagée dans le développement rural",
    logo: "/images/partners/ong.jpg",
  },
  {
    name: "FENACOM",
    description: "Fédération des acteurs de la coopération agricole",
    logo: "/images/partners/fena.png",
  },
];

export default function PartenairesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-24 px-6 py-14">
      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section
        className="
        relative
        overflow-hidden
        rounded-[42px]
        border
        border-emerald-100
        bg-gradient-to-br
        from-white
        via-emerald-50
        to-green-100
        px-8
        py-20
        shadow-xl
        lg:px-16
        "
      >
        {/* Blur */}

        <div className="absolute -left-24 -bottom-24 size-72 rounded-full bg-emerald-300/30 blur-3xl" />

        <div className="absolute -right-24 -top-24 size-80 rounded-full bg-green-300/20 blur-3xl" />

        <div className="relative z-10 max-w-4xl">
          <Badge
            className="
            rounded-full
            border-0
            bg-emerald-100
            px-5
            py-2
            text-emerald-700
            "
          >
            🤝 Réseau BENA
          </Badge>

          <h1
            className="
            mt-7
            text-5xl
            font-black
            leading-tight
            tracking-tight
            lg:text-6xl
            "
          >
            Ensemble,
            <span className="block text-emerald-600">nous développons</span>
            l&apos;agriculture de demain.
          </h1>

          <p
            className="
            mt-8
            max-w-3xl
            text-lg
            leading-8
            text-muted-foreground
            "
          >
            BENA rassemble producteurs, coopératives, entreprises, institutions
            financières, ONG et partenaires publics afin de créer un écosystème
            numérique performant au service de l&apos;agriculture gabonaise.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="
              rounded-2xl
              bg-bena-gradient
              px-8
              shadow-lg
              "
            >
              <Link href="/auth/inscription">
                Devenir partenaire
                <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="
              rounded-2xl
              px-8
              "
            >
              <Link href="/marketplace">Explorer BENA</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* INTRO */}
      {/* ================================================= */}

      <section
        className="
        mx-auto
        max-w-4xl
        text-center
        "
      >
        <Badge
          className="
          rounded-full
          bg-emerald-50
          text-emerald-700
          "
        >
          Notre réseau
        </Badge>

        <h2
          className="
          mt-5
          text-4xl
          font-black
          "
        >
          Un écosystème unique
        </h2>

        <p
          className="
          mx-auto
          mt-5
          max-w-3xl
          text-lg
          leading-8
          text-muted-foreground
          "
        >
          Chaque partenaire apporte son expertise afin d&apos;accompagner les
          producteurs, faciliter l&apos;accès au financement, améliorer la
          commercialisation et accélérer la transformation digitale du secteur
          agricole.
        </p>
      </section>
      {/* ================================================= */}
      {/* CATÉGORIES */}
      {/* ================================================= */}

      <section
        className="
        grid
        gap-6
        md:grid-cols-2
        "
      >
        {CATEGORIES.map((item) => (
          <Card
            key={item.title}
            className="
            group
            overflow-hidden
            rounded-[32px]
            border
            border-emerald-100
            bg-white
            shadow-md
            transition-all
            duration-500
            hover:-translate-y-2
            hover:border-emerald-200
            hover:shadow-2xl
            "
          >
            <CardContent className="p-8">
              <div
                className="
                flex
                items-start
                gap-5
                "
              >
                <div
                  className="
                  flex
                  size-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-emerald-500
                  to-green-600
                  text-white
                  shadow-lg
                  transition
                  duration-500
                  group-hover:rotate-6
                  "
                >
                  <item.icon className="size-8" />
                </div>

                <div className="flex-1">
                  <h3
                    className="
                    text-2xl
                    font-bold
                    transition-colors
                    group-hover:text-emerald-600
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                    mt-3
                    leading-7
                    text-muted-foreground
                    "
                  >
                    {item.text}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* ================================================= */}
      {/* PARTENAIRES */}
      {/* ================================================= */}

      {/* ================================================= */}
      {/* LOGOS PARTENAIRES */}
      {/* ================================================= */}

      <div
        className="
    mt-14
    flex
    flex-wrap
    justify-center
    gap-6
  "
      >
        {PARTNERS_DETAILS.map((partner) => (
          <div
            key={partner.name}
            className="
        group
        flex
        w-[260px]
        items-center
        gap-4
        rounded-3xl
        border
        border-emerald-100
        bg-white
        p-5
        shadow-sm
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-emerald-300
        hover:shadow-xl
      "
          >
            {/* LOGO */}

            <div
              className="
          flex
          size-20
          shrink-0
          items-center
          justify-center
          rounded-2xl
          bg-emerald-50
          p-3
          transition
          duration-500
          group-hover:bg-emerald-600
        "
            >
              {partner.logo ? (
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={70}
                  height={70}
                  className="
              size-14
              object-contain
              transition
              duration-500
              group-hover:scale-110
            "
                />
              ) : (
                <Network
                  className="
              size-10
              text-emerald-600
              transition
              group-hover:text-white
            "
                />
              )}
            </div>

            {/* INFORMATIONS */}

            <div
              className="
          flex
          flex-col
        "
            >
              <h3
                className="
            text-sm
            font-bold
            text-gray-800
            transition
            group-hover:text-emerald-600
          "
              >
                {partner.name}
              </h3>

              {partner.description && (
                <p
                  className="
              mt-1
              text-xs
              leading-5
              text-muted-foreground
            "
                >
                  {partner.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      {/* ================================================= */}
      {/* CALL TO ACTION FINAL */}
      {/* ================================================= */}

      <section
        className="
  relative
  py-24
  bg-white
"
      >
        <div
          className="
    mx-auto
    max-w-3xl
    text-center
    "
        >
          <Badge
            className="
      rounded-full
      bg-emerald-50
      text-emerald-700
      px-4
      py-1
      text-sm
      font-medium
      "
          >
            Rejoignez BENA
          </Badge>

          <h2
            className="
      mt-6
      text-4xl
      font-extrabold
      tracking-tight
      text-gray-900
      md:text-6xl
      "
          >
            L’agriculture de demain commence avec
            <span className="text-emerald-600"> vous</span>
          </h2>

          <p
            className="
      mx-auto
      mt-6
      max-w-xl
      text-lg
      leading-8
      text-gray-600
      "
          >
            Producteurs, coopératives et entreprises : rejoignez une plateforme
            qui connecte tout l’écosystème agricole.
          </p>

          <div
            className="
      mt-10
      flex
      justify-center
      "
          >
            <Button
              size="lg"
              className="
        group
        rounded-full
        bg-emerald-600
        px-8
        py-4
        text-white
        font-semibold
        shadow-md
        transition-all
        hover:bg-emerald-700
      "
            >
              Commencer maintenant
              <ArrowRight
                className="
          ml-3
          size-5
          transition-transform
          group-hover:translate-x-1
          "
              />
            </Button>
          </div>

          <div
            className="
      mt-12
      flex
      flex-wrap
      justify-center
      gap-x-6
      gap-y-2
      text-sm
      text-gray-400
      "
          >
            <span>Producteurs</span>
            <span>•</span>
            <span>Coopératives</span>
            <span>•</span>
            <span>Entreprises</span>
            <span>•</span>
            <span>Institutions</span>
          </div>
        </div>
      </section>
    </div>
  );
}
