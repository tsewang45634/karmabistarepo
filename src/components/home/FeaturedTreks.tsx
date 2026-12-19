import Link from "next/link";
import type { TrekSummary } from "@/types";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { TrekCard } from "@/components/treks/TrekCard";

/** "Pick your trek": the featured trek package cards. */
export function FeaturedTreks({ treks }: { treks: TrekSummary[] }) {
  return (
    <section aria-labelledby="treks-title" className="bg-sand-50 pb-20 sm:pb-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2
              id="treks-title"
              className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl"
            >
              Pick your trek
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-600">
              Every trek is private or small-group, and every itinerary can be shaped around your
              dates and pace.
            </p>
          </div>
          <Link
            href="/treks"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-900"
          >
            All treks
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treks.map((trek) => (
            <li key={trek.id} className="reveal flex">
              <TrekCard trek={trek} className="w-full" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
