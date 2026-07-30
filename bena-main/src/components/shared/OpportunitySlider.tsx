"use client";

import { ChevronLeft, ChevronRight, Calendar, MapPin } from "lucide-react";

import { TENDERS } from "@/lib/tenders";

type Props = {
  activeIndex: number;
  onChange: (index: number) => void;
};

export default function OpportunitySlider({ activeIndex, onChange }: Props) {
  const item = TENDERS[activeIndex];

  const next = () => {
    onChange(activeIndex === TENDERS.length - 1 ? 0 : activeIndex + 1);
  };

  const previous = () => {
    onChange(activeIndex === 0 ? TENDERS.length - 1 : activeIndex - 1);
  };

  return (
    <div
      className="
      relative
      min-h-[420px]
      overflow-hidden
      rounded-[35px]
      bg-gradient-to-br
      from-emerald-50
      via-white
      to-green-100
      p-6
      shadow-xl
      sm:p-8
      lg:h-[420px]
sm:h-[480px]
lg:h-[520px]
      "
    >
      {/* DECORATION */}

      <div
        className="
        absolute
        -right-20
        -top-20
        size-60
        rounded-full
        bg-emerald-200/40
        blur-3xl
        "
      />

      {/* CONTROLES */}

      <div
        className="
        absolute
        right-6
        top-6
        z-20
        flex
        gap-3
        "
      >
        <button
          onClick={previous}
          aria-label="Précédent"
          className="
          flex
          size-11
          items-center
          justify-center
          rounded-full
          border
          bg-white
          shadow-md
          transition-all
          hover:bg-emerald-600
          hover:text-white
          "
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={next}
          aria-label="Suivant"
          className="
          flex
          size-11
          items-center
          justify-center
          rounded-full
          border
          bg-white
          shadow-md
          transition-all
          hover:bg-emerald-600
          hover:text-white
          "
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* CONTENU */}

      <div
        key={activeIndex}
        className="
        relative
        z-10
        animate-slide-right
        pt-14
        "
      >
        <span
          className="
          text-xs
          font-bold
          uppercase
          tracking-[3px]
          text-emerald-600
          "
        >
          Opportunité agricole
        </span>

        <h2
          className="
          mt-5
          max-w-xl
          text-3xl
          font-black
          leading-tight
          tracking-tight
          sm:text-4xl
          "
        >
          {item.title}
        </h2>

        <p
          className="
          mt-5
          max-w-xl
          leading-7
          text-muted-foreground
          "
        >
          {item.description}
        </p>

        <div
          className="
          mt-8
          space-y-4
          "
        >
          <div
            className="
            flex
            items-center
            gap-3
            "
          >
            <Calendar
              size={20}
              className="
              text-emerald-600
              "
            />

            <span>{item.deadline}</span>
          </div>

          <div
            className="
            flex
            items-center
            gap-3
            "
          >
            <MapPin
              size={20}
              className="
              text-emerald-600
              "
            />

            <span>{item.region}</span>
          </div>
        </div>

        <div
          className="
          absolute
          bottom-0
          left-0
          right-0
          mt-10
          flex
          items-center
          justify-between
          "
        >
          <span
            className="
            font-semibold
            text-emerald-700
            "
          >
            {item.organization}
          </span>

          <span
            className="
            rounded-full
            bg-white
            px-4
            py-2
            text-sm
            text-muted-foreground
            shadow
            "
          >
            {activeIndex + 1}/{TENDERS.length}
          </span>
        </div>
      </div>
    </div>
  );
}
