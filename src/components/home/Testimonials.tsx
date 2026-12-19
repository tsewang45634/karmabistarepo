import { Container } from "@/components/ui/Container";

/**
 * PLACEHOLDER: no traveller reviews have been supplied yet. The cards are
 * visibly marked as placeholders and contain no invented quotes.
 */
export function Testimonials() {
  return (
    <section aria-labelledby="reviews-title" className="bg-sand-50 py-20 sm:py-28">
      <Container>
        <h2
          id="reviews-title"
          className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
        >
          What travellers say
        </h2>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <li
              key={n}
              className="flex flex-col rounded-3xl border border-dashed border-sand-300 bg-white/60 p-7"
            >
              <span className="w-fit rounded-full bg-sand-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-earth-700">
                Placeholder
              </span>
              <div aria-hidden className="mt-6 space-y-2.5">
                <div className="h-3 w-full rounded-full bg-sand-200" />
                <div className="h-3 w-11/12 rounded-full bg-sand-200" />
                <div className="h-3 w-4/5 rounded-full bg-sand-200" />
              </div>
              <p className="mt-6 text-sm text-ink-600">
                A review from one of Karma&apos;s travellers will appear here.
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
