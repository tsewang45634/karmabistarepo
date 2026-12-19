import type { GuideService, ServiceCategory } from "@/types";
import { Container } from "@/components/ui/Container";

const categories: { id: ServiceCategory; title: string }[] = [
  { id: "style", title: "Ways to trek" },
  { id: "team", title: "Your trekking team" },
  { id: "logistics", title: "Arranged for you" },
  { id: "experiences", title: "Along the way" },
];

/** Karma's services in four groups, on a dark band so the page changes pace. */
export function ServicesByCategory({ services }: { services: GuideService[] }) {
  const offered = services.filter((s) => s.included);

  return (
    <section aria-labelledby="services-title" className="bg-forest-900 py-16 text-sand-50 sm:py-24">
      <Container>
        <h2
          id="services-title"
          className="max-w-2xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl"
        >
          What Karma can arrange
        </h2>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {categories.map((category) => {
            const items = offered.filter((s) => s.category === category.id);
            if (items.length === 0) return null;
            return (
              <div key={category.id} className="border-t border-white/25 pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-sand-50/70">
                  {category.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {items.map((service) => (
                    <li key={service.name} className="text-lg leading-snug text-white">
                      {service.name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
