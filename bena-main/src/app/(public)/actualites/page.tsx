import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { NEWS } from "@/lib/mock-data";

export const metadata = {
  title: "Actualités — BENA",
  description: "Les dernières nouvelles de l'écosystème agricole BENA.",
};

export default function ActualitesPage() {
  return (
    <div
      className="
      mx-auto
      max-w-7xl
      space-y-16
      px-4
      py-16
      sm:px-6
      "
    >
      {/* ================= HERO ================= */}

      <section
        className="
        relative
        overflow-hidden
        rounded-[42px]
        border
        border-emerald-100
        bg-gradient-to-br
        from-emerald-50
        via-white
        to-green-50
        px-8
        py-16
        shadow-xl
        lg:px-14
        "
      >
        {/* DECORATIONS */}

        <div
          className="
          absolute
          -right-20
          -top-20
          size-72
          rounded-full
          bg-emerald-200/30
          blur-3xl
          "
        />

        <div
          className="
          absolute
          -bottom-24
          -left-24
          size-80
          rounded-full
          bg-green-300/20
          blur-3xl
          "
        />

        <div className="relative z-10">
          <Badge
            className="
            mb-6
            rounded-full
            bg-emerald-100
            px-5
            py-2
            text-emerald-700
            "
          >
            📰 Actualités BENA
          </Badge>

          <h1
            className="
            max-w-4xl
            text-4xl
            font-black
            leading-tight
            tracking-tight
            sm:text-5xl
            lg:text-6xl
            "
          >
            Toute l&apos;actualité de
            <span
              className="
              block
              text-emerald-600
              "
            >
              l&apos;écosystème agricole BENA
            </span>
          </h1>

          <p
            className="
            mt-6
            max-w-3xl
            text-lg
            leading-8
            text-muted-foreground
            "
          >
            Retrouvez les dernières annonces, innovations agricoles,
            partenariats, événements et informations importantes publiées par
            les acteurs de la plateforme BENA.
          </p>

          <div
            className="
            mt-10
            flex
            flex-wrap
            gap-4
            "
          >
            <Button
              asChild
              size="lg"
              className="
              rounded-2xl
              bg-bena-gradient
              px-8
              font-semibold
              shadow-lg
              "
            >
              <Link href="/auth/inscription">
                Rejoindre BENA
                <ArrowRight
                  className="
                  ml-2
                  size-5
                  "
                />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="
              rounded-2xl
              px-8
              "
            >
              <Link href="/marketplace">Découvrir la marketplace</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ================= CARROUSEL INFORMATIONS ================= */}

      <section
        className="
        space-y-5
        "
      >
        <div
          className="
          flex
          items-center
          gap-3
          "
        >
          <Badge
            className="
            bg-red-500
            text-white
            "
          >
            EN DIRECT
          </Badge>

          <h2
            className="
            text-xl
            font-bold
            "
          >
            Dernières informations
          </h2>
        </div>

        <div
          className="
          overflow-hidden
          rounded-3xl
          border
          border-emerald-100
          bg-white
          py-5
          shadow-lg
          "
        >
          <div
            className="
            animate-marquee
            flex
            gap-16
            whitespace-nowrap
            px-8
            "
          >
            {[...NEWS, ...NEWS].map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="
                flex
                items-center
                gap-3
                "
              >
                <div
                  className="
                  size-3
                  rounded-full
                  bg-emerald-500
                  "
                />

                <span
                  className="
                  font-semibold
                  "
                >
                  {item.title}
                </span>

                <span className="text-muted-foreground">•</span>

                <span
                  className="
                  text-sm
                  text-muted-foreground
                  "
                >
                  {item.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GRID ACTUALITES ================= */}

      <section
        className="
        grid
        gap-8
        lg:grid-cols-12
        "
      >
        {/* ================= ARTICLE PRINCIPAL ================= */}

        {NEWS.slice(0, 1).map((article) => (
          <Card
            key={article.id}
            className="
  group
  overflow-hidden
  rounded-[40px]
  border
  border-emerald-100
  bg-white
  shadow-xl
  lg:col-span-7
  "
          >
            {/* IMAGE */}

            <div
              className="
    relative
    h-[360px]
    overflow-hidden
    "
            >
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width:1024px) 100vw,60vw"
                className="
      object-cover
      transition
      duration-700
      group-hover:scale-105
      "
              />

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
        bg-emerald-500
        px-4
        py-2
        text-white
        "
                >
                  {article.category}
                </Badge>
              </div>
            </div>

            {/* CONTENU ARTICLE */}

            <CardContent
              className="
    flex
    flex-col
    p-8
    "
            >
              <h2
                className="
      text-3xl
      font-black
      leading-tight
      "
              >
                {article.title}
              </h2>

              <p
                className="
      mt-4
      line-clamp-4
      text-base
      leading-7
      text-muted-foreground
      "
              >
                {article.excerpt}
              </p>

              {/* META */}

              <div
                className="
      mt-6
      flex
      items-center
      justify-between
      "
              >
                <div
                  className="
        flex
        items-center
        gap-3
        "
                >
                  <span
                    className={`
          grid
          size-10
          place-items-center
          rounded-full
          font-bold
          text-white
          ${article.color}
          `}
                  >
                    {article.initials}
                  </span>

                  <div>
                    <p
                      className="
            text-sm
            font-semibold
            "
                    >
                      {article.author}
                    </p>

                    <p
                      className="
            text-xs
            text-muted-foreground
            "
                    >
                      {article.date}
                    </p>
                  </div>
                </div>
              </div>

              {/* BOUTON */}

              <Button
                asChild
                className="
      mt-8
      w-fit
      rounded-xl
      bg-bena-gradient
      px-6
      font-semibold
      "
              >
                <Link href={`/actualites/${article.id}`}>
                  Lire l&apos;article
                  <ArrowRight
                    className="
          ml-2
          size-4
          "
                  />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}

        {/* ================= ARTICLES SECONDAIRES ================= */}

        <div
          className="
          flex
          flex-col
          gap-6
          lg:col-span-5
          "
        >
          {NEWS.slice(1, 5).map((article) => (
            <Card
              key={article.id}
              className="
              group
              overflow-hidden
              rounded-[28px]
              border
              border-emerald-100
              shadow-md
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-xl
              "
            >
              <CardContent
                className="
                flex
                gap-5
                p-5
                "
              >
                {/* IMAGE */}

                <div
                  className="
                  relative
                  h-28
                  w-32
                  shrink-0
                  overflow-hidden
                  rounded-2xl
                  "
                >
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="128px"
                    className="
                    object-cover
                    transition
                    duration-500
                    group-hover:scale-110
                    "
                  />
                </div>

                {/* CONTENU */}

                <div
                  className="
                  flex
                  flex-1
                  flex-col
                  "
                >
                  <Badge
                    className="
                    w-fit
                    rounded-full
                    bg-emerald-50
                    text-xs
                    text-emerald-700
                    "
                  >
                    {article.category}
                  </Badge>

                  <h3
                    className="
                    mt-2
                    line-clamp-2
                    text-base
                    font-bold
                    leading-snug
                    "
                  >
                    {article.title}
                  </h3>

                  <p
                    className="
                    mt-1
                    line-clamp-2
                    text-xs
                    text-muted-foreground
                    "
                  >
                    {article.excerpt}
                  </p>

                  <div
                    className="
                    mt-auto
                    flex
                    items-center
                    justify-between
                    pt-3
                    "
                  >
                    <span
                      className="
                      text-xs
                      text-muted-foreground
                      "
                    >
                      {article.date}
                    </span>

                    <ArrowRight
                      className="
                      size-4
                      text-emerald-600
                      transition
                      group-hover:translate-x-1
                      "
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}

      <section
        className="
        overflow-hidden
        rounded-[40px]
        bg-bena-gradient
        p-10
        text-white
        shadow-xl
        sm:p-14
        "
      >
        <div
          className="
          flex
          flex-col
          items-start
          justify-between
          gap-8
          lg:flex-row
          lg:items-center
          "
        >
          <div>
            <h2
              className="
              text-3xl
              font-black
              "
            >
              Restez connecté avec BENA
            </h2>

            <p
              className="
              mt-3
              max-w-xl
              text-white/90
              "
            >
              Découvrez les opportunités agricoles, les innovations et les
              initiatives qui transforment l&apos;écosystème.
            </p>
          </div>

          <Button
            asChild
            size="lg"
            variant="secondary"
            className="
            rounded-2xl
            px-8
            font-bold
            "
          >
            <Link href="/auth/inscription">
              Créer un compte
              <ArrowRight
                className="
                ml-2
                size-5
                "
              />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
