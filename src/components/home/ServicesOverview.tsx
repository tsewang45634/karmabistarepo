import Link from "next/link";
import type { GuideService } from "@/types";
import { serviceCategories } from "@/data/guide";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";

/** A short summary of what Karma arranges, in four groups; the About page has the detail. */
export function ServicesOverview({ services }: { services: GuideService[] }) {
  const offered = services.filter((s) => s.included);

  return (
    <section aria-labelledby="services-title" className="bg-sand-50 py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <h2
            id="services-title"
            className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
          >
            Everything arranged
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-600">
            From the airport to the trailhead and back: permits, porters, stays and transport, so
            you can focus on the walk.
          </p>
          <Link
            href="/about#services-title"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-900"
          >
            All {offered.length} services
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>

        <dl className="reveal grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {serviceCategories.map((category) => {
            const items = offered.filter((s) => s.category === category.id);
            if (items.length === 0) return null;
            return (
              <div key={category.id} className="border-t-2 border-forest-900/80 pt-4">
                <dt className="font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">
                  {category.title}
                </dt>
                <dd className="mt-2 leading-relaxed text-ink-600">
                  {items.map((s) => s.name).join(" · ")}
                </dd>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
