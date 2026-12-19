import Image from "next/image";
import type { ImageAsset, Month, TrekSummary } from "@/types";
import { Container } from "@/components/ui/Container";
import { QuickEnquiryBar } from "./QuickEnquiryBar";

type HeroProps = {
  image: ImageAsset;
  title: string;
  subtitle: string;
  treks: Pick<TrekSummary, "slug" | "name">[];
  months: Month[];
};

/** Full-bleed photo hero. The site header (overlay variant) sits on top of it. */
export function Hero({ image, title, subtitle, treks, months }: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink-950">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Scrim: darkens the top (header) and bottom (form) so white text stays readable. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.45),rgb(0_0_0/0.1)_35%,rgb(0_0_0/0.15)_60%,rgb(0_0_0/0.6))]"
      />

      <Container className="flex min-h-[44rem] flex-col justify-end pb-8 pt-36 sm:pb-10 md:min-h-[max(44rem,92svh)] lg:max-h-[60rem]">
        <div className="mb-auto pt-[6vh]">
          <h1
            id="hero-title"
            className="max-w-5xl font-display text-[clamp(3.25rem,10vw,8rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-white"
          >
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
            {subtitle}
          </p>
        </div>

        <QuickEnquiryBar treks={treks} months={months} className="mt-16" />

        {image.credit && (
          <p className="mt-3 text-right text-xs text-white/60">
            Photo:{" "}
            <a href={image.creditUrl} className="underline-offset-2 hover:underline">
              {image.credit}
            </a>
          </p>
        )}
      </Container>
    </section>
  );
}
