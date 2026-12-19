import Image from "next/image";
import Link from "next/link";
import type { Trek } from "@/types";
import { Container } from "@/components/ui/Container";
import { ChevronRightIcon } from "@/components/ui/icons";
import { formatRegion } from "@/utils/format";

type Props = Pick<Trek, "name" | "region" | "destination" | "summary" | "image">;

/** Photo header for a trek page: breadcrumb, name, destination and summary over the image. */
export function TrekHero({ name, region, destination, summary, image }: Props) {
  return (
    <section
      aria-labelledby="trek-title"
      className="relative isolate flex min-h-[30rem] items-end overflow-hidden bg-ink-950 md:min-h-[min(72svh,44rem)]"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.25),rgb(0_0_0/0.05)_35%,rgb(0_0_0/0.65))]"
      />

      <Container className="pb-12 pt-24 sm:pb-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/80">
            <li>
              <Link href="/treks" className="hover:text-white hover:underline">
                Treks
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRightIcon className="size-3.5" />
            </li>
            <li>{formatRegion(region)}</li>
          </ol>
        </nav>

        <h1
          id="trek-title"
          className="mt-4 max-w-4xl font-display text-[clamp(2.75rem,7vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-white"
        >
          {name}
        </h1>
        <p className="mt-4 text-base font-medium text-white/85">{destination}</p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">{summary}</p>

        {image.credit && (
          <p className="mt-8 text-xs text-white/60 sm:absolute sm:bottom-4 sm:right-8 sm:mt-0">
            Photo:{" "}
            <a href={image.creditUrl} className="underline-offset-2 hover:underline">
              {image.credit}
            </a>
          </p>
        )}
      </Container>
    </section>
  );
}
