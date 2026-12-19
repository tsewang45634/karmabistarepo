import type { GuideProfile } from "@/types";
import { Container } from "@/components/ui/Container";
import { ContentToConfirm } from "@/components/ui/ContentToConfirm";
import { formatAltitude, formatMonthRanges } from "@/utils/format";

/** Karma's own words beside a factual "at a glance" list. */
export function AboutIntro({ guide }: { guide: GuideProfile }) {
  const facts: { label: string; value: string }[] = [
    { label: "From", value: guide.hometown },
    { label: "Based in", value: guide.baseLocation },
    { label: "Guiding since", value: String(guide.guidingSince) },
    { label: "Languages", value: guide.languages.join(", ") },
    { label: "Highest altitude guided", value: formatAltitude(guide.highestAltitudeM) },
    { label: "Trekking months", value: formatMonthRanges(guide.availableMonths) },
  ];
  if (guide.qualifications.length > 0) {
    facts.push({ label: "Qualifications", value: guide.qualifications.join(", ") });
  }

  const missing = [
    !guide.portrait && "A portrait photo of Karma",
    guide.qualifications.length === 0 &&
      "Qualifications, e.g. guide licence number or first-aid training",
    guide.biography.length < 2 && "A longer biography: how Karma started guiding, favourite routes",
  ].filter((item): item is string => Boolean(item));

  return (
    <section aria-labelledby="intro-title" className="py-16 sm:py-24">
      <Container>
        <ContentToConfirm items={missing} />
        <div className="mt-0 grid gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20 [&:not(:first-child)]:mt-12">
          <div>
            <h2
              id="intro-title"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-earth-700"
            >
              In Karma&apos;s words
            </h2>
            <figure className="mt-6">
              <blockquote className="space-y-6 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink-950">
                {guide.biography.map((paragraph, i) => (
                  <p key={paragraph}>
                    {i === 0 && (
                      <span aria-hidden className="mr-1 text-forest-700">
                        &ldquo;
                      </span>
                    )}
                    {paragraph}
                    {i === guide.biography.length - 1 && (
                      <span aria-hidden className="text-forest-700">
                        &rdquo;
                      </span>
                    )}
                  </p>
                ))}
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-ink-600">
                {guide.name} · {guide.headline}
              </figcaption>
            </figure>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-earth-700">
              At a glance
            </h2>
            <dl className="mt-6 divide-y divide-sand-200 border-y border-sand-200">
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[9.5rem_1fr] gap-4 py-4">
                  <dt className="text-sm text-ink-600">{fact.label}</dt>
                  <dd className="text-[0.9375rem] font-semibold text-ink-950">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
