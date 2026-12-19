import type { GuideService } from "@/types";
import { Container } from "@/components/ui/Container";
import { CheckIcon } from "@/components/ui/icons";

/** Everything Karma can arrange, as a compact checklist. */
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
        </div>

        <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {offered.map((service) => (
            <li
              key={service.name}
              className="flex items-center gap-3 border-b border-sand-200 py-3.5 text-[0.9375rem] text-ink-800"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                <CheckIcon className="size-3.5" strokeWidth={2.25} />
              </span>
              {service.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
