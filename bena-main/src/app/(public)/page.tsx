"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { ArrowRight, Quote, Sprout, Network } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import OpportunitySlider from "@/components/shared/OpportunitySlider";
import { PhotoGallery } from "@/components/shared/photo-gallery";

import { LISTINGS, PARTNERS, TESTIMONIALS } from "@/lib/mock-data";

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <main className="flex flex-col overflow-hidden">
      {/* ================= HERO ================= */}

      <section
        className="
        relative
        min-h-[calc(100vh-80px)]
        overflow-hidden
        bg-background
        "
      >
        <div
          className="
          absolute
          inset-y-0
          right-0
          w-full
          lg:w-[58%]
          "
        >
          <Image
            src="/images/hero-agriculture.jpg.jpeg"
            alt="Agriculture BENA"
            fill
            priority
            className="
            object-cover
            object-center
            "
          />

          <div
            className="
            absolute
            inset-0
            bg-gradient-to-r
            from-background
            via-background/85
            via-40%
            to-transparent
            "
          />
        </div>

        <div
          className="
          relative
          z-10
          mx-auto
          flex
          min-h-[calc(100vh-80px)]
          max-w-7xl
          items-center
          px-5
          sm:px-6
          lg:px-8
          "
        >
          <div
            className="
            max-w-xl
            rounded-[32px]
            border
            border-white/20
            bg-background/70
            p-7
            shadow-2xl
            backdrop-blur-xl
            sm:p-10
            "
          >
            <Badge
              className="
              mb-5
              rounded-full
              bg-primary/10
              px-4
              py-2
              text-primary
              "
            >
              Plateforme agricole numérique
            </Badge>

            <h1
              className="
              text-4xl
              font-black
              leading-[1.05]
              tracking-tight
              sm:text-5xl
              lg:text-6xl
              "
            >
              Connectons
              <span className="text-primary"> l&apos;agriculture</span> pour
              nourrir demain.
            </h1>

            <p
              className="
              mt-5
              text-base
              leading-relaxed
              text-muted-foreground
              sm:text-lg
              "
            >
              BENA connecte producteurs, acheteurs, fournisseurs et institutions
              pour construire une agriculture plus performante.
            </p>

            <div
              className="
              mt-7
              flex
              flex-col
              gap-3
              sm:flex-row
              "
            >
              <Button
                asChild
                size="lg"
                className="
                rounded-xl
                bg-bena-gradient
                "
              >
                <Link href="/auth/inscription">
                  Créer un compte
                  <ArrowRight
                    className="
                    ml-2
                    size-4
                    "
                  />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="
                rounded-xl
                "
              >
                <Link href="/marketplace">Découvrir BENA</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MARKETPLACE ================= */}

      <section
        className="
        relative
        -mt-10
        rounded-t-[45px]
        bg-background
        px-5
        pb-16
        pt-20
        shadow-[0_-20px_50px_rgba(0,0,0,0.08)]
        sm:px-6
        lg:px-8
        "
      >
        <div
          className="
          mx-auto
          max-w-7xl
          "
        >
          <div
            className="
            mb-10
            flex
            flex-col
            gap-5
            lg:flex-row
            lg:items-end
            lg:justify-between
            "
          >
            <div>
              <Badge
                className="
    rounded-full
    bg-emerald-100
    px-5
    py-2
    text-sm
    font-semibold
    text-emerald-700
    "
              >
                Marketplace
              </Badge>

              <h2
                className="
                max-w-3xl
                text-3xl
                font-bold
                tracking-tight
                sm:text-4xl
                lg:text-5xl
                "
              >
                Achetez et vendez
                <span className="text-emerald-600">
                  {" "}
                  vos produits agricoles
                </span>
              </h2>

              <p
                className="
                mt-4
                max-w-2xl
                text-muted-foreground
                sm:text-lg
                "
              >
                Une place de marché moderne reliant producteurs, coopératives,
                fournisseurs et acheteurs.
              </p>
            </div>

            <Button
              asChild
              size="lg"
              className="
              rounded-full
              bg-emerald-600
              text-white
              transition-all
              hover:scale-105
              hover:bg-emerald-700
              "
            >
              <Link href="/marketplace">
                Voir la marketplace
                <ArrowRight
                  className="
                  ml-2
                  size-4
                  "
                />
              </Link>
            </Button>
          </div>

          <div
            className="
            grid
            gap-6
            md:grid-cols-2
            lg:grid-cols-3
            "
          >
            {LISTINGS.slice(0, 3).map((listing) => (
              <article
                key={listing.id}
                className="
                group
                relative
                h-[400px]
                overflow-hidden
                rounded-[30px]
                shadow-xl
                transition-all
                duration-500
                hover:-translate-y-2
                hover:shadow-2xl
                "
              >
                {listing.image ? (
                  <Image
                    src={listing.image as string}
                    alt={listing.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="
  object-cover
  transition-transform
  duration-200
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

                <div
                  className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/80
                  via-black/20
                  to-transparent
                  "
                />

                <div
                  className="
                  absolute
                  right-5
                  top-5
                  rounded-2xl
                  bg-white/20
                  px-5
                  py-3
                  text-white
                  backdrop-blur-xl
                  "
                >
                  <strong className="text-xl">{listing.price}</strong>

                  <p className="text-xs">{listing.unit}</p>
                </div>
                <div
                  className="
                  absolute
                  bottom-0
                  left-0
                  right-0
                  p-6
                  text-white
                  "
                >
                  <span
                    className="
                    text-xs
                    uppercase
                    tracking-[3px]
                    text-white/70
                    "
                  >
                    {listing.sellerType}
                  </span>

                  <h3
                    className="
                    mt-3
                    text-2xl
                    font-bold
                    "
                  >
                    {listing.seller}
                  </h3>

                  <p
                    className="
                    mt-2
                    text-sm
                    text-white/80
                    "
                  >
                    📍 {listing.location}
                  </p>

                  <div
                    className="
                    mt-5
                    flex
                    items-center
                    justify-between
                    "
                  >
                    <div>
                      <p className="text-sm text-white/80">
                        {listing.quantity}
                      </p>

                      <span
                        className="
                        mt-2
                        inline-flex
                        rounded-full
                        bg-emerald-500
                        px-3
                        py-1
                        text-xs
                        font-medium
                        "
                      >
                        {listing.availability}
                      </span>
                    </div>

                    <Link
                      href={`/marketplace/${listing.id}`}
                      className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-full
                      bg-white
                      text-emerald-600
                      transition-all
                      hover:scale-110
                      "
                    >
                      <ArrowRight
                        className="
                        size-5
                        "
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BENA TERRAIN ================= */}

      <section
        className="
        overflow-hidden
        px-5
        py-16
        sm:px-6
        lg:px-8
        lg:py-20
        "
      >
        <div
          className="
          mx-auto
          max-w-7xl
          "
        >
          <div
            className="
            mb-10
            text-center
            "
          >
            <div
              className="
mb-4
flex
justify-center
"
            >
              <span
                className="
    rounded-full
    bg-emerald-100
    px-5
    py-2
    text-sm
    font-semibold
    text-emerald-700
    "
              >
                BENA IMPACT
              </span>
            </div>
            <h2
              className="
              text-3xl
              font-bold
              tracking-tight
              sm:text-4xl
              lg:text-5xl
              "
            >
              BENA au cœur du terrain
            </h2>

            <p
              className="
              mx-auto
              mt-4
              max-w-3xl
              text-muted-foreground
              sm:text-lg
              "
            >
              Des opportunités agricoles, des producteurs et des initiatives
              concrètes réunis au même endroit.
            </p>
          </div>

          <div
            className="
            grid
            gap-6
            lg:grid-cols-2
            "
          >
            <OpportunitySlider
              activeIndex={activeIndex}
              onChange={setActiveIndex}
            />

            <PhotoGallery activeIndex={activeIndex} onChange={setActiveIndex} />
          </div>
        </div>
      </section>

      {/* ================= TEMOIGNAGES ================= */}

      <section
        className="
        bg-muted/30
        px-5
        py-14
        sm:px-6
        lg:px-8
        "
      >
        <div
          className="
          mx-auto
          max-w-7xl
          "
        >
          <h2
            className="
            mb-8
            text-center
            text-3xl
            font-bold
            "
          >
            Ils utilisent BENA
          </h2>

          <div
            className="
            grid
            gap-5
            md:grid-cols-3
            "
          >
            {TESTIMONIALS.map((item) => (
              <Card
                key={item.name}
                className="
                rounded-3xl
                border-0
                shadow-sm
                transition-all
                hover:-translate-y-1
                hover:shadow-lg
                "
              >
                <CardContent
                  className="
                  p-6
                  "
                >
                  <Quote
                    className="
                    size-8
                    text-green-600/40
                    "
                  />

                  <p
                    className="
                    mt-4
                    text-sm
                    leading-relaxed
                    "
                  >
                    {item.text}
                  </p>

                  <div
                    className="
                    mt-6
                    flex
                    items-center
                    gap-3
                    "
                  >
                    <div
                      className={`
                      grid
                      size-11
                      place-items-center
                      rounded-full
                      font-bold
                      text-white
                      ${item.color}
                      `}
                    >
                      {item.initials}
                    </div>

                    <div>
                      <p className="font-semibold">{item.name}</p>

                      <p
                        className="
                        text-xs
                        text-muted-foreground
                        "
                      >
                        {item.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PARTENAIRES ================= */}

      <section
        className="
        px-5
        py-12
        sm:px-6
        lg:px-8
        "
      >
        <div
          className="
          mx-auto
          max-w-7xl
          "
        >
          <h2
            className="
            mb-7
            text-center
            text-2xl
            font-bold
            "
          >
            Partenaires officiels
          </h2>
          <div
            className="
  grid
  grid-cols-2
  gap-5
  sm:grid-cols-3
  lg:grid-cols-5
  "
          >
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="
      flex
      h-32
      flex-col
      items-center
      justify-center
      rounded-3xl
      border
      bg-white
      p-5
      shadow-sm
      transition-all
      duration-300
      hover:-translate-y-2
      hover:shadow-xl
      "
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={70}
                  height={70}
                  className="
        object-contain
        "
                />

                <p
                  className="
        mt-4
        text-center
        text-sm
        font-semibold
        "
                >
                  {partner.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}

      <section
        className="
        mx-auto
        w-full
        max-w-7xl
        px-5
        pb-14
        sm:px-6
        lg:px-8
        "
      >
        <Card
          className="
          overflow-hidden
          rounded-[35px]
          border-0
          bg-green-700
          text-white
          "
        >
          <CardContent
            className="
            flex
            flex-col
            items-center
            gap-5
            p-8
            text-center
            sm:p-12
            "
          >
            <Sprout
              className="
              size-12
              "
            />

            <h2
              className="
              text-3xl
              font-bold
              "
            >
              Rejoignez BENA aujourd&apos;hui
            </h2>

            <p
              className="
              max-w-xl
              text-white/80
              "
            >
              Créez votre compte et participez à la transformation numérique de
              l&apos;agriculture.
            </p>

            <Button
              asChild
              size="lg"
              variant="secondary"
              className="rounded-xl"
            >
              <Link href="/auth/inscription">
                Commencer maintenant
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
      </section>
    </main>
  );
}
