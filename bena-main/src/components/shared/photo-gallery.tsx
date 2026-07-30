"use client";

import Image from "next/image";
import { ChevronUp, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/lib/gallery";

type Props = {
  activeIndex: number;
  onChange?: (index: number) => void;
  photos?: GalleryPhoto[];
  className?: string;
};

export function PhotoGallery({
  activeIndex,
  onChange,
  photos = GALLERY_PHOTOS,
  className,
}: Props) {
  const photo = photos[activeIndex];

  const next = () => {
    const nextIndex = activeIndex === photos.length - 1 ? 0 : activeIndex + 1;

    onChange?.(nextIndex);
  };

  const previous = () => {
    const previousIndex =
      activeIndex === 0 ? photos.length - 1 : activeIndex - 1;

    onChange?.(previousIndex);
  };

  return (
    <div
      className={cn(
        `
        relative
        min-h-[420px]
        overflow-hidden
        rounded-[35px]
        bg-black
        shadow-2xl
        sm:h-[420px]
sm:h-[480px]
lg:h-[520px]
        `,
        className,
      )}
    >
      {/* IMAGE */}

      <div
        className="
relative
h-[420px]
sm:h-[480px]
lg:h-[520px]
"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          priority
          sizes="(max-width:8000px) 100vw, 50vw"
          className="
  object-contain
  bg-black
  "
          fill
        />

        {/* OVERLAY */}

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

        {/* TEXTE IMAGE */}

        <div
          className="
          absolute
          bottom-8
          left-8
          right-8
          text-white
          "
        >
          <h3
            className="
            text-2xl
            font-bold
            sm:text-3xl
            "
          >
            {photo.caption}
          </h3>

          <p
            className="
            mt-2
            text-sm
            text-white/80
            sm:text-base
            "
          >
            BENA accompagne les producteurs directement sur le terrain.
          </p>
        </div>
      </div>

      {/* CONTROLES */}

      <div
        className="
        absolute
        right-6
        top-1/2
        z-20
        flex
        -translate-y-1/2
        flex-col
        gap-3
        "
      >
        <button
          onClick={previous}
          className="
          flex
          size-12
          items-center
          justify-center
          rounded-full
          bg-white/20
          text-white
          backdrop-blur-xl
          transition-all
          hover:bg-emerald-600
          "
        >
          <ChevronUp />
        </button>

        <button
          onClick={next}
          className="
          flex
          size-12
          items-center
          justify-center
          rounded-full
          bg-white/20
          text-white
          backdrop-blur-xl
          transition-all
          hover:bg-emerald-600
          "
        >
          <ChevronDown />
        </button>
      </div>

      {/* INDICATEUR */}

      <div
        className="
        absolute
        left-6
        top-6
        z-20
        rounded-full
        bg-black/40
        px-4
        py-2
        text-sm
        text-white
        backdrop-blur-md
        "
      >
        {activeIndex + 1}/{photos.length}
      </div>
    </div>
  );
}
