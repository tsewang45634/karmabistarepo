import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/types";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, HomeValleyIcon, SatelliteIcon, UsersIcon } from "@/components/ui/icons";

type Highlight = { label: string; image: ImageAsset };

type IntroProps = {
  statement: string;
  title: string;
  body: string;
  highlights: Highlight[];
};

const trustPoints: { icon: ReactNode; label: string }[] = [
  { icon: <UsersIcon className="size-5" />, label: "Private & small groups" },
  { icon: <HomeValleyIcon className="size-5" />, label: "Born in Mustang" },
  { icon: <SatelliteIcon className="size-5" />, label: "Satellite phone on trek" },
];

/** Trust strip, a large statement, then a short pitch beside three photo cards. */
export function Intro({ statement, title, body, highlights }: IntroProps) {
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

        <p className="mt-16 text-center font-display text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink-950 sm:mt-20">
          {statement}
        </p>
        <Ornament />

        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2.2fr)] lg:items-center lg:gap-8">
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

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <li
                key={item.label}
                className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand-100 sm:aspect-[3/4]"
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent"
                />
                <p className="absolute bottom-5 left-5 font-display text-lg font-semibold tracking-[-0.01em] text-white">
                  {item.label}
                </p>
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
