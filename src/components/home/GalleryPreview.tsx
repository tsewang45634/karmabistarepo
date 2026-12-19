import Image from "next/image";
import Link from "next/link";
import type { ImageAsset } from "@/types";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/utils/cn";

/** Four photos in an asymmetric grid, linking to the full gallery. */
export function GalleryPreview({ images }: { images: ImageAsset[] }) {
  const layout = [
    "sm:col-span-2 sm:row-span-2 aspect-[4/3] sm:aspect-auto",
    "aspect-[4/3]",
    "aspect-[4/3]",
    "sm:col-span-2 aspect-[4/3] sm:aspect-[21/9]",
  ];

  return (
    <section aria-labelledby="gallery-title" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="gallery-title"
            className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
          >
            Along the trail
          </h2>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-900"
          >
            View gallery
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>

        <ul className="reveal mt-10 grid gap-3 sm:grid-cols-4">
          {images.slice(0, 4).map((image, i) => (
            <li
              key={image.src}
              className={cn("relative overflow-hidden rounded-3xl bg-sand-100", layout[i])}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={
                  i === 0 || i === 3
                    ? "(min-width: 640px) 50vw, 100vw"
                    : "(min-width: 640px) 25vw, 100vw"
                }
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
