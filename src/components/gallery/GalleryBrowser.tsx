"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryCategory, GalleryImage } from "@/types";
import { cn } from "@/utils/cn";
import { Lightbox } from "./Lightbox";

type Props = {
  images: GalleryImage[];
  categories: { id: GalleryCategory; label: string }[];
};

/** Category filter, a masonry grid of photos, and the full-screen viewer. */
export function GalleryBrowser({ images, categories }: Props) {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());

  const shown = filter === "all" ? images : images.filter((image) => image.category === filter);
  const filters = [
    { id: "all" as const, label: "All", count: images.length },
    ...categories
      .map((c) => ({ ...c, count: images.filter((image) => image.category === c.id).length }))
      .filter((c) => c.count > 0),
  ];

  const close = () => {
    const last = openIndex !== null ? shown[openIndex] : null;
    setOpenIndex(null);
    // Return focus to the photo that was open (it may differ from the one clicked).
    if (last) requestAnimationFrame(() => triggerRefs.current.get(last.id)?.focus());
  };

  return (
    <>
      <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              aria-label={`${f.label}, ${f.count} photos`}
              onClick={() => setFilter(f.id)}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700",
                active
                  ? "bg-forest-900 text-white"
                  : "bg-white text-ink-800 ring-1 ring-sand-200 hover:bg-sand-100",
              )}
            >
              {f.label}
              <span className={cn("tabular-nums", active ? "text-white/70" : "text-ink-600")}>
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} photos
      </p>

      <ul className="mt-8 columns-1 gap-3 sm:columns-2 lg:columns-3 [&>li]:mb-3">
        {shown.map((image, i) => (
          <li key={image.id} className="break-inside-avoid">
            <button
              type="button"
              ref={(el) => {
                if (el) triggerRefs.current.set(image.id, el);
                else triggerRefs.current.delete(image.id);
              }}
              onClick={() => setOpenIndex(i)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-sand-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
              aria-label={`View larger: ${image.alt}`}
            >
              <Image
                src={image.src}
                alt=""
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/70 to-transparent p-4 pt-12 text-left text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                {image.caption ?? image.alt}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox images={shown} index={openIndex} onChange={setOpenIndex} onClose={close} />
    </>
  );
}
