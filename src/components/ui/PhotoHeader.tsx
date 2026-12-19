import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/types";
import { Container } from "./Container";
import { cn } from "@/utils/cn";

type PhotoHeaderProps = {
  image: ImageAsset;
  title: string;
  /** Small line above the title: an eyebrow label or a breadcrumb. */
  above?: ReactNode;
  /** Short line under the title, e.g. a destination. */
  subtitle?: string;
  /** One or two sentences of introduction. */
  lead?: string;
  /** "lg" for trek pages, "md" for section pages such as Treks or Gallery, "sm" for Contact. */
  size?: "sm" | "md" | "lg";
  children?: ReactNode;
};

/** Full-width photo header for inner pages, with white text over a soft scrim. */
export function PhotoHeader({
  image,
  title,
  above,
  subtitle,
  lead,
  size = "lg",
  children,
}: PhotoHeaderProps) {
  return (
    <section
      aria-labelledby="page-title"
      className={cn(
        "relative isolate flex items-end overflow-hidden bg-ink-950",
        {
          lg: "min-h-[30rem] md:min-h-[min(72svh,44rem)]",
          md: "min-h-[24rem] md:min-h-[min(56svh,34rem)]",
          sm: "min-h-[20rem] md:min-h-[24rem]",
        }[size],
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.3),rgb(0_0_0/0.15)_35%,rgb(0_0_0/0.72))]"
      />

      <Container className="pb-12 pt-24 sm:pb-16">
        {above && <div className="text-sm text-white/80">{above}</div>}
        <h1
          id="page-title"
          className={cn(
            "max-w-4xl font-display font-semibold leading-[0.95] tracking-[-0.045em] text-white",
            above != null && "mt-4",
            {
              lg: "text-[clamp(2.75rem,7vw,5.75rem)]",
              md: "text-[clamp(2.5rem,6vw,4.75rem)]",
              sm: "text-[clamp(2.25rem,5vw,4rem)]",
            }[size],
          )}
        >
          {title}
        </h1>
        {subtitle && <p className="mt-4 text-base font-medium text-white/85">{subtitle}</p>}
        {lead && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">{lead}</p>}
        {children}

        {image.credit && (
          <p className="mt-8 text-xs text-white/60 sm:absolute sm:bottom-4 sm:right-8 sm:mt-0">
            Photo:{" "}
            <a
              href={image.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              {image.credit}
            </a>
          </p>
        )}
      </Container>
    </section>
  );
}
