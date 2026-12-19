import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/utils/cn";
import { Container } from "./Container";

const tones = {
  light: "bg-sand-50",
  sand: "bg-sand-100",
  forest: "bg-forest-900 text-sand-50",
} as const;

const spacings = {
  default: "py-16 sm:py-20 lg:py-28",
  compact: "py-12 sm:py-16",
} as const;

export type SectionTone = keyof typeof tones;

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  tone?: SectionTone;
  spacing?: keyof typeof spacings;
  containerWidth?: "default" | "narrow";
};

/** A full-width page band with consistent vertical rhythm and a centred container. */
export function Section({
  tone = "light",
  spacing = "default",
  containerWidth = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(tones[tone], spacings[spacing], className)} {...props}>
      <Container width={containerWidth}>{children}</Container>
    </section>
  );
}
