import type { Testimonial } from "@/types";
import { Container } from "@/components/ui/Container";

/**
 * Traveller reviews. Only rendered when real reviews exist (see data/testimonials.ts);
 * the homepage leaves this section out while there are none.
 */
export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section aria-labelledby="reviews-title" className="bg-sand-50 py-20 sm:py-28">
      <Container>
        <h2
          id="reviews-title"
          className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
        >
          What travellers say
        </h2>

        <ul className="reveal mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.id}>
              <figure className="flex h-full flex-col rounded-3xl bg-white p-7 ring-1 ring-sand-200">
                <blockquote className="flex-1 text-lg leading-relaxed text-ink-800">
                  <p>&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-semibold text-ink-950">{t.author}</span>
                  <span className="text-ink-600">
                    {" "}
                    · {t.country} · {t.trekName}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
