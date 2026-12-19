import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { RegionInfo } from "@/types";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, HomeValleyIcon, SatelliteIcon, UsersIcon } from "@/components/ui/icons";

type RegionCard = { region: RegionInfo; trekCount: number };

type IntroProps = {
  statement: string;
  title: string;
  body: string;
  regions: RegionCard[];
};

const trustPoints: { icon: ReactNode; label: string }[] = [
  { icon: <UsersIcon className="size-5" />, label: "Private & small groups" },
  { icon: <HomeValleyIcon className="size-5" />, label: "Born in Mustang" },
  { icon: <SatelliteIcon className="size-5" />, label: "Satellite phone on trek" },
];

/** Trust strip, a large statement, then a short pitch beside the regions Karma guides in. */
export function Intro({ statement, title, body, regions }: IntroProps) {
  return (
    <section aria-labelledby="intro-title" className="bg-sand-50 pb-20 pt-10 sm:pb-28">
      <Container>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-ink-800 sm:gap-x-0">
          {trustPoints.map((point, i) => (
            <li
              key={point.label}
              className={
                i > 0
                  ? "flex items-center gap-2 sm:border-l sm:border-sand-300 sm:pl-8 sm:ml-8"
                  : "flex items-center gap-2"
              }
            >
              <span className="text-forest-700">{point.icon}</span>
              {point.label}
            </li>
          ))}
        </ul>

        <p className="reveal mt-16 text-center font-display text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink-950 sm:mt-20">
          {statement}
        </p>
        <Ornament />

        <div className="reveal mt-16 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:items-start lg:gap-8">
          <div>
            <h2
              id="intro-title"
              className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
            >
              {title}
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-600">{body}</p>
            <ButtonLink href="/contact" className="mt-8">
              Plan a trip
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2">
            {regions.map(({ region, trekCount }) => (
              <li key={region.region}>
                <Link
                  href={`/treks#${region.region}`}
                  className="group block rounded-3xl focus-visible:outline-offset-4"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand-100">
                    <Image
                      src={region.image.src}
                      alt={region.image.alt}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-gentle group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-950 backdrop-blur">
                      {trekCount} {trekCount === 1 ? "trek" : "treks"}
                    </span>
                  </div>
                  <h3 className="mt-5 flex items-center justify-between font-display text-2xl font-semibold tracking-[-0.025em]">
                    {region.name}
                    <ArrowRightIcon className="size-5 text-forest-700 transition-transform group-hover:translate-x-1" />
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-600">
                    {region.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** Thin line with a ring in the middle, under the statement. */
function Ornament() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 20"
      className="mx-auto mt-6 h-5 w-60 text-forest-700"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M0 10h110M130 10h110" strokeOpacity="0.45" />
      <circle cx="120" cy="10" r="8" />
    </svg>
  );
}
