import type { Metadata } from "next";
import { contactLinks } from "@/config/site";
import { photos } from "@/data/photos";
import { getGuideProfile } from "@/services/guideService";
import { getTreksByRegion } from "@/services/trekService";
import { Container } from "@/components/ui/Container";
import { PhotoHeader } from "@/components/ui/PhotoHeader";
import { buttonClasses, ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/icons";
import { TrekCard } from "@/components/treks/TrekCard";
import { trekEnquiryHref } from "@/utils/enquiryMessage";

export const metadata: Metadata = {
  title: "Trekking Packages",
  description:
    "Private and small-group treks with Karma in Upper and Lower Mustang and the Annapurna region of Nepal.",
};

export default async function TreksPage() {
  const [groups, guide] = await Promise.all([getTreksByRegion(), getGuideProfile()]);

  return (
    <>
      <PhotoHeader
        size="md"
        image={photos.mustangGoldenCliff}
        above={<span className="font-semibold uppercase tracking-[0.18em]">Treks</span>}
        title="Treks with Karma"
        lead="Private and small-group treks in Mustang, where Karma was born, and the Annapurna foothills. Every trek can be shaped around your dates and pace."
      >
        <nav aria-label="Regions" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {groups.map(({ region, treks }) => (
              <li key={region.region}>
                <a
                  href={`#${region.region}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  {region.name}
                  <span className="text-white/70">
                    {treks.length} {treks.length === 1 ? "trek" : "treks"}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PhotoHeader>

      <Container className="py-16 sm:py-24">
        {groups.map(({ region, treks }, i) => {
          const routes = guide.regionsCovered.find((r) => r.region === region.region)?.routes;
          return (
            <section
              key={region.region}
              id={region.region}
              aria-labelledby={`${region.region}-title`}
              className={
                i > 0
                  ? "mt-16 scroll-mt-28 border-t border-sand-200 pt-16 sm:mt-24 sm:pt-24"
                  : "scroll-mt-28"
              }
            >
              <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)] lg:gap-14">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <h2
                    id={`${region.region}-title`}
                    className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
                  >
                    {region.name}
                  </h2>
                  <p className="mt-5 max-w-md leading-relaxed text-ink-600">{region.description}</p>
                  {routes && routes.length > 0 && (
                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-600">
                        Routes Karma guides here
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {routes.map((route) => (
                          <li
                            key={route}
                            className="rounded-full bg-sand-100 px-3 py-1 text-sm text-ink-800 ring-1 ring-sand-200"
                          >
                            {route}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <ul className="grid gap-5 sm:grid-cols-2">
                  {treks.map((trek) => (
                    <li key={trek.id} className="flex">
                      <TrekCard trek={trek} showSummary className="w-full" />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </Container>

      <section
        aria-labelledby="unsure-title"
        className="border-t border-sand-200 bg-sand-100 py-16 sm:py-20"
      >
        <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2
              id="unsure-title"
              className="font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
            >
              Not sure which trek suits you?
            </h2>
            <p className="mt-3 leading-relaxed text-ink-600">
              Tell Karma how many days you have and how you like to walk, and you&apos;ll get a
              suggested route.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={trekEnquiryHref("not-sure")} size="lg">
              Ask for advice
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "outline", size: "lg" })}
            >
              <WhatsAppIcon className="size-5" />
              WhatsApp
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
