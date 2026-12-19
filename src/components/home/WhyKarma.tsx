import Image from "next/image";
import type { GuideProfile, ImageAsset } from "@/types";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { formatAltitude } from "@/utils/format";

/** "Why travel with Karma": short bio, key facts and experience. */
export function WhyKarma({ guide, image }: { guide: GuideProfile; image: ImageAsset }) {
  const facts = [
    { value: String(guide.guidingSince), label: "Guiding travellers since" },
    { value: formatAltitude(guide.highestAltitudeM), label: "Highest altitude guided" },
    { value: String(guide.languages.length), label: guide.languages.join(", ") },
    { value: "Mustang", label: "Where Karma was born" },
  ];

  return (
    <section aria-labelledby="why-title" className="bg-white py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="reveal relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand-100 sm:aspect-[4/3] lg:aspect-[4/5]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-sm font-semibold text-forest-700">Your guide</p>
          <h2
            id="why-title"
            className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
          >
            Why travel with {guide.name}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-600">
            {guide.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-sand-200 ring-1 ring-sand-200">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-white p-5">
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink-950">
                    {fact.value}
                  </p>
                  <p className="mt-1 text-sm text-ink-600">{fact.label}</p>
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-sm text-ink-600">
            Treks completed: {guide.treksCompleted.join(" and ")}.
          </p>

          <ButtonLink href="/about" variant="outline" className="mt-8">
            More about {guide.name}
            <ArrowRightIcon className="size-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
