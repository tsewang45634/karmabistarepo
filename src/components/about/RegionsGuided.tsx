import Link from "next/link";
import type { RegionCovered, TrekSummary } from "@/types";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";

type Props = {
  regions: RegionCovered[];
  treks: Pick<TrekSummary, "slug" | "name">[];
  treksCompleted: string[];
};

/**
 * Regions and routes Karma guides, as an editorial list. A route links to its
 * trek page when one exists (e.g. "Upper Mustang" → "Upper Mustang Trek").
 */
export function RegionsGuided({ regions, treks, treksCompleted }: Props) {
  return (
    <section
      aria-labelledby="regions-title"
      className="border-t border-sand-200 bg-white py-16 sm:py-24"
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="regions-title"
            className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
          >
            Where Karma guides
          </h2>
          {treksCompleted.length > 0 && (
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              Treks completed include {treksCompleted.join(" and ")}.
            </p>
          )}
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
          {regions.map((region) => (
            <div key={region.region}>
              <h3 className="flex items-baseline justify-between border-b-2 border-forest-900/80 pb-3">
                <span className="font-display text-2xl font-semibold tracking-[-0.025em]">
                  {region.name}
                </span>
                <Link
                  href={`/treks#${region.region}`}
                  className="text-sm font-semibold text-forest-700 hover:text-forest-900"
                >
                  Treks in {region.name}
                </Link>
              </h3>
              <ul>
                {region.routes.map((route) => {
                  const trek = treks.find((t) => t.name.startsWith(route));
                  return (
                    <li key={route} className="border-b border-sand-200">
                      {trek ? (
                        <Link
                          href={`/treks/${trek.slug}`}
                          className="group flex items-center justify-between py-4 text-lg text-ink-950 transition-colors hover:text-forest-700"
                        >
                          {route}
                          <span className="flex items-center gap-1.5 text-sm font-semibold text-forest-700">
                            View trek
                            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </Link>
                      ) : (
                        <span className="block py-4 text-lg text-ink-950">{route}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
