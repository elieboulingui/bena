"use client";

import Image from "next/image";
import { useState } from "react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/lib/gallery";
import { cn } from "@/lib/utils";

type PhotoGalleryProps = {
  photos?: GalleryPhoto[];
  className?: string;
  columns?: 2 | 3 | 4;
  loading?: boolean;
};

export function PhotoGallery({
  photos = GALLERY_PHOTOS,
  className,
  columns = 4,
  loading = false,
}: PhotoGalleryProps) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  }[columns];

  if (loading) {
    return (
      <div className={cn("grid grid-cols-1 gap-4", cols, className)}>
        {Array.from({ length: columns === 2 ? 2 : columns === 3 ? 3 : 4 }).map((_, i) => (
          <div
            key={i}
            className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-card"
          >
            <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-muted to-muted/50" />
            <div className="absolute inset-x-0 bottom-0 space-y-2 p-3">
              <div className="h-3 w-2/3 animate-pulse rounded bg-white/40" />
              <div className="h-2 w-1/3 animate-pulse rounded bg-white/25" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-1 gap-4", cols, className)}>
      {photos.map((p) => (
        <GalleryItem key={p.src} photo={p} />
      ))}
    </div>
  );
}

function GalleryItem({ photo }: { photo: GalleryPhoto }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className="group relative overflow-hidden rounded-xl border bg-card shadow-sm bena-card-hover">
      <div className="relative aspect-[4/3]">
        {!loaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-muted to-muted/50" />
        )}
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          onLoad={() => setLoaded(true)}
          className={cn(
            "object-cover transition-transform duration-300 group-hover:scale-105",
            loaded ? "opacity-100" : "opacity-0"
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />
        <figcaption className="absolute inset-x-0 bottom-0 p-3 text-sm font-medium text-white">
          {photo.caption}
        </figcaption>
      </div>
    </figure>
  );
}
