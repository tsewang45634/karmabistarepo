import type { GuideProfile } from "@/types";
import { Container } from "@/components/ui/Container";
import { CheckIcon } from "@/components/ui/icons";
import { formatMonthRanges } from "@/utils/format";

/**
 * Safety on the trail (only what Karma's submission states) and general
 * preparation advice for travellers. No certifications are implied.
 */
export function SafetyPreparation({ guide }: { guide: GuideProfile }) {
  const offers = (name: string) => guide.services.some((s) => s.name === name && s.included);

  const onTrail = [
    guide.safety.satellitePhone &&
      "Karma carries a satellite phone, so you can reach help where there's no mobile signal.",
    offers("Trekking permits assistance") &&
      "Your trekking permits are arranged for you before the trek.",
    offers("Customised trekking packages") &&
      "Itineraries can be adjusted to your pace, with extra days to acclimatise where needed.",
    offers("Porter arrangement") &&
      "Porters and an assistant guide can be arranged, so you carry only a day pack.",
  ].filter((item): item is string => Boolean(item));

  const beforeYouGo: { title: string; text: string }[] = [
    {
      title: "Travel insurance",
      text: "Take cover for trekking at altitude, including emergency helicopter evacuation. It isn't included in trek prices.",
    },
    {
      title: "Fitness",
      text: "Expect several hours of walking a day, often on steps. Regular walks or hikes in the weeks before help a lot.",
    },
    {
      title: "Clothing and gear",
      text: "Pack layers for cold mornings and broken-in boots. Equipment you don't own can be rented through Karma.",
    },
    {
      title: "Permits",
      text: "Annapurna treks need an ACAP permit and a TIMS card. Upper Mustang is a restricted area with its own special permit; Karma will explain what your dates need.",
    },
    {
      title: "When to go",
      text: `Karma guides in ${formatMonthRanges(guide.availableMonths)}. Each trek page lists its best season.`,
    },
    {
      title: "Health",
      text: "Tell Karma about any medical conditions when you enquire, so the route and pace suit you.",
    },
  ];

  return (
    <section aria-labelledby="safety-title" className="py-16 sm:py-24">
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
        <div>
          <h2
            id="safety-title"
            className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
          >
            Safety on the trail
          </h2>
          <ul className="mt-8 space-y-5">
            {onTrail.map((item) => (
              <li key={item} className="flex gap-4 text-lg leading-relaxed text-ink-800">
                <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                  <CheckIcon className="size-3.5" strokeWidth={2.25} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl">
            Before you go
          </h2>
          <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {beforeYouGo.map((item) => (
              <div key={item.title}>
                <dt className="font-semibold text-ink-950">{item.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-ink-600">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
