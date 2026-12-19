import Image from "next/image";
import Link from "next/link";
import type { TrekSummary } from "@/types";
import { ArrowRightIcon, CalendarIcon, MountainIcon } from "@/components/ui/icons";
import {
  formatAltitude,
  formatDifficulty,
  formatDuration,
  formatPrice,
  formatSeasonShort,
} from "@/utils/format";
import { cn } from "@/utils/cn";

/**
 * Trek package card: name and destination on top, photo with duration and
 * activities, then price and a "View details" link. Missing details show as
 * "on request" rather than being guessed. `showSummary` adds the short
 * description, for pages where travellers are comparing treks.
 */
export function TrekCard({
  trek,
  className,
  showSummary = false,
}: {
  trek: TrekSummary;
  className?: string;
  showSummary?: boolean;
}) {
  const facts = [
    trek.bestSeasons.length > 0 && trek.bestSeasons.map(formatSeasonShort).join(", "),
    trek.maxAltitudeM && `Max ${formatAltitude(trek.maxAltitudeM)}`,
    trek.difficulty && formatDifficulty(trek.difficulty),
  ].filter(Boolean);

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-3xl bg-white p-3 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-12px_rgb(0_0_0/0.12)] ring-1 ring-sand-200 transition-shadow duration-300 hover:shadow-[0_2px_4px_rgb(0_0_0/0.05),0_18px_40px_-16px_rgb(0_0_0/0.25)]",
        className,
      )}
    >
      {/* flex-1 keeps photos aligned across a row when names or places wrap. */}
      <div className="flex flex-1 items-start justify-between gap-3 px-2 pb-3 pt-2">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">
            <Link
              href={`/treks/${trek.slug}`}
              className="after:absolute after:inset-0 after:rounded-3xl"
            >
              {trek.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm text-ink-600">{trek.destination}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-sand-200 px-2.5 py-1 text-xs font-medium text-ink-800">
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full",
              trek.hasItinerary ? "bg-forest-600" : "bg-earth-600",
            )}
          />
          {trek.hasItinerary ? "Day-by-day plan" : "Itinerary on request"}
        </span>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand-100">
        <Image
          src={trek.image.src}
          alt={trek.image.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-gentle group-hover:scale-[1.03]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent"
        />
        <ul className="absolute inset-x-4 bottom-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.8125rem] font-medium text-white">
          <li className="flex items-center gap-1.5">
            <CalendarIcon className="size-4" />
            {formatDuration(trek.duration)}
          </li>
          <li className="flex items-center gap-1.5">
            <MountainIcon className="size-4" />
            {trek.activities.join(" · ")}
          </li>
        </ul>
      </div>

      {showSummary && (
        // Fixed three-line height keeps the price rows aligned across a row of cards.
        <p className="line-clamp-3 min-h-[4.5rem] px-2 pt-4 text-sm leading-6 text-ink-800">
          {trek.summary}
        </p>
      )}

      <div className="flex min-h-[4.25rem] items-end justify-between gap-4 px-2 pb-1 pt-4">
        <div className="text-sm">
          {trek.pricing ? (
            <p className="text-ink-600">
              From{" "}
              <span className="font-semibold text-ink-950">
                {formatPrice(trek.pricing.perPerson, trek.pricing.currency)}
              </span>{" "}
              / person
            </p>
          ) : (
            <p className="text-ink-600">Price on request</p>
          )}
          {facts.length > 0 && <p className="mt-0.5 text-ink-600">{facts.join(" · ")}</p>}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700">
          View details
          <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
